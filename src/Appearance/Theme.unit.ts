import { ColorScheme, isPresetThemeId, Theme, ThemeId } from '@/src/Appearance/Theme'

function presetThemeIdProvider(): Array<
  [
    unknown,
    boolean,
  ]
> {
  return [
    [
      ThemeId.Mambo,
      true,
    ],
    [
      ThemeId.Solaris,
      true,
    ],
    [
      ThemeId.Custom,
      false,
    ],
    [
      'unknown',
      false,
    ],
    [
      'toString',
      false,
    ],
    [
      null,
      false,
    ],
  ]
}

test.each(presetThemeIdProvider())('recognizes %s as a preset theme id: %s', (value, expected) => {
  expect(isPresetThemeId(value)).toBe(expected)
})

test('a custom theme inherits every color that is not overridden', () => {
  const source = Theme.chocula()

  const theme = Theme.custom(source, { primary: '#123456' })

  expect(theme.toCssProperties()).toEqual({ ...source.toCssProperties(), '--color-primary': '#123456' })
  expect(theme.id).toBe(ThemeId.Custom)
})

test('a custom theme is light when its background is lighter than its foreground', () => {
  const theme = Theme.custom(Theme.mambo(), { background: '#FFFFFF', foreground: '#000000' })

  expect(theme.colorScheme).toBe(ColorScheme.Light)
})

test('a custom theme is dark when its background is darker than its foreground', () => {
  const theme = Theme.custom(Theme.solaris(), { background: '#000000', foreground: '#FFFFFF' })

  expect(theme.colorScheme).toBe(ColorScheme.Dark)
})

test('a custom theme is light when its background is barely lighter than its foreground', () => {
  const theme = Theme.custom(Theme.mambo(), { background: '#202020', foreground: '#1C1C1C' })

  expect(theme.colorScheme).toBe(ColorScheme.Light)
})

test('every semantic color of P1 Phosphor is different', () => {
  const theme = Theme.p1Phosphor()

  const colors = new Set([
    theme.danger,
    theme.dangerEmphasis,
    theme.success,
    theme.successEmphasis,
    theme.warning,
    theme.warningEmphasis,
    theme.primary,
    theme.primaryEmphasis,
    theme.accent,
    theme.accentEmphasis,
    theme.info,
    theme.infoEmphasis,
  ])

  expect(colors.size).toBe(12)
})

test('exposes the color scheme and the colors as CSS properties', () => {
  expect(Theme.solaris().toCssProperties()).toMatchObject({
    'color-scheme': 'light',
    '--color-background': '#FDF6E3',
    '--color-info-emphasis': '#2AA198',
  })
})
