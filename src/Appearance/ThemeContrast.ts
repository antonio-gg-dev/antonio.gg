import { colord, extend } from 'colord'
import a11yPlugin from 'colord/plugins/a11y'
import { ThemeColor, type Theme } from '@/src/Appearance/Theme'

extend([a11yPlugin])

const LARGE_TEXT_MIN_RATIO = 3
export const AA_MIN_RATIO = 4.5
const AAA_MIN_RATIO = 7

const surfaceColors = [
  ThemeColor.Background,
  ThemeColor.Neutral,
]
const contentColors = [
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

export enum ContrastLevel {
  Fail = 'fail',
  LargeText = 'large-text',
  AA = 'aa',
  AAA = 'aaa',
}

export interface ContrastPair {
  color: ThemeColor
  ratio: number
}

export interface ColorContrast {
  level: ContrastLevel
  insufficientPairs: ContrastPair[]
}

export function themeColorContrast(theme: Theme, color: ThemeColor): ColorContrast | null {
  const pairs = pairedColors(color).map((pairedColor) => ({
    color: pairedColor,
    ratio: colord(theme[color]).contrast(theme[pairedColor]),
  }))

  if (0 === pairs.length) {
    return null
  }

  return {
    level: contrastLevel(Math.min(...pairs.map((pair) => pair.ratio))),
    insufficientPairs: pairs.filter((pair) => pair.ratio < AA_MIN_RATIO),
  }
}

export function themeContrastLevel(theme: Theme): ContrastLevel {
  const ratios = surfaceColors.flatMap((surfaceColor) =>
    contentColors.map((contentColor) => colord(theme[surfaceColor]).contrast(theme[contentColor])),
  )

  return contrastLevel(Math.min(...ratios))
}

function pairedColors(color: ThemeColor): ThemeColor[] {
  if (surfaceColors.includes(color)) {
    return contentColors
  }

  if (contentColors.includes(color)) {
    return surfaceColors
  }

  return []
}

function contrastLevel(ratio: number): ContrastLevel {
  if (ratio >= AAA_MIN_RATIO) {
    return ContrastLevel.AAA
  }

  if (ratio >= AA_MIN_RATIO) {
    return ContrastLevel.AA
  }

  if (ratio >= LARGE_TEXT_MIN_RATIO) {
    return ContrastLevel.LargeText
  }

  return ContrastLevel.Fail
}
