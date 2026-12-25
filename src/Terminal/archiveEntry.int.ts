import { archiveEntry, findAnchor, findArchivedAnchor } from '@/src/Terminal/archiveEntry'

let element: HTMLElement

beforeEach(() => {
  element = document.createElement('div')
  element.innerHTML = `
    <h2 id="título">Title</h2>
    <label for="name">Name</label>
    <input id="name" aria-describedby="título outside" />
    <a class="anchor" href="#t%C3%ADtulo">Anchor</a>
    <a class="empty" href="#">Empty</a>
    <a class="page" href="/blog">Page</a>
  `
})

test('archiving namespaces the ids so that they do not collide with the ones of the next page', () => {
  archiveEntry(element, { id: 3, path: '/help' })

  expect(element.querySelector('h2')?.id).toBe('route-history-3--título')
  expect(element.querySelector('input')?.id).toBe('route-history-3--name')
})

test('archiving updates only the references to elements of the same page', () => {
  archiveEntry(element, { id: 3, path: '/help' })

  expect(element.querySelector('label')?.getAttribute('for')).toBe('route-history-3--name')
  expect(element.querySelector('input')?.getAttribute('aria-describedby')).toBe('route-history-3--título outside')
})

test('archiving makes the anchors point to their original page', () => {
  archiveEntry(element, { id: 3, path: '/help?compact' })

  const anchor = element.querySelector<HTMLAnchorElement>('.anchor')

  expect(anchor?.getAttribute('href')).toBe('/help?compact#t%C3%ADtulo')
  expect(anchor?.target).toBe('_self')
  expect(anchor?.dataset).toMatchObject({ routeHistoryEntry: '3', routeHistoryAnchor: 't%C3%ADtulo' })
})

test('archiving leaves the empty anchors and the links to other pages untouched', () => {
  archiveEntry(element, { id: 3, path: '/help' })

  expect(element.querySelector('.empty')?.getAttribute('href')).toBe('#')
  expect(element.querySelector('.page')?.getAttribute('href')).toBe('/blog')
})

test('finds the element of an encoded hash', () => {
  expect(findAnchor(element, '#t%C3%ADtulo')).toBe(element.querySelector('h2'))
})

function missingHashProvider(): string[] {
  return [
    '',
    '#',
    '#missing',
    '#%E0%A4%A',
  ]
}

test.each(missingHashProvider())('finds nothing for the hash "%s"', (hash) => {
  expect(findAnchor(element, hash)).toBeUndefined()
})

test('finds the element of an anchor once its page is archived', () => {
  archiveEntry(element, { id: 3, path: '/help' })

  expect(findArchivedAnchor(element, 3, 't%C3%ADtulo')).toBe(element.querySelector('h2'))
})

test('archiving accepts a textual id for copies that are not part of the history', () => {
  archiveEntry(element, { id: 'reading-mode', path: '/help' })

  expect(element.querySelector('h2')?.id).toBe('route-history-reading-mode--título')
  expect(findArchivedAnchor(element, 'reading-mode', 't%C3%ADtulo')).toBe(element.querySelector('h2'))
})

test('archiving again replaces the previous namespace', () => {
  archiveEntry(element, { id: 3, path: '/help' })
  archiveEntry(element, { id: 'reading-mode', path: '/help' })

  expect(element.querySelector('h2')?.id).toBe('route-history-reading-mode--título')
  expect(element.querySelector('label')?.getAttribute('for')).toBe('route-history-reading-mode--name')
  expect(element.querySelector<HTMLElement>('.anchor')?.dataset).toMatchObject({
    routeHistoryEntry: 'reading-mode',
    routeHistoryAnchor: 't%C3%ADtulo',
  })
})
