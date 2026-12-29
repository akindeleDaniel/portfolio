import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { caseStudyDetails, readingProgress } from '../src/caseStudyContent.ts'
import { technologyLogos } from '../src/technologies.ts'

test('reading progress handles boundaries, overscroll and non-scrollable content', () => {
  assert.equal(readingProgress(0, 2000, 500), 0)
  assert.equal(readingProgress(750, 2000, 500), 50)
  assert.equal(readingProgress(1500, 2000, 500), 100)
  assert.equal(readingProgress(-30, 2000, 500), 0)
  assert.equal(readingProgress(1700, 2000, 500), 100)
  assert.equal(readingProgress(0, 400, 500), 0)
})

test('every architecture connection resolves to a distinct, selectable component', () => {
  for (const project of Object.values(caseStudyDetails)) {
    const ids = new Set(project.architecture.nodes.map((node) => node.id))
    assert.equal(ids.size, project.architecture.nodes.length)
    assert.equal(ids.size, 6)
    for (const edge of project.architecture.edges) {
      assert(ids.has(edge.from))
      assert(ids.has(edge.to))
      assert.notEqual(edge.from, edge.to)
      assert(edge.label.length > 0)
    }
    for (const node of project.architecture.nodes) {
      assert(node.responsibility.length > 0)
      assert(
        project.architecture.edges.some((edge) => edge.from === node.id || edge.to === node.id),
      )
    }
  }
})

test('project stack mappings resolve to local SVG marks and Resend uses its official symbol on a disc', () => {
  for (const project of Object.values(caseStudyDetails)) {
    for (const name of project.technologies) {
      const asset = technologyLogos[name]
      assert(asset, name)
      const svg = readFileSync(
        new URL(`../public/technology/${asset.file}`, import.meta.url),
        'utf8',
      )
      assert.match(svg, /<svg/)
      assert.doesNotMatch(svg, /<script|onload=|<foreignObject/i)
    }
  }
  assert.equal(technologyLogos.Resend.invert, false)
  assert.equal(technologyLogos.Resend.disc, true)
  const sources = JSON.parse(
    readFileSync(new URL('../public/technology/sources.json', import.meta.url), 'utf8').replace(
      /^\uFEFF/,
      '',
    ),
  )
  assert.equal(
    sources.icons.find((icon) => icon.slug === 'resend').source,
    'https://cdn.resend.com/brand/resend-icon-black.svg',
  )
})
