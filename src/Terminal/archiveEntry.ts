import type { RouteHistoryItem } from '@/src/Terminal/RouteHistoryItem'

const idReferenceAttributes = [
  'aria-controls',
  'aria-describedby',
  'aria-labelledby',
  'for',
  'form',
  'headers',
  'list',
]

export const readingModeEntryId = 'reading-mode'

const idPrefixPattern = new RegExp(`^route-history-(?:\\d+|${readingModeEntryId})--`)

type EntryId = RouteHistoryItem['id'] | typeof readingModeEntryId

export function archiveEntry(element: HTMLElement, entry: { id: EntryId; path: string }): void {
  const idPrefix = createIdPrefix(entry.id)
  const ids = new Set(Array.from(element.querySelectorAll('[id]'), ({ id }) => id))

  element.querySelectorAll('[id]').forEach((child) => {
    child.id = `${idPrefix}${child.id.replace(idPrefixPattern, '')}`
  })

  idReferenceAttributes.forEach((attribute) => {
    element.querySelectorAll(`[${attribute}]`).forEach((child) => {
      const references = child.getAttribute(attribute)?.split(/\s+/) ?? []
      const namespacedReferences = references.map((reference) =>
        ids.has(reference) ? `${idPrefix}${reference.replace(idPrefixPattern, '')}` : reference,
      )

      child.setAttribute(attribute, namespacedReferences.join(' '))
    })
  })

  element.querySelectorAll<HTMLAnchorElement>('a[href^="#"], a[data-route-history-anchor]').forEach((link) => {
    const anchor = link.dataset.routeHistoryAnchor ?? link.getAttribute('href')?.slice(1)

    if (anchor === undefined || '' === anchor) {
      return
    }

    link.dataset.routeHistoryEntry = entry.id.toString()
    link.dataset.routeHistoryAnchor = anchor
    link.href = `${entry.path}#${anchor}`
    link.target = '_self'
  })
}

export function findAnchor(element: HTMLElement, hash: string): HTMLElement | undefined {
  const id = decodeAnchor(hash.slice(1))

  return '' === id ? undefined : findById(element, id)
}

export function findArchivedAnchor(element: HTMLElement, entryId: EntryId, anchor: string): HTMLElement | undefined {
  return findById(element, `${createIdPrefix(entryId)}${decodeAnchor(anchor)}`)
}

function findById(element: HTMLElement, id: string): HTMLElement | undefined {
  return Array.from(element.querySelectorAll<HTMLElement>('[id]')).find((child) => child.id === id)
}

function createIdPrefix(entryId: EntryId): string {
  return `route-history-${entryId.toString()}--`
}

function decodeAnchor(anchor: string): string {
  try {
    return decodeURIComponent(anchor)
  } catch {
    return anchor
  }
}
