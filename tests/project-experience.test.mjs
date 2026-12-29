import test from 'node:test'
import assert from 'node:assert/strict'
import {
  activeProjectTheme,
  dominantProject,
  projectHref,
  readProjectSlug,
  visibleProjectArea,
} from '../src/projectExperience.ts'

test('only known case studies restore from a public URL', () => {
  assert.equal(readProjectSlug('?project=storehatch'), 'storehatch')
  assert.equal(readProjectSlug('?project=prime-haven'), 'prime-haven')
  for (const search of [
    '',
    '?project=',
    '?project=unknown',
    '?project=STOREHATCH',
    '?project=%3Cscript%3E',
  ]) {
    assert.equal(readProjectSlug(search), null)
  }
})

test('opening, sharing and closing retain unrelated query parameters', () => {
  const opened = projectHref('?ref=profile&campaign=hello%20world', 'prime-haven')
  assert.equal(opened, '/?ref=profile&campaign=hello+world&project=prime-haven#projects')
  const shared = new URL(opened, 'https://portfolio.example')
  assert.equal(readProjectSlug(shared.search), 'prime-haven')
  assert.equal(projectHref(shared.search, null), '/?ref=profile&campaign=hello+world#projects')
  assert.equal(projectHref('', null), '/#projects')
})

test('legacy mapping replaces the project parameter without duplicates', () => {
  const href = projectHref('?project=unknown&ref=old-link', 'storehatch')
  const url = new URL(href, 'https://portfolio.example')
  assert.equal(url.pathname, '/')
  assert.equal(url.hash, '#projects')
  assert.deepEqual(url.searchParams.getAll('project'), ['storehatch'])
  assert.equal(url.searchParams.get('ref'), 'old-link')
})

test('mobile theme follows the largest visible area and resets outside work', () => {
  assert.equal(dominantProject({ storehatch: 300, 'prime-haven': 600 }, null), 'prime-haven')
  assert.equal(dominantProject({ storehatch: 0, 'prime-haven': 0 }, 'prime-haven'), null)
  assert.equal(dominantProject({}, null), null)
  assert.equal(dominantProject({ storehatch: -1 }, null), null)
})

test('near ties retain the active project but a clear winner takes over', () => {
  assert.equal(
    dominantProject({ storehatch: 900, 'prime-haven': 1000 }, 'storehatch'),
    'storehatch',
  )
  assert.equal(
    dominantProject({ storehatch: 800, 'prime-haven': 1000 }, 'storehatch'),
    'prime-haven',
  )
  assert.equal(dominantProject({ storehatch: 0, 'prime-haven': 1000 }, 'storehatch'), 'prime-haven')
})

test('visibility excludes content behind the sticky header and outside the viewport', () => {
  assert.equal(visibleProjectArea({ left: 0, right: 200, top: 0, bottom: 100 }, 400, 800, 80), 4000)
  assert.equal(
    visibleProjectArea({ left: -50, right: 150, top: 100, bottom: 300 }, 400, 800, 80),
    30000,
  )
  assert.equal(visibleProjectArea({ left: 0, right: 200, top: -200, bottom: 79 }, 400, 800, 80), 0)
  assert.equal(
    visibleProjectArea({ left: 500, right: 700, top: 100, bottom: 300 }, 400, 800, 80),
    0,
  )
})

test('keyboard and pointer activation require a visible project; mobile has a visibility fallback', () => {
  const scores = { storehatch: 500, 'prime-haven': 1000 }
  assert.equal(
    activeProjectTheme(scores, 'storehatch', 'prime-haven', true, 'prime-haven'),
    'storehatch',
  )
  assert.equal(activeProjectTheme(scores, null, 'storehatch', true, 'prime-haven'), 'storehatch')
  assert.equal(activeProjectTheme(scores, null, null, true, 'prime-haven'), 'prime-haven')
  assert.equal(activeProjectTheme(scores, null, null, false, 'prime-haven'), null)
  assert.equal(activeProjectTheme({ storehatch: 0 }, 'storehatch', 'storehatch', false, null), null)
})
