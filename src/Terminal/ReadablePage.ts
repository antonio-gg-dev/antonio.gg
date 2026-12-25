import type { RouteHistoryItem } from '@/src/Terminal/RouteHistoryItem'

const readablePathPattern = /^\/(blog|projects)\/[^/?]+/

export const nothingToReadMessage = 'No hay nada que leer en esta página.'

export function isReadablePage(entry: Pick<RouteHistoryItem, 'path' | 'component'>): boolean {
  return null !== entry.component && readablePathPattern.test(entry.path)
}
