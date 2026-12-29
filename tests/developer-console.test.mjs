import test from 'node:test'
import assert from 'node:assert/strict'
import {
  consoleCommands,
  consoleReducer,
  createConsoleState,
  executeConsoleCommand,
} from '../src/developerConsole.ts'

// Isolated fixtures keep command behavior testable without Vite/browser globals.
const data = {
  initialization: ['Ready.', 'Type help.'],
  commands: Object.fromEntries(consoleCommands.map((name) => [name, `Description of ${name}`])),
  profile: ['Verified profile fixture', 'Availability fixture'],
  projects: [
    { name: 'StoreHatch', label: 'Live product', summary: 'Marketplace fixture' },
    { name: 'TechAgroBridge', label: 'Interactive mobile prototype', summary: 'Prototype fixture' },
    { name: 'Prime Haven', label: 'Self-directed concept project', summary: 'Concept fixture' },
  ],
  stack: [{ name: 'Frontend', items: ['React', 'TypeScript'] }],
  contacts: [{ label: 'Email', value: 'hello@example.test', href: 'mailto:hello@example.test' }],
  greeting: 'Hello fixture!',
  unknown: 'Command not found.',
  cleared: 'Output cleared.',
}
const run = (input) => executeConsoleCommand(input, data)
const submit = (state, input) => {
  const typed = consoleReducer(state, { type: 'input', value: input })
  return consoleReducer(typed, { type: 'submit', result: run(input), clearedMessage: data.cleared })
}
const history = (state, direction) => consoleReducer(state, { type: 'history', direction })

test('help lists exactly the eight supported commands; input is trimmed and case-insensitive', () => {
  assert.deepEqual(consoleCommands, [
    'help',
    'whoami',
    'projects',
    'stack',
    'contact',
    'hello',
    'clear',
    'exit',
  ])
  assert.deepEqual(run('  HeLp  '), run('help'))
  assert.deepEqual(
    run('help').lines.map((line) => line.text.split(' ')[0]),
    consoleCommands,
  )
  assert.deepEqual(
    run(' WHOAMI ').lines.map((line) => line.text),
    data.profile,
  )
})

test('project status, verified technologies and contact destinations come from supplied content', () => {
  const projects = run('projects')
    .lines.map((line) => line.text)
    .join('\n')
  for (const project of data.projects) {
    assert(projects.includes(project.name))
    assert(projects.includes(project.label))
    assert(projects.includes(project.summary))
  }
  assert.deepEqual(run('stack').lines, [{ text: 'Frontend: React, TypeScript' }])
  assert.deepEqual(run('contact').lines, [
    { text: 'Email: hello@example.test', href: 'mailto:hello@example.test' },
  ])
  assert.deepEqual(run('hello').lines, [{ text: data.greeting }])
  assert.equal(run('clear').action, 'clear')
  assert.equal(run('EXIT').action, 'exit')
  assert.equal(run(' \t ').action, 'ignore')
})

test('only exact allow-listed commands run; shell, JavaScript, prototype keys and markup remain inert', () => {
  for (const input of [
    'help; exit',
    'help && whoami',
    'help\nexit',
    'help now',
    'constructor',
    '__proto__',
    'toString',
    'eval(1)',
    'alert(1)',
    'fetch("https://example.test")',
    '<img src=x onerror=alert(1)>',
    'phantom',
    'transform',
    'resume',
  ]) {
    const result = run(input)
    assert.equal(result.action, 'output', input)
    assert.deepEqual(result.lines, [
      { text: 'Command not found. Type help to see available commands.' },
    ])
  }
})

test('submitted text is retained as plain echo data and never expanded into executable output', () => {
  const input = '<script>globalThis.consoleInjected = true</script>'
  const result = submit(createConsoleState(data), input)
  assert.equal(result.entries.at(-1).command, input)
  assert.equal(globalThis.consoleInjected, undefined)
  assert(result.entries.at(-1).lines.every((line) => !line.href))
})

test('history navigation is bounded and restores an unfinished draft after browsing up/down', () => {
  let state = submit(submit(createConsoleState(data), 'help'), 'whoami')
  state = consoleReducer(state, { type: 'input', value: 'sta' })
  state = history(state, 'up')
  assert.equal(state.input, 'whoami')
  state = history(state, 'up')
  assert.equal(state.input, 'help')
  assert.equal(history(state, 'up').input, 'help')
  state = history(history(state, 'down'), 'down')
  assert.equal(state.input, 'sta')
  assert.equal(state.historyCursor, null)
  assert.equal(history(state, 'down').input, 'sta')
})

test('editing a recalled command creates a new draft and submitting resets the history position', () => {
  let state = history(submit(createConsoleState(data), 'help'), 'up')
  state = consoleReducer(state, { type: 'input', value: 'hello' })
  assert.equal(state.historyCursor, null)
  state = submit(state, state.input)
  assert.deepEqual(state.history, ['help', 'hello'])
  assert.equal(state.input, '')
  assert.equal(state.draft, '')
  assert.equal(state.historyCursor, null)
  assert.equal(new Set(state.entries.map((entry) => entry.id)).size, state.entries.length)
})

test('clear removes output, announces the change and keeps history; blank input adds nothing', () => {
  let state = submit(createConsoleState(data), 'help')
  state = submit(state, 'clear')
  assert.deepEqual(state.entries, [])
  assert.deepEqual(state.history, ['help', 'clear'])
  assert.equal(state.status, data.cleared)
  assert.equal(history(state, 'up').input, 'clear')
  const empty = createConsoleState(data)
  assert.strictEqual(
    consoleReducer(empty, { type: 'submit', result: run(''), clearedMessage: data.cleared }),
    empty,
  )
  assert.strictEqual(history(empty, 'up'), empty)
})

test('long sessions retain at most 50 output entries and 50 history items with stable unique IDs', () => {
  let state = createConsoleState(data)
  for (let i = 0; i < 120; i++) state = submit(state, i % 2 ? 'help' : 'hello')
  assert.equal(state.entries.length, 50)
  assert.equal(state.history.length, 50)
  assert.equal(new Set(state.entries.map((entry) => entry.id)).size, 50)
  assert.equal(state.entries.at(-1).id, 120)
})
