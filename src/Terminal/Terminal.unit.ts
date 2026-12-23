import {
  appendCommand,
  appendError,
  appendRoute,
  clearTerminal,
  createTerminal,
  type Terminal,
} from '@/src/Terminal/Terminal'
import type { RouteHistoryItem } from '@/src/Terminal/RouteHistoryItem'

let home: RouteHistoryItem
let help: RouteHistoryItem
let terminal: Terminal

beforeEach(() => {
  home = { id: 0, path: '/', hash: '', component: null, data: {} as RouteHistoryItem['data'] }
  help = { id: 1, path: '/help', hash: '', component: null, data: {} as RouteHistoryItem['data'] }
  terminal = createTerminal(home)
})

test('a new terminal shows the first page and the hint', () => {
  expect(terminal.entries).toEqual([home])
  expect(terminal.timeline).toEqual([
    { key: 'route-0', type: 'route', entry: home },
    { key: 'hint-help', type: 'hint' },
  ])
})

test('a visited page is added after everything already shown', () => {
  const visited = appendRoute(terminal, help)

  expect(visited.entries).toEqual([
    home,
    help,
  ])
  expect(visited.timeline.at(-1)).toEqual({ key: 'route-1', type: 'route', entry: help })
  expect(visited.timeline).toHaveLength(3)
})

test('a command and its error are added in order with distinct keys', () => {
  const failed = appendError(appendCommand(terminal, 'unknown', '~/blog'), 'Not found')

  expect(failed.timeline.slice(2)).toEqual([
    { key: 'terminal-1', type: 'command', command: 'unknown', shellPath: '~/blog' },
    { key: 'terminal-2', type: 'error', message: 'Not found' },
  ])
  expect(failed.entries).toEqual([home])
})

test('clearing hides everything but remembers the current page', () => {
  const cleared = clearTerminal(appendRoute(terminal, help), false)

  expect(cleared.timeline).toEqual([])
  expect(cleared.entries).toEqual([help])
})

test('clearing can keep the current page on screen', () => {
  const cleared = clearTerminal(appendCommand(appendRoute(terminal, help), 'snake', '~'), true)

  expect(cleared.timeline).toEqual([{ key: 'route-1', type: 'route', entry: help }])
  expect(cleared.entries).toEqual([help])
})

test('the keys are not reused after clearing', () => {
  const cleared = clearTerminal(appendCommand(terminal, 'clear', '~'), false)

  expect(appendCommand(cleared, 'help', '~').timeline[0].key).toBe('terminal-2')
})
