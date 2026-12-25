import { isReadablePage } from '@/src/Terminal/ReadablePage'

function readablePathProvider(): string[] {
  return [
    '/blog/2025-11-10-el-indice-de-indices-z',
    '/projects/huezzle',
    '/projects/huezzle?from=home',
  ]
}

test.each(readablePathProvider())('the page %s can be read', (path) => {
  expect(isReadablePage({ path, component: {} })).toBe(true)
})

function unreadablePathProvider(): string[] {
  return [
    '/',
    '/help',
    '/blog',
    '/blog/',
    '/blog/?compact',
    '/projects/',
    '/katas/40-minute-tetris',
  ]
}

test.each(unreadablePathProvider())('the page %s cannot be read', (path) => {
  expect(isReadablePage({ path, component: {} })).toBe(false)
})

test('a missing page cannot be read', () => {
  expect(isReadablePage({ path: '/blog/missing', component: null })).toBe(false)
})
