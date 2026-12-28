export const consoleCommands = [
  'help',
  'whoami',
  'projects',
  'stack',
  'contact',
  'hello',
  'clear',
  'exit',
] as const
export type ConsoleCommand = (typeof consoleCommands)[number]
export type ConsoleLine = { text: string; href?: string }
export type ConsoleData = {
  initialization: readonly string[]
  commands: Record<ConsoleCommand, string>
  profile: readonly string[]
  projects: readonly { name: string; label?: string; summary: string }[]
  stack: readonly { name: string; items: readonly string[] }[]
  contacts: readonly { label: string; value: string; href: string }[]
  greeting: string
  unknown: string
  cleared: string
}
export type ConsoleResult = {
  action: 'output' | 'clear' | 'exit' | 'ignore'
  lines: ConsoleLine[]
}

// Exact, case-insensitive allow-list. Input is never parsed as code or a shell.
export function executeConsoleCommand(input: string, data: ConsoleData): ConsoleResult {
  const command = input.trim().toLowerCase()
  const output = (text: readonly string[]): ConsoleResult => ({
    action: 'output',
    lines: text.map((text) => ({ text })),
  })
  switch (command) {
    case '':
      return { action: 'ignore', lines: [] }
    case 'help':
      return output(consoleCommands.map((name) => `${name.padEnd(9)} ${data.commands[name]}`))
    case 'whoami':
      return output(data.profile)
    case 'projects':
      return output(
        data.projects.flatMap((project) => [
          `${project.name}${project.label ? ` — ${project.label}` : ''}`,
          project.summary,
          '',
        ]),
      )
    case 'stack':
      return output(data.stack.map((group) => `${group.name}: ${group.items.join(', ')}`))
    case 'contact':
      return {
        action: 'output',
        lines: data.contacts.map((item) => ({
          text: `${item.label}: ${item.value}`,
          href: item.href,
        })),
      }
    case 'hello':
      return output([data.greeting])
    case 'clear':
      return { action: 'clear', lines: [] }
    case 'exit':
      return { action: 'exit', lines: [] }
    default:
      return output([`${data.unknown} Type help to see available commands.`])
  }
}

export type ConsoleState = {
  input: string
  draft: string
  history: string[]
  historyCursor: number | null
  entries: { id: number; command: string | null; lines: ConsoleLine[] }[]
  nextId: number
  status: string
}
export type ConsoleAction =
  | { type: 'input'; value: string }
  | { type: 'history'; direction: 'up' | 'down' }
  | { type: 'submit'; result: ConsoleResult; clearedMessage: string }

export function createConsoleState(data: ConsoleData): ConsoleState {
  return {
    input: '',
    draft: '',
    history: [],
    historyCursor: null,
    entries: [{ id: 0, command: null, lines: data.initialization.map((text) => ({ text })) }],
    nextId: 1,
    status: '',
  }
}

export function consoleReducer(state: ConsoleState, action: ConsoleAction): ConsoleState {
  if (action.type === 'input')
    return { ...state, input: action.value, draft: action.value, historyCursor: null }
  if (action.type === 'history') {
    if (!state.history.length) return state
    const cursor = state.historyCursor ?? state.history.length
    const next = Math.max(
      0,
      Math.min(state.history.length, cursor + (action.direction === 'up' ? -1 : 1)),
    )
    const draft = state.historyCursor === null ? state.input : state.draft
    return {
      ...state,
      draft,
      historyCursor: next === state.history.length ? null : next,
      input: next === state.history.length ? draft : state.history[next]!,
    }
  }
  if (action.result.action === 'ignore') return state
  const cleared = action.result.action === 'clear'
  return {
    input: '',
    draft: '',
    historyCursor: null,
    // Bound memory during long sessions. History remains available after clear.
    history: [...state.history, state.input.trim()].slice(-50),
    entries: cleared
      ? []
      : [
          ...state.entries,
          { id: state.nextId, command: state.input.trim(), lines: action.result.lines },
        ].slice(-50),
    nextId: state.nextId + 1,
    status: cleared ? action.clearedMessage : '',
  }
}
