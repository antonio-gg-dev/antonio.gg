import { AppearanceEffect } from '@/src/Appearance/Appearance'
import { appearanceService } from '@/src/Appearance/AppearanceService'
import { Theme, ThemeColor, ThemeId } from '@/src/Appearance/Theme'

const storageKey = 'antonio.gg.theme'
let matchingQueries: string[]

beforeEach(() => {
  matchingQueries = ['(min-width: 1024px)']
  // jsdom does not implement matchMedia.
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: matchingQueries.includes(query) }))
})

afterEach(() => {
  appearanceService.stop()
  vi.unstubAllGlobals()
  window.localStorage.clear()
  document.documentElement.removeAttribute('style')
})

test('starts with Mambo and every effect when nothing is stored', () => {
  appearanceService.start()

  expect(appearanceService.appearance).toMatchObject({
    theme: { id: ThemeId.Mambo },
    customTheme: null,
    aberration: true,
    flicker: true,
    curvature: true,
    scanlines: true,
    sweep: true,
  })
  expect(document.documentElement.dataset.theme).toBe('mambo')
})

test('disables the animated effects when the user prefers reduced motion', () => {
  matchingQueries.push('(prefers-reduced-motion: reduce)')

  appearanceService.start()

  expect(appearanceService.appearance).toMatchObject({
    aberration: true,
    flicker: false,
    scanlines: true,
    sweep: false,
  })
})

test('disables the curvature on small screens', () => {
  matchingQueries = []

  appearanceService.start()

  expect(appearanceService.appearance.curvature).toBe(false)
})

test('restores the stored theme and effects', () => {
  window.localStorage.setItem(storageKey, JSON.stringify({ theme: 'solaris', scanlines: false }))

  appearanceService.start()

  expect(appearanceService.appearance).toMatchObject({
    theme: { id: ThemeId.Solaris },
    scanlines: false,
    aberration: true,
  })
  expect(document.documentElement.dataset.effectScanlines).toBe('false')
  expect(document.documentElement.dataset.effectSweep).toBe('false')
})

test('restores the legacy format, which only stored the theme id', () => {
  window.localStorage.setItem(storageKey, 'chocula')

  appearanceService.start()

  expect(appearanceService.appearance.theme.id).toBe(ThemeId.Chocula)
})

function invalidAppearanceProvider(): string[] {
  return [
    '{broken',
    '[]',
    'null',
    '{"theme":"unknown"}',
    '{"theme":"custom","background":"red"}',
  ]
}

test.each(invalidAppearanceProvider())('falls back to Mambo when the stored value is %s', (value) => {
  window.localStorage.setItem(storageKey, value)

  appearanceService.start()

  expect(appearanceService.appearance.theme.id).toBe(ThemeId.Mambo)
})

test('a chosen theme is still active after restarting', () => {
  appearanceService.start()
  appearanceService.activateTheme(Theme.p1Phosphor())
  appearanceService.stop()

  appearanceService.start()

  expect(appearanceService.appearance.theme.id).toBe(ThemeId.P1Phosphor)
})

test('a changed color creates a custom theme that is still active after restarting', () => {
  appearanceService.start()
  appearanceService.activateThemeColor(ThemeColor.Primary, '#123456')
  appearanceService.stop()

  appearanceService.start()

  expect(appearanceService.appearance.theme).toMatchObject({ id: ThemeId.Custom, primary: '#123456' })
  expect(document.documentElement.style.getPropertyValue('--color-primary')).toBe('#123456')
})

test('the custom colors leave the document when a preset theme is chosen, but are remembered', () => {
  appearanceService.start()
  appearanceService.activateThemeColor(ThemeColor.Primary, '#123456')

  appearanceService.activateTheme(Theme.solaris())

  expect(document.documentElement.style.getPropertyValue('--color-primary')).toBe('')
  expect(appearanceService.appearance.customTheme?.primary).toBe('#123456')
})

test('the document exposes whether the active theme is light or dark, custom themes included', () => {
  appearanceService.start()
  expect(document.documentElement.dataset.colorScheme).toBe('dark')

  appearanceService.activateTheme(Theme.solaris())
  expect(document.documentElement.dataset.colorScheme).toBe('light')

  appearanceService.activateThemeColor(ThemeColor.Primary, '#123456')
  expect(document.documentElement.dataset.colorScheme).toBe('light')
})

test('disabling the aberration also stops its flicker in the document', () => {
  appearanceService.start()

  appearanceService.activateEffect(AppearanceEffect.Aberration, false)

  expect(document.documentElement.dataset.effectAberration).toBe('false')
  expect(document.documentElement.dataset.effectFlicker).toBe('false')
  expect(appearanceService.appearance.flicker).toBe(true)
})

test('applies the changes made in another tab', () => {
  appearanceService.start()

  window.dispatchEvent(new StorageEvent('storage', { key: storageKey, newValue: '{"theme":"solaris"}' }))

  expect(appearanceService.appearance.theme.id).toBe(ThemeId.Solaris)
})

test('ignores the changes that other keys receive in another tab', () => {
  appearanceService.start()

  window.dispatchEvent(new StorageEvent('storage', { key: 'other', newValue: '{"theme":"solaris"}' }))

  expect(appearanceService.appearance.theme.id).toBe(ThemeId.Mambo)
})

test('ignores the changes made in another tab after stopping', () => {
  appearanceService.start()
  appearanceService.stop()

  window.dispatchEvent(new StorageEvent('storage', { key: storageKey, newValue: '{"theme":"solaris"}' }))

  expect(appearanceService.appearance.theme.id).toBe(ThemeId.Mambo)
})
