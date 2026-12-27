import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  activeProjectTheme,
  dominantProject,
  projectHref,
  projectSlugs,
  readProjectSlug,
} from '../src/projectExperience.ts'
import { caseStudyDetails } from '../src/caseStudyContent.ts'
import { engineeringCategories, engineeringTools } from '../src/engineeringLabContent.ts'
import { techAgroBridge } from '../src/techAgroBridgeContent.ts'
import { technologyLogos } from '../src/technologies.ts'

test('the third project participates in sharing, closing and theme selection', () => {
  assert.deepEqual(projectSlugs, ['storehatch', 'techagrobridge', 'prime-haven'])
  const href = projectHref('?ref=lab', 'techagrobridge')
  const url = new URL(href, 'https://portfolio.example')
  assert.equal(readProjectSlug(url.search), 'techagrobridge')
  assert.equal(projectHref(url.search, null), '/?ref=lab#projects')
  const scores = { storehatch: 400, techagrobridge: 900, 'prime-haven': 600 }
  assert.equal(dominantProject(scores, 'storehatch'), 'techagrobridge')
  assert.equal(dominantProject({ ...scores, 'prime-haven': 1100 }, 'techagrobridge'), 'prime-haven')
  assert.equal(activeProjectTheme(scores, null, 'techagrobridge', false, null), 'techagrobridge')
  assert.equal(
    activeProjectTheme(scores, 'techagrobridge', 'prime-haven', false, null),
    'techagrobridge',
  )
  assert.equal(activeProjectTheme(scores, null, null, true, 'techagrobridge'), 'techagrobridge')
  assert.equal(dominantProject({}, 'techagrobridge'), null)
})

test('mobile and testing tools connect to the local prototype without backend associations', () => {
  const mobile = engineeringCategories.find((category) => category.name === 'Mobile development')
  assert(mobile)
  for (const name of [
    'React Native',
    'Expo',
    'Expo Router',
    'Zustand',
    'AsyncStorage',
    'Jest',
    'React Native Testing Library',
  ]) {
    const tool = engineeringTools.find((tool) => tool.name === name)
    assert(tool, name)
    assert.deepEqual(tool.projects, ['techagrobridge'])
  }
  for (const name of ['React', 'TypeScript', 'Tailwind CSS', 'Zod']) {
    assert(engineeringTools.find((tool) => tool.name === name).projects.includes('techagrobridge'))
  }
  for (const name of ['Express', 'Prisma', 'PostgreSQL']) {
    assert(!engineeringTools.find((tool) => tool.name === name).projects.includes('techagrobridge'))
  }
  const details = caseStudyDetails.techagrobridge
  assert.equal(details.architecture.nodes.length, 6)
  assert(!details.technologies.includes('PostgreSQL'))
  assert.match(
    details.architecture.nodes.find((node) => node.id === 'sync').responsibility,
    /no network transport/,
  )
})

test('the case study keeps prototype boundaries explicit and assets stay local', () => {
  assert.match(techAgroBridge.notice, /not a production/)
  const text = JSON.stringify(techAgroBridge)
  assert.match(text, /credential-free account selection/)
  assert.match(text, /neither uploads agricultural records/)
  assert.match(text, /no claim is made here about a current passing test count/)
  for (const file of ['techagrobridge.svg', 'techagrobridge-symbol.svg']) {
    const svg = readFileSync(new URL(`../public/brands/${file}`, import.meta.url), 'utf8')
    assert.match(svg, /<svg/)
    assert.doesNotMatch(svg, /<script|onload=|<foreignObject|https?:\/\/(?!www\.w3\.org)/i)
  }
  for (const size of [768, 1440]) {
    const image = readFileSync(
      new URL(`../public/images/techagrobridge-showcase-${size}.webp`, import.meta.url),
    )
    assert.equal(image.toString('ascii', 0, 4), 'RIFF')
    assert.equal(image.toString('ascii', 8, 12), 'WEBP')
    assert(image.length < 250_000)
  }
})

test('monochrome testing marks use the existing light treatment on dark surfaces', () => {
  assert.equal(technologyLogos.Jest.invert, true)
  assert.equal(technologyLogos['React Native Testing Library'].invert, true)
})
