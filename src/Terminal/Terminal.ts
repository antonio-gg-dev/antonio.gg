import type { RouteHistoryItem } from '@/src/Terminal/RouteHistoryItem'
import type { RouteHistoryTimelineItem } from '@/src/Terminal/RouteHistoryTimelineItem'

export interface Terminal {
  entries: RouteHistoryItem[]
  timeline: RouteHistoryTimelineItem[]
  nextTimelineId: number
}

export function createTerminal(entry: RouteHistoryItem): Terminal {
  return {
    entries: [entry],
    timeline: [
      createRouteTimelineItem(entry),
      { key: 'hint-help', type: 'hint' },
    ],
    nextTimelineId: 1,
  }
}

export function appendRoute(terminal: Terminal, entry: RouteHistoryItem): Terminal {
  return {
    ...terminal,
    entries: [
      ...terminal.entries,
      entry,
    ],
    timeline: [
      ...terminal.timeline,
      createRouteTimelineItem(entry),
    ],
  }
}

export function appendCommand(terminal: Terminal, command: string, shellPath: string): Terminal {
  return appendOutput(terminal, { key: createOutputKey(terminal), type: 'command', command, shellPath })
}

export function appendError(terminal: Terminal, message: string): Terminal {
  return appendOutput(terminal, { key: createOutputKey(terminal), type: 'error', message })
}

export function clearTerminal(terminal: Terminal, preserveCurrentRoute: boolean): Terminal {
  const entries = terminal.entries.slice(-1)

  return {
    ...terminal,
    entries,
    timeline: preserveCurrentRoute ? entries.map(createRouteTimelineItem) : [],
  }
}

function appendOutput(terminal: Terminal, item: RouteHistoryTimelineItem): Terminal {
  return {
    ...terminal,
    timeline: [
      ...terminal.timeline,
      item,
    ],
    nextTimelineId: terminal.nextTimelineId + 1,
  }
}

function createOutputKey(terminal: Terminal): string {
  return `terminal-${terminal.nextTimelineId.toString()}`
}

function createRouteTimelineItem(entry: RouteHistoryItem): RouteHistoryTimelineItem {
  return { key: `route-${entry.id.toString()}`, type: 'route', entry }
}
