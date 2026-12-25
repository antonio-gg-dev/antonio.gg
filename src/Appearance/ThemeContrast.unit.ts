import { Theme, ThemeColor } from '@/src/Appearance/Theme'
import { ContrastLevel, themeColorContrast, themeContrastLevel } from '@/src/Appearance/ThemeContrast'

function contrastLevelProvider(): Array<
  [
    string,
    number,
    ContrastLevel,
  ]
> {
  return [
    [
      '#226622',
      2.99,
      ContrastLevel.Fail,
    ],
    [
      '#246624',
      3,
      ContrastLevel.LargeText,
    ],
    [
      '#6C776C',
      4.49,
      ContrastLevel.LargeText,
    ],
    [
      '#6D776D',
      4.5,
      ContrastLevel.AA,
    ],
    [
      '#3AAA3A',
      6.99,
      ContrastLevel.AA,
    ],
    [
      '#3CAA3C',
      7,
      ContrastLevel.AAA,
    ],
  ]
}

test.each(contrastLevelProvider())('%s has a ratio of %d on black and the level %s', (primary, _ratio, expected) => {
  const theme = Theme.custom(Theme.mambo(), { background: '#000000', neutral: '#000000', primary })

  expect(themeColorContrast(theme, ThemeColor.Primary)?.level).toBe(expected)
})

test('a color takes the level of its worst pair', () => {
  const theme = Theme.custom(Theme.mambo(), { background: '#000000', neutral: '#FFFFFF', primary: '#FFFFFF' })

  expect(themeColorContrast(theme, ThemeColor.Primary)).toEqual({
    level: ContrastLevel.Fail,
    insufficientPairs: [{ color: ThemeColor.Neutral, ratio: 1 }],
  })
})

test('a color without insufficient pairs only has a level', () => {
  expect(themeColorContrast(Theme.mambo(), ThemeColor.Foreground)).toEqual({
    level: ContrastLevel.AAA,
    insufficientPairs: [],
  })
})

test('a pair between 3 and 4.5 is insufficient', () => {
  const theme = Theme.custom(Theme.mambo(), { background: '#2E3436', neutral: '#3B4040', warning: '#C4A000' })

  expect(themeColorContrast(theme, ThemeColor.Warning)).toEqual({
    level: ContrastLevel.LargeText,
    insufficientPairs: [{ color: ThemeColor.Neutral, ratio: 4.2 }],
  })
})

function pairedColorProvider(): ThemeColor[] {
  return [
    ThemeColor.Foreground,
    ThemeColor.NeutralEmphasis,
    ThemeColor.Danger,
    ThemeColor.DangerEmphasis,
    ThemeColor.Success,
    ThemeColor.SuccessEmphasis,
    ThemeColor.Warning,
    ThemeColor.WarningEmphasis,
    ThemeColor.Primary,
    ThemeColor.PrimaryEmphasis,
    ThemeColor.Accent,
    ThemeColor.AccentEmphasis,
    ThemeColor.Info,
    ThemeColor.InfoEmphasis,
  ]
}

test.each(pairedColorProvider())('the pairs of %s with background and neutral count for both colors', (color) => {
  const theme = Theme.custom(Theme.mambo(), {
    background: '#000000',
    neutral: '#000000',
    foreground: '#FFFFFF',
    neutralEmphasis: '#FFFFFF',
    danger: '#FFFFFF',
    dangerEmphasis: '#FFFFFF',
    success: '#FFFFFF',
    successEmphasis: '#FFFFFF',
    warning: '#FFFFFF',
    warningEmphasis: '#FFFFFF',
    primary: '#FFFFFF',
    primaryEmphasis: '#FFFFFF',
    accent: '#FFFFFF',
    accentEmphasis: '#FFFFFF',
    info: '#FFFFFF',
    infoEmphasis: '#FFFFFF',
    [color]: '#000000',
  })

  expect(themeColorContrast(theme, color)).toEqual({
    level: ContrastLevel.Fail,
    insufficientPairs: [
      { color: ThemeColor.Background, ratio: 1 },
      { color: ThemeColor.Neutral, ratio: 1 },
    ],
  })
  expect(themeColorContrast(theme, ThemeColor.Background)).toEqual({
    level: ContrastLevel.Fail,
    insufficientPairs: [{ color, ratio: 1 }],
  })
  expect(themeColorContrast(theme, ThemeColor.Neutral)).toEqual({
    level: ContrastLevel.Fail,
    insufficientPairs: [{ color, ratio: 1 }],
  })
})

function accessibleThemeProvider(): Theme[] {
  return [
    Theme.chocula(),
    Theme.mambo(),
    Theme.p1Phosphor(),
    Theme.solaris(),
  ]
}

test.each(accessibleThemeProvider())('$name has no insufficient pairs', (theme) => {
  const insufficientPairs = Object.values(ThemeColor).flatMap(
    (color) => themeColorContrast(theme, color)?.insufficientPairs ?? [],
  )

  expect(insufficientPairs).toEqual([])
})

function highContrastThemeProvider(): Theme[] {
  return [
    Theme.arrakis(),
    Theme.atlantis(),
  ]
}

test.each(highContrastThemeProvider())('every color of $name reaches AAA', (theme) => {
  const colors = Object.values(ThemeColor).filter((color) => ThemeColor.Bezel !== color)

  const levels = colors.map((color) => themeColorContrast(theme, color)?.level)

  expect(levels).toEqual(colors.map(() => ContrastLevel.AAA))
})

test('a theme takes the level of its worst color', () => {
  expect(themeContrastLevel(Theme.arrakis())).toBe(ContrastLevel.AAA)
  expect(themeContrastLevel(Theme.mambo())).toBe(ContrastLevel.AA)
  expect(themeContrastLevel(Theme.custom(Theme.arrakis(), { infoEmphasis: '#FFFFFF' }))).toBe(ContrastLevel.Fail)
})

test('every color of TRES is readable at least in large text', () => {
  expect(themeContrastLevel(Theme.tres())).toBe(ContrastLevel.LargeText)
})

test('background and neutral are not compared with each other', () => {
  const theme = Theme.custom(Theme.chocula(), {
    background: '#000000',
    neutral: '#000000',
    neutralEmphasis: '#FFFFFF',
  })

  expect(themeColorContrast(theme, ThemeColor.Background)?.insufficientPairs).toEqual([])
  expect(themeColorContrast(theme, ThemeColor.Neutral)?.insufficientPairs).toEqual([])
})

test('the bezel has no contrast', () => {
  expect(themeColorContrast(Theme.mambo(), ThemeColor.Bezel)).toBeNull()
})
