import test from 'node:test'
import assert from 'node:assert/strict'
import { createSequencePlayer, sequenceProgress, sequenceSegments } from '../src/sequencePlayer.ts'
import { observeSequenceEnvironment } from '../src/sequenceEnvironment.ts'

test('the default clock calls browser-style timers without an invalid receiver', (t) => {
  let now = 0
  let pending
  const snapshots = []
  t.mock.method(performance, 'now', () => now)
  t.mock.method(globalThis, 'setTimeout', function (callback, delay) {
    assert(
      this === undefined || this === globalThis,
      'native timer must not receive the clock object as this',
    )
    pending = { callback, delay }
    return 1
  })
  t.mock.method(globalThis, 'clearTimeout', function () {
    assert(
      this === undefined || this === globalThis,
      'native timer cancellation must not receive the clock object as this',
    )
    pending = undefined
  })
  const player = createSequencePlayer(
    4,
    5500,
    (snapshot) => snapshots.push(snapshot),
    undefined,
    3000,
    100,
  )
  player.setAvailable(true)
  assert.equal(pending.delay, 100)
  now = 100
  pending.callback()
  assert.equal(snapshots.at(-1).elapsedMs, 100)
  player.pause()
  assert.equal(pending, undefined)
  player.play()
  assert.equal(pending.delay, 100)
  while (now < 25_000) {
    now += pending.delay
    pending.callback()
  }
  assert.equal(snapshots.at(-1).index, 0)
  assert.equal(snapshots.at(-1).holding, false)
  assert.equal(snapshots.at(-1).playing, true)
  player.dispose()
  assert.equal(pending, undefined)
})

function fixture(count = 4, duration = 5500, finalHold = 0, progressRefreshMs = 0) {
  let now = 0,
    id = 0
  const tasks = new Map(),
    snapshots = []
  const clock = {
    now: () => now,
    schedule(callback, delay) {
      const key = ++id
      tasks.set(key, { callback, at: now + delay })
      return key
    },
    cancel(key) {
      tasks.delete(key)
    },
  }
  const player = createSequencePlayer(
    count,
    duration,
    (snapshot) => snapshots.push(snapshot),
    clock,
    finalHold,
    progressRefreshMs,
  )
  const advance = (ms) => {
    const end = now + ms
    for (;;) {
      const next = [...tasks].sort((a, b) => a[1].at - b[1].at)[0]
      if (!next || next[1].at > end) break
      now = next[1].at
      tasks.delete(next[0])
      next[1].callback()
    }
    now = end
  }
  return { player, advance, tasks, current: () => snapshots.at(-1), snapshots }
}

test('visible workshop, architecture and flow sequences cycle in order with one timer', () => {
  for (const count of [4, 6, 5]) {
    const f = fixture(count)
    assert.equal(f.tasks.size, 0)
    f.player.setAvailable(true)
    for (let step = 1; step <= count * 2; step++) {
      f.advance(5499)
      assert.equal(f.current().index, (step - 1) % count)
      f.advance(1)
      assert.equal(f.current().index, step % count)
      assert.equal(f.tasks.size, 1)
    }
    f.player.dispose()
    assert.equal(f.tasks.size, 0)
  }
})

test('offscreen suspension retains elapsed time without catch-up or background work', () => {
  const f = fixture()
  f.player.setAvailable(true)
  f.advance(2000)
  f.player.setAvailable(false)
  assert.equal(f.current().elapsedMs, 2000)
  assert.equal(f.current().running, false)
  assert.equal(f.tasks.size, 0)
  f.advance(60_000)
  f.player.setAvailable(true)
  f.advance(3499)
  assert.equal(f.current().index, 0)
  f.advance(1)
  assert.equal(f.current().index, 1)
  f.player.dispose()
})

test('segmented bars fill from the same clock that advances the heading and preview', () => {
  const f = fixture(4, 5500, 3000, 100)
  f.player.setAvailable(true)
  for (let stage = 0; stage < 4; stage++) {
    f.advance(2700)
    const snapshot = f.current()
    const segments = sequenceSegments(snapshot, 4, 5500)
    assert.equal(snapshot.index, stage)
    assert.equal(snapshot.playing, true)
    assert.equal(segments.length, 4)
    assert.equal(segments[stage].state, 'active')
    assert.equal(segments[stage].fraction, 2700 / 5500)
    for (let i = 0; i < stage; i++)
      assert.deepEqual(segments[i], { state: 'complete', fraction: 1 })
    for (let i = stage + 1; i < 4; i++)
      assert.deepEqual(segments[i], { state: 'upcoming', fraction: 0 })
    f.advance(2800)
    assert.equal(f.current().playing, true)
    assert.equal(f.tasks.size, 1)
  }
  assert.equal(f.current().holding, true)
  assert(
    sequenceSegments(f.current(), 4, 5500).every(
      (segment) => segment.state === 'complete' && segment.fraction === 1,
    ),
  )
  f.advance(3000)
  assert.equal(f.current().index, 0)
  assert.deepEqual(sequenceSegments(f.current(), 4, 5500), [
    { state: 'active', fraction: 0 },
    { state: 'upcoming', fraction: 0 },
    { state: 'upcoming', fraction: 0 },
    { state: 'upcoming', fraction: 0 },
  ])
  f.player.dispose()
})

test('continuous workshop progress follows pause, manual selection, hold, loop and replay', () => {
  const f = fixture(4, 5500, 3000, 100)
  const progress = () => sequenceProgress(f.current(), 4, 5500)
  f.player.setAvailable(true)
  assert.equal(progress(), 0)
  f.advance(8250)
  f.player.pause()
  assert.equal(progress(), 0.375)
  f.advance(10000)
  assert.equal(progress(), 0.375)
  assert.equal(f.tasks.size, 0)
  f.player.select(2)
  assert.equal(progress(), 0.5)
  assert.equal(f.current().playing, false)
  f.player.play()
  f.advance(11000)
  assert.equal(progress(), 1)
  assert.equal(f.current().holding, true)
  f.advance(2999)
  assert.equal(progress(), 1)
  f.advance(1)
  assert.equal(progress(), 0)
  f.advance(5500)
  assert.equal(progress(), 0.25)
  f.player.select(3)
  assert.equal(progress(), 0.75)
  f.player.restart()
  assert.equal(progress(), 0)
  assert.equal(f.current().playing, true)
  f.advance(2200)
  f.player.setAvailable(false)
  assert.equal(progress(), 0.1)
  f.advance(10000)
  assert.equal(progress(), 0.1)
  assert.equal(f.tasks.size, 0)
  f.player.dispose()
})

test('sampled progress preserves its exact fraction across manual pause and visibility suspension', () => {
  const f = fixture(4, 5500, 3000, 100)
  f.player.setAvailable(true)
  f.advance(1350)
  f.player.pause()
  const fraction = 1350 / 5500
  assert.equal(sequenceSegments(f.current(), 4, 5500)[0].fraction, fraction)
  const changes = f.snapshots.length
  f.advance(10_000)
  assert.equal(f.snapshots.length, changes)
  assert.equal(f.tasks.size, 0)
  f.player.play()
  f.advance(650)
  f.player.setAvailable(false)
  assert.equal(f.current().elapsedMs, 2000)
  f.advance(20_000)
  assert.equal(f.tasks.size, 0)
  f.player.setAvailable(true)
  f.advance(3500)
  assert.equal(f.current().index, 1)
  assert.deepEqual(sequenceSegments(f.current(), 4, 5500)[0], { state: 'complete', fraction: 1 })
  f.player.select(2)
  f.advance(20_000)
  assert.equal(f.current().playing, false)
  assert.equal(f.current().index, 2)
  assert.equal(f.tasks.size, 0)
  f.player.dispose()
})

test('workshop bars advance every 5.5 seconds, then the finished product holds for three seconds', () => {
  const f = fixture(4, 5500, 3000)
  f.player.setAvailable(true)
  for (let stage = 0; stage < 4; stage++) {
    assert.equal(f.current().index, stage)
    assert.equal(f.current().holding, false)
    f.advance(5500)
  }
  assert.equal(f.current().index, 3)
  assert.equal(f.current().holding, true)
  assert.equal(f.tasks.size, 1)
  f.advance(2999)
  assert.equal(f.current().index, 3)
  f.advance(1)
  assert.equal(f.current().index, 0)
  assert.equal(f.current().holding, false)
  f.player.dispose()
})

test('finished-product hold retains its remaining time during pause and offscreen suspension', () => {
  const f = fixture(4, 5500, 3000)
  f.player.setAvailable(true)
  f.advance(22_000 + 1000)
  f.player.pause()
  assert.equal(f.current().holding, true)
  assert.equal(f.current().elapsedMs, 1000)
  f.advance(30_000)
  f.player.setAvailable(false)
  f.player.play()
  assert.equal(f.tasks.size, 0)
  f.player.setAvailable(true)
  f.advance(1999)
  assert.equal(f.current().holding, true)
  f.advance(1)
  assert.equal(f.current().index, 0)
  assert.equal(f.current().holding, false)
  f.player.dispose()
})

test('manual selection during the finished-product hold pauses until explicitly resumed', () => {
  const f = fixture(4, 5500, 3000)
  f.player.setAvailable(true)
  f.advance(22_000)
  f.player.select(1)
  assert.equal(f.current().holding, false)
  assert.equal(f.current().index, 1)
  assert.equal(f.current().playing, false)
  f.advance(20_000)
  assert.equal(f.current().index, 1)
  f.player.play()
  f.advance(5500)
  assert.equal(f.current().index, 2)
  f.player.restart()
  assert.equal(f.current().index, 0)
  assert.equal(f.current().holding, false)
  f.player.dispose()
})

test('manual selection and pause stay paused until explicit play; restart resets the journey', () => {
  const f = fixture()
  f.player.setAvailable(true)
  f.advance(1000)
  f.player.select(2)
  assert.deepEqual([f.current().index, f.current().playing, f.current().elapsedMs], [2, false, 0])
  f.player.setAvailable(false)
  f.player.setAvailable(true)
  f.advance(20_000)
  assert.equal(f.current().index, 2)
  assert.equal(f.tasks.size, 0)
  f.player.play()
  f.advance(2000)
  f.player.pause()
  f.advance(20_000)
  f.player.play()
  f.advance(3500)
  assert.equal(f.current().index, 3)
  f.player.restart()
  assert.deepEqual([f.current().index, f.current().playing, f.current().elapsedMs], [0, true, 0])
  assert.equal(f.tasks.size, 1)
  f.player.dispose()
})

test('selecting the same node again produces a fresh pulse revision without resuming playback', () => {
  const f = fixture(6)
  f.player.setAvailable(true)
  f.player.select(2)
  const revision = f.current().revision
  f.player.select(2)
  assert.equal(f.current().index, 2)
  assert(f.current().revision > revision)
  assert.equal(f.current().playing, false)
  assert.equal(f.tasks.size, 0)
  f.player.dispose()
})

test('duplicate availability signals, invalid selections and disposal do not create stray timers', () => {
  const f = fixture()
  f.player.setAvailable(true)
  f.advance(1000)
  f.player.setAvailable(true)
  f.player.select(4)
  f.player.select(-1)
  f.player.select(1.5)
  f.advance(4500)
  assert.equal(f.current().index, 1)
  f.player.dispose()
  const length = f.snapshots.length
  f.player.restart()
  f.player.play()
  f.player.select(0)
  f.advance(100_000)
  assert.equal(f.tasks.size, 0)
  assert.equal(f.snapshots.length, length)
})

function environment(t, supportsObserver = true) {
  const events = () => {
    const listeners = new Map()
    return {
      addEventListener(name, callback) {
        listeners.set(name, callback)
      },
      removeEventListener(name) {
        listeners.delete(name)
      },
      emit(name) {
        listeners.get(name)?.()
      },
      count: () => listeners.size,
    }
  }
  let intersection, mutations
  class Intersection {
    constructor(callback) {
      this.callback = callback
      intersection = this
    }
    observe(element) {
      this.element = element
    }
    disconnect() {
      this.disconnected = true
    }
  }
  class Mutations {
    constructor(callback) {
      this.callback = callback
      mutations = this
    }
    observe() {}
    disconnect() {
      this.disconnected = true
    }
  }
  const motion = { ...events(), matches: false }
  const doc = {
    ...events(),
    hidden: false,
    body: {},
    modal: null,
    querySelector() {
      return this.modal
    },
  }
  const originals = new Map(
    ['window', 'document', 'IntersectionObserver', 'MutationObserver'].map((name) => [
      name,
      Object.getOwnPropertyDescriptor(globalThis, name),
    ]),
  )
  Object.assign(globalThis, {
    window: { matchMedia: () => motion },
    document: doc,
    IntersectionObserver: supportsObserver ? Intersection : undefined,
    MutationObserver: Mutations,
  })
  const availability = [],
    reductions = [],
    element = {}
  const stop = observeSequenceEnvironment(
    element,
    (value) => availability.push(value),
    (value) => reductions.push(value),
  )
  t.after(() => {
    stop()
    for (const [name, descriptor] of originals) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor)
      else delete globalThis[name]
    }
  })
  return {
    doc,
    motion,
    stop,
    get intersection() {
      return intersection
    },
    get mutations() {
      return mutations
    },
    current: () => availability.at(-1),
    reduced: () => reductions.at(-1),
  }
}

test('visibility, inactive tabs and reduced-motion changes gate the same automatic sequences', (t) => {
  const f = environment(t)
  assert.equal(f.current(), false)
  f.intersection.callback([{ isIntersecting: true }])
  assert.equal(f.current(), true)
  f.doc.hidden = true
  f.doc.emit('visibilitychange')
  assert.equal(f.current(), false)
  f.doc.hidden = false
  f.doc.emit('visibilitychange')
  assert.equal(f.current(), true)
  f.motion.matches = true
  f.motion.emit('change')
  assert.equal(f.current(), false)
  assert.equal(f.reduced(), true)
  f.motion.matches = false
  f.motion.emit('change')
  f.intersection.callback([{ isIntersecting: false }])
  assert.equal(f.current(), false)
  f.stop()
  assert.equal(f.doc.count(), 0)
  assert.equal(f.motion.count(), 0)
  assert(f.intersection.disconnected && f.mutations.disconnected)
})

test('a native modal suspends background demos and closing dialogs suspend their own diagram', (t) => {
  const f = environment(t)
  f.intersection.callback([{ isIntersecting: true }])
  let inside = false,
    closing = false
  f.doc.modal = { contains: () => inside, hasAttribute: () => closing }
  f.mutations.callback()
  assert.equal(f.current(), false)
  inside = true
  f.mutations.callback()
  assert.equal(f.current(), true)
  closing = true
  f.mutations.callback()
  assert.equal(f.current(), false)
  f.doc.modal = null
  f.mutations.callback()
  assert.equal(f.current(), true)
})

test('missing visibility observation leaves controls usable without starting automatic playback', (t) => {
  const f = environment(t, false)
  assert.equal(f.current(), false)
  f.doc.emit('visibilitychange')
  assert.equal(f.current(), false)
})
