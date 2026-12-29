import test from 'node:test'
import assert from 'node:assert/strict'
import { categoryScrollLeft, lockNavigationScroll } from '../src/mobileNavigation.ts'

test('drawer locking restores scroll and existing inline styles exactly, once', () => {
  const style = {
    position: 'relative',
    top: '2px',
    width: '',
    overflow: 'auto',
    paddingRight: '4px',
  }
  const original = { ...style }
  const calls = []
  const window = {
    scrollX: 5,
    scrollY: 920,
    innerWidth: 390,
    getComputedStyle: () => ({ paddingRight: '4px' }),
    scrollTo: (options) => calls.push(options),
  }
  const document = { body: { style }, documentElement: { clientWidth: 375 } }
  const unlock = lockNavigationScroll(window, document)
  assert.equal(style.position, 'fixed')
  assert.equal(style.top, '-920px')
  assert.equal(style.overflow, 'hidden')
  assert.equal(style.paddingRight, '19px')
  unlock()
  unlock()
  assert.deepEqual(style, original)
  assert.deepEqual(calls, [{ left: 5, top: 920, behavior: 'instant' }])
})

test('touch viewport with no scrollbar adds no compensation', () => {
  const style = { position: '', top: '', width: '', overflow: '', paddingRight: '' }
  const unlock = lockNavigationScroll(
    {
      scrollX: 0,
      scrollY: 0,
      innerWidth: 320,
      getComputedStyle: () => ({ paddingRight: '0px' }),
      scrollTo: () => {},
    },
    { body: { style }, documentElement: { clientWidth: 320 } },
  )
  assert.equal(style.paddingRight, '0px')
  unlock()
  assert.equal(style.paddingRight, '')
})

test('selected categories reveal either edge without moving an already visible category', () => {
  assert.equal(categoryScrollLeft(0, 280, 300, 100), 120)
  assert.equal(categoryScrollLeft(200, 280, 20, 100), 20)
  assert.equal(categoryScrollLeft(100, 280, 120, 100), 100)
  assert.equal(categoryScrollLeft(100, 280, 280, 100), 100)
})
