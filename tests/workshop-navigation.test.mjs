import test from 'node:test'
import assert from 'node:assert/strict'
import { workshopDestination } from '../src/workshopNavigation.ts'

test('workshop keyboard navigation follows stage order and wraps at either end', () => {
  for (let current = 0; current < 4; current++) {
    assert.equal(workshopDestination('ArrowRight', current, 4), (current + 1) % 4)
    assert.equal(workshopDestination('ArrowDown', current, 4), (current + 1) % 4)
    assert.equal(workshopDestination('ArrowLeft', current, 4), (current + 3) % 4)
    assert.equal(workshopDestination('ArrowUp', current, 4), (current + 3) % 4)
  }
})

test('Home and End reach the endpoints from any stage', () => {
  for (let current = 0; current < 4; current++) {
    assert.equal(workshopDestination('Home', current, 4), 0)
    assert.equal(workshopDestination('End', current, 4), 3)
  }
})

test('ordinary button activation, Tab and unrelated shortcuts retain native behavior', () => {
  for (const key of ['Tab', 'Enter', ' ', 'Escape', 'PageDown', 'a']) {
    assert.equal(workshopDestination(key, 1, 4), null)
  }
  assert.equal(workshopDestination('ArrowRight', 0, 0), null)
  assert.equal(workshopDestination('ArrowLeft', -1, 4), null)
  assert.equal(workshopDestination('End', 4, 4), null)
  assert.equal(workshopDestination('ArrowRight', 0, 1), 0)
})
