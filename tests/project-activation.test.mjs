import test from 'node:test'
import assert from 'node:assert/strict'
import { watchProjectActivation } from '../src/useProjectActivation.ts'

// Plain objects simulate events/geometry; these tests never start a browser.
function fixture(t) {
  const events = () => {
    const listeners = new Map()
    return {
      addEventListener(name, fn) {
        if (!listeners.has(name)) listeners.set(name, new Set())
        listeners.get(name).add(fn)
      },
      removeEventListener(name, fn) {
        listeners.get(name)?.delete(fn)
      },
      emit(name, event = {}) {
        listeners.get(name)?.forEach((fn) => fn(event))
      },
      count() {
        return [...listeners.values()].reduce((sum, set) => sum + set.size, 0)
      },
    }
  }
  const frames = new Map()
  let frameId = 0
  const media = { ...events(), matches: false }
  const win = {
    ...events(),
    innerWidth: 800,
    innerHeight: 800,
    matchMedia(query) {
      media.query = query
      return media
    },
    requestAnimationFrame(fn) {
      frames.set(++frameId, fn)
      return frameId
    },
    cancelAnimationFrame(id) {
      frames.delete(id)
    },
  }
  const card = (slug, top) => ({
    dataset: { project: slug },
    top,
    getBoundingClientRect() {
      return { left: 100, right: 700, top: this.top, bottom: this.top + 500 }
    },
    contains(element) {
      return element === this || element?.card === this
    },
  })
  const cards = [card('storehatch', 100), card('prime-haven', 650)]
  const section = {
    top: 100,
    bottom: 1200,
    querySelectorAll: () => cards,
    getBoundingClientRect() {
      return { left: 0, right: 800, top: this.top, bottom: this.bottom }
    },
  }
  const header = { getBoundingClientRect: () => ({ bottom: 80 }) }
  const doc = {
    ...events(),
    hidden: false,
    modal: false,
    activeElement: null,
    querySelector(selector) {
      return selector === '.header' ? header : this.modal ? {} : null
    },
    elementFromPoint(x, y) {
      if (y < 80) return header
      return (
        cards.find((item) => {
          const rect = item.getBoundingClientRect()
          return x >= rect.left && x < rect.right && y >= rect.top && y < rect.bottom
        }) ?? null
      )
    },
  }
  const oldWindow = globalThis.window,
    oldDocument = globalThis.document
  globalThis.window = win
  globalThis.document = doc
  const changes = []
  const stop = watchProjectActivation(section, (slug) => changes.push(slug))
  t.after(() => {
    stop()
    if (oldWindow === undefined) delete globalThis.window
    else globalThis.window = oldWindow
    if (oldDocument === undefined) delete globalThis.document
    else globalThis.document = oldDocument
  })
  const flush = () => {
    const pending = [...frames.values()]
    frames.clear()
    pending.forEach((fn) => fn())
  }
  return { win, doc, media, cards, section, changes, flush, frames, stop }
}

test('scroll re-hit-tests a stationary cursor, batches events and suppresses unchanged notifications', (t) => {
  const f = fixture(t)
  f.win.emit('pointermove', { pointerType: 'mouse', clientX: 200, clientY: 300 })
  assert.equal(f.frames.size, 1)
  f.flush()
  assert.deepEqual(f.changes, ['storehatch'])
  // A mouse-focused link should not override the new card underneath the cursor.
  f.doc.activeElement = { card: f.cards[0], matches: () => false }
  f.cards.forEach((card) => {
    card.top -= 600
  })
  for (let i = 0; i < 3; i++) f.win.emit('scroll')
  assert.equal(f.frames.size, 1)
  f.flush()
  assert.deepEqual(f.changes, ['storehatch', 'prime-haven'])
  f.win.emit('scroll')
  f.flush()
  assert.equal(f.changes.length, 2)
  f.section.bottom = -10
  f.win.emit('scroll')
  f.flush()
  assert.deepEqual(f.changes, ['storehatch', 'prime-haven', null])
  f.win.emit('scroll')
  f.stop()
  assert.equal(f.frames.size, 0)
  assert.equal(f.win.count() + f.doc.count() + f.media.count(), 0)
})

test('mobile dominance, visible keyboard focus, and modal occlusion are respected', (t) => {
  const f = fixture(t)
  f.media.matches = true
  f.flush()
  assert.deepEqual(f.changes, ['storehatch'])
  f.cards.forEach((card) => {
    card.top -= 450
  })
  f.win.emit('scroll')
  f.flush()
  assert.deepEqual(f.changes, ['storehatch', 'prime-haven'])
  f.doc.activeElement = { card: f.cards[0], matches: () => true }
  f.doc.emit('focusin')
  f.flush()
  assert.equal(f.changes.at(-1), 'storehatch')
  f.cards[0].top = -600
  f.win.emit('scroll')
  f.flush()
  assert.equal(f.changes.at(-1), 'prime-haven')
  f.doc.modal = true
  f.doc.emit('focusin')
  f.flush()
  assert.equal(f.changes.at(-1), null)
})

test('finger scrolling activates visible projects even when pointer capabilities report desktop', (t) => {
  const f = fixture(t)
  assert.match(f.media.query, /max-width: 55\.99rem/)
  assert.equal(f.media.matches, false)
  f.flush()
  assert.deepEqual(f.changes, [])
  f.win.emit('pointerdown', { pointerType: 'touch' })
  f.flush()
  assert.deepEqual(f.changes, ['storehatch'])
  // A previous keyboard focus must not pin the theme during finger scrolling.
  f.doc.activeElement = { card: f.cards[0], matches: () => true }
  f.cards.forEach((card) => {
    card.top -= 450
  })
  f.win.emit('scroll')
  f.flush()
  assert.equal(f.changes.at(-1), 'prime-haven')
  f.win.emit('keydown', { key: 'Tab' })
  f.flush()
  assert.equal(f.changes.at(-1), 'storehatch')
  f.win.emit('touchstart')
  f.flush()
  assert.equal(f.changes.at(-1), 'prime-haven')
  f.section.bottom = -10
  f.win.emit('scroll')
  f.flush()
  assert.equal(f.changes.at(-1), null)
})
