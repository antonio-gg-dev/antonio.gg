import { getNavigationOrigin } from '@/src/Terminal/NavigationOrigin'

afterEach(() => {
  window.history.replaceState({}, '', '/')
})

test('remembers the URL where a click happened even if the click itself navigates', () => {
  const click = new MouseEvent('click', { bubbles: true })
  window.history.replaceState({}, '', '/origin')
  document.body.addEventListener(
    'click',
    () => {
      window.history.replaceState({}, '', '/target')
    },
    { once: true },
  )

  document.body.dispatchEvent(click)

  expect(getNavigationOrigin(click)).toBe(`${window.location.origin}/origin`)
})

test('a click that never reached the window has no origin', () => {
  expect(getNavigationOrigin(new MouseEvent('click'))).toBeNull()
})
