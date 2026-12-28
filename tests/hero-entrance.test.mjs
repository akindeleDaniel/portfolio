import test from 'node:test'
import assert from 'node:assert/strict'
import { observeHeroGlitches } from '../src/heroEntrance.ts'

function environment({ reduced = false, observer = true } = {}) {
  let now = 0
  let serial = 0
  const timers = new Map()
  const observers = []
  const motion = Object.assign(new EventTarget(), { matches: reduced })
  const document = Object.assign(new EventTarget(), { hidden: false })
  document.defaultView = {
    matchMedia: () => motion,
    getComputedStyle: () => ({ lineHeight: '64px' }),
    setTimeout: (callback, delay) => {
      timers.set(++serial, { callback, due: now + delay })
      return serial
    },
    clearTimeout: (id) => timers.delete(id),
    IntersectionObserver: observer
      ? class {
          constructor(callback) {
            this.callback = callback
            observers.push(this)
          }
          observe() {}
          disconnect() {
            this.disconnected = true
          }
        }
      : undefined,
  }
  const makeElement = () => {
    const headline = Object.assign(new EventTarget(), { clientHeight: 320 })
    const properties = new Map()
    return {
      ownerDocument: document,
      dataset: {},
      headline,
      querySelector: () => headline,
      style: {
        setProperty: (key, value) => properties.set(key, value),
        removeProperty: (key) => properties.delete(key),
      },
      properties,
    }
  }
  const hero = makeElement()
  const tick = (ms) => {
    const end = now + ms
    while (timers.size) {
      const [id, timer] = [...timers].sort((a, b) => a[1].due - b[1].due)[0]
      if (timer.due > end) break
      now = timer.due
      timers.delete(id)
      timer.callback()
    }
    now = end
  }
  return {
    hero,
    document,
    timers,
    makeElement,
    tick,
    delay: () => [...timers.values()][0]?.due - now,
    visible: (value) =>
      observers.at(-1).callback([{ isIntersecting: value, intersectionRatio: value ? 1 : 0 }]),
    hidden: (value) => {
      document.hidden = value
      document.dispatchEvent(new Event('visibilitychange'))
    },
    reduced: (value) => {
      motion.matches = value
      motion.dispatchEvent(new Event('change'))
    },
    pointer: (type = 'mouse', element = hero) => {
      const event = new Event('pointerenter')
      Object.defineProperty(event, 'pointerType', { value: type })
      element.headline.dispatchEvent(event)
    },
  }
}

test('one visible cinematic entrance per document, including Strict Mode replay and route return', () => {
  const env = environment()
  observeHeroGlitches(env.hero)()
  const cleanup = observeHeroGlitches(env.hero)
  assert.equal(env.timers.size, 0)
  env.visible(true)
  assert.equal(env.hero.dataset.heroGlitch, undefined, 'show clean text during the reading pause')
  assert.equal(env.delay(), 750)
  env.pointer()
  env.visible(true)
  env.tick(749)
  assert.equal(env.hero.dataset.heroGlitch, undefined, 'hover cannot preempt the reading pause')
  assert.equal(env.timers.size, 1)
  env.tick(1)
  assert.equal(env.hero.dataset.heroGlitch, 'entrance')
  assert.equal(env.delay(), 720)
  env.visible(true)
  assert.equal(env.timers.size, 1)
  env.tick(720)
  assert.equal(env.hero.dataset.heroGlitch, undefined)
  assert.equal(env.delay(), 5000)
  cleanup()
  const returned = env.makeElement()
  const stop = observeHeroGlitches(returned)
  env.visible(true)
  assert.equal(returned.dataset.heroGlitch, undefined)
  assert.equal(env.timers.size, 1)
  stop()
})

test('ambient glitches repeat after five-second waits; each single-slice glitch lasts 150-300ms', (t) => {
  t.mock.method(Math, 'random', () => 0.5)
  const env = environment()
  const cleanup = observeHeroGlitches(env.hero)
  env.visible(true)
  env.tick(1470)
  const first = env.delay()
  assert.equal(first, 5000)
  env.tick(first)
  assert.equal(env.hero.dataset.heroGlitch, 'ambient')
  assert(['upper', 'lower'].includes(env.hero.dataset.heroSlice))
  assert.equal(env.hero.properties.get('--hero-slice-top'), '140.8px')
  assert.equal(env.hero.properties.get('--hero-slice-bottom'), '149.76px')
  assert(env.delay() >= 150 && env.delay() <= 300)
  env.tick(env.delay())
  assert.equal(env.hero.dataset.heroGlitch, undefined)
  const second = env.delay()
  assert.equal(second, 5000)
  assert.equal(env.timers.size, 1)
  cleanup()
})

test('the reading pause cancels safely if the hero leaves view, the tab hides or motion is reduced', () => {
  for (const gate of ['visible', 'hidden', 'reduced']) {
    const env = environment()
    const cleanup = observeHeroGlitches(env.hero)
    env.visible(true)
    env.tick(400)
    env[gate](gate !== 'visible')
    assert.equal(env.timers.size, 0)
    env.tick(2000)
    assert.equal(env.hero.dataset.heroGlitch, undefined)
    env[gate](gate === 'visible')
    assert.equal(env.hero.dataset.heroGlitch, undefined, 'do not replay an interrupted entrance')
    assert.equal(env.delay(), 5000)
    cleanup()
  }
})

test('ambient slices follow the current wrapped text lines after the heading changes height', (t) => {
  t.mock.method(Math, 'random', () => 0.99)
  const env = environment()
  const cleanup = observeHeroGlitches(env.hero)
  env.visible(true)
  env.tick(1470)
  for (const height of [192, 512]) {
    env.hero.headline.clientHeight = height
    env.tick(env.delay())
    const top = Number.parseFloat(env.hero.properties.get('--hero-slice-top'))
    const bottom = Number.parseFloat(env.hero.properties.get('--hero-slice-bottom'))
    assert.equal(env.hero.dataset.heroGlitch, 'ambient')
    assert(top >= 0 && top < height)
    assert(Math.abs((top % 64) - 12.8) < 1e-8, 'slice starts within the selected line')
    assert(Math.abs(height - top - bottom - 64 * 0.46) < 1e-8, 'slice covers part of one line')
    env.tick(env.delay())
  }
  cleanup()
})

test('offscreen and hidden-tab transitions cancel pending and active glitches without catch-up', () => {
  for (const gate of ['visible', 'hidden']) {
    const env = environment()
    const cleanup = observeHeroGlitches(env.hero)
    env.visible(true)
    env.tick(1470)
    env[gate](gate === 'hidden')
    assert.equal(env.timers.size, 0)
    env.tick(60000)
    assert.equal(env.hero.dataset.heroGlitch, undefined)
    env[gate](gate === 'visible')
    assert.equal(env.delay(), 5000, 'resume with a fresh five-second wait')
    env.tick(env.delay())
    assert.equal(env.hero.dataset.heroGlitch, 'ambient')
    env[gate](gate === 'hidden')
    assert.equal(env.hero.dataset.heroGlitch, undefined)
    assert.equal(env.timers.size, 0)
    cleanup()
  }
})

test('initial reduced motion skips entrance; changes cancel current work and restore only delayed ambience', () => {
  const env = environment({ reduced: true })
  const cleanup = observeHeroGlitches(env.hero)
  env.visible(true)
  env.pointer()
  assert.equal(env.timers.size, 0)
  env.reduced(false)
  assert.equal(env.hero.dataset.heroGlitch, undefined)
  env.tick(env.delay())
  assert.equal(env.hero.dataset.heroGlitch, 'ambient')
  env.reduced(true)
  assert.equal(env.hero.dataset.heroGlitch, undefined)
  assert.equal(env.timers.size, 0)
  env.reduced(false)
  assert.equal(env.delay(), 5000)
  cleanup()
})

test('ambient glitches repeat automatically and pointer entry never triggers or interrupts them', () => {
  const env = environment()
  const cleanup = observeHeroGlitches(env.hero)
  env.visible(true)
  env.tick(1470)
  for (let cycle = 0; cycle < 3; cycle++) {
    const waiting = env.delay()
    for (const type of ['mouse', 'pen', 'touch']) env.pointer(type)
    assert.equal(env.hero.dataset.heroGlitch, undefined)
    assert.equal(env.delay(), waiting, 'pointer activity cannot change the automatic schedule')
    env.tick(waiting)
    assert.equal(env.hero.dataset.heroGlitch, 'ambient', 'starts without any interaction')
    const duration = env.delay()
    env.pointer()
    assert.equal(env.hero.dataset.heroGlitch, 'ambient')
    assert.equal(env.delay(), duration, 'pointer entry cannot restart a running burst')
    assert.equal(env.timers.size, 1)
    env.tick(duration)
    assert.equal(env.hero.dataset.heroGlitch, undefined)
    assert.equal(env.delay(), 5000)
  }
  cleanup()
})

test('cleanup disposes timers, observers and environment listeners', () => {
  const env = environment()
  const cleanup = observeHeroGlitches(env.hero)
  env.visible(true)
  cleanup()
  env.hidden(true)
  env.reduced(true)
  env.pointer()
  env.visible(true)
  env.tick(60000)
  assert.equal(env.timers.size, 0)
  assert.equal(env.hero.dataset.heroGlitch, undefined)
  assert.equal(env.hero.properties.size, 0)
})

test('without visibility observation or a window the hero stays static', () => {
  const env = environment({ observer: false })
  observeHeroGlitches(env.hero)()
  assert.equal(env.timers.size, 0)
  assert.equal(env.hero.dataset.heroGlitch, undefined)
  env.document.defaultView = null
  observeHeroGlitches(env.hero)()
})
