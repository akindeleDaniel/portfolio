import test from 'node:test'
import assert from 'node:assert/strict'
import { engineeringCategories, engineeringTools } from '../src/engineeringLabContent.ts'
import { caseStudyDetails } from '../src/caseStudyContent.ts'
import { technologyLogos } from '../src/technologies.ts'

test('laboratory connections and category membership resolve to unique supported tools', () => {
  const names = new Set(engineeringTools.map((tool) => tool.name))
  assert.equal(names.size, engineeringTools.length)
  assert.equal(
    new Set(engineeringCategories.map((category) => category.name)).size,
    engineeringCategories.length,
  )
  for (const category of engineeringCategories) {
    assert(category.tools.length > 0)
    assert(category.context.length > 0)
  }
  for (const tool of engineeringTools) {
    assert(tool.purpose.length > 0)
    assert(tool.usage.length > 0)
    assert(tool.projects.length > 0)
    if (tool.logo) assert(technologyLogos[tool.logo])
    for (const slug of tool.projects) {
      assert(caseStudyDetails[slug])
      if (tool.logo)
        assert(caseStudyDetails[slug].technologies.includes(tool.logo), `${tool.name}: ${slug}`)
    }
    for (const connection of tool.related) {
      assert(names.has(connection.name), `${tool.name} -> ${connection.name}`)
      assert.notEqual(connection.name, tool.name)
      assert(connection.reason.length > 0)
      const related = engineeringTools.find((item) => item.name === connection.name)
      assert(
        tool.projects.some((slug) => related.projects.includes(slug)),
        'Connected tools share a verified project',
      )
    }
  }
})

test('the laboratory retains the original skill areas without fabricated metrics', () => {
  for (const name of [
    'React',
    'TypeScript',
    'Vite',
    'Node.js',
    'Express',
    'Prisma',
    'PostgreSQL',
    'Paystack',
    'Flutterwave',
    'Webhooks',
    'Cloudflare',
    'Render',
    'ZeptoMail',
    'Database testing',
  ]) {
    assert(
      engineeringTools.some((tool) => tool.name === name),
      name,
    )
  }
  assert(
    engineeringCategories
      .find((category) => category.name === 'Frontend')
      .context.includes('Responsive'),
  )
  assert(
    engineeringCategories
      .find((category) => category.name === 'Backend & data')
      .context.includes('REST'),
  )
  assert.deepEqual(engineeringTools.find((tool) => tool.name === 'Next.js').projects, [
    'prime-haven',
  ])
  assert.deepEqual(engineeringTools.find((tool) => tool.name === 'React').projects, [
    'storehatch',
    'prime-haven',
    'techagrobridge',
  ])
  assert.doesNotMatch(JSON.stringify(engineeringCategories), /\d+%|proficiency|expert level/i)
})
