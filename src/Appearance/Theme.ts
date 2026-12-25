import { colord, extend } from 'colord'
import a11yPlugin from 'colord/plugins/a11y'

extend([a11yPlugin])

const BLACK = '#000000'

export enum ThemeId {
  Arrakis = 'arrakis',
  Atlantis = 'atlantis',
  Chocula = 'chocula',
  Mambo = 'mambo',
  P1Phosphor = 'p1-phosphor',
  Custom = 'custom',
  Solaris = 'solaris',
  Tres = 'tres',
}

export type PresetThemeId = Exclude<ThemeId, ThemeId.Custom>

export function isPresetThemeId(value: unknown): value is PresetThemeId {
  return 'string' === typeof value && Object.hasOwn(Theme.all(), value)
}

export enum ThemeColor {
  Bezel = 'bezel',
  Background = 'background',
  Foreground = 'foreground',
  Neutral = 'neutral',
  NeutralEmphasis = 'neutralEmphasis',
  Danger = 'danger',
  DangerEmphasis = 'dangerEmphasis',
  Success = 'success',
  SuccessEmphasis = 'successEmphasis',
  Warning = 'warning',
  WarningEmphasis = 'warningEmphasis',
  Primary = 'primary',
  PrimaryEmphasis = 'primaryEmphasis',
  Accent = 'accent',
  AccentEmphasis = 'accentEmphasis',
  Info = 'info',
  InfoEmphasis = 'infoEmphasis',
}

export enum ColorScheme {
  Dark = 'dark',
  Light = 'light',
}

export class Theme {
  private constructor(
    public readonly id: ThemeId,
    public readonly name: string,
    public readonly colorScheme: ColorScheme,
    public readonly bezel: string,
    public readonly background: string,
    public readonly foreground: string,
    public readonly neutral: string,
    public readonly neutralEmphasis: string,
    public readonly danger: string,
    public readonly dangerEmphasis: string,
    public readonly success: string,
    public readonly successEmphasis: string,
    public readonly warning: string,
    public readonly warningEmphasis: string,
    public readonly primary: string,
    public readonly primaryEmphasis: string,
    public readonly accent: string,
    public readonly accentEmphasis: string,
    public readonly info: string,
    public readonly infoEmphasis: string,
  ) {}

  public static all(): Record<PresetThemeId, Theme> {
    return {
      [ThemeId.Arrakis]: Theme.arrakis(),
      [ThemeId.Atlantis]: Theme.atlantis(),
      [ThemeId.Chocula]: Theme.chocula(),
      [ThemeId.Mambo]: Theme.mambo(),
      [ThemeId.P1Phosphor]: Theme.p1Phosphor(),
      [ThemeId.Solaris]: Theme.solaris(),
      [ThemeId.Tres]: Theme.tres(),
    }
  }

  public static arrakis(): Theme {
    return new Theme(
      ThemeId.Arrakis,
      'Arrakis',
      ColorScheme.Light,
      '#1A0D00',
      '#FFFAF0',
      '#2B1600',
      '#FFF0D6',
      '#6A4A29',
      '#8F0000',
      '#A70000',
      '#005007',
      '#005E08',
      '#584100',
      '#674C00',
      '#002DC2',
      '#0022FC',
      '#830069',
      '#99007A',
      '#004C52',
      '#00596B',
    )
  }

  public static atlantis(): Theme {
    return new Theme(
      ThemeId.Atlantis,
      'Atlantis',
      ColorScheme.Dark,
      '#000000',
      '#021B2B',
      '#E8FAFF',
      '#07293D',
      '#87B9CB',
      '#FF9585',
      '#FFB9BC',
      '#63C763',
      '#63E563',
      '#D0BC00',
      '#EFEF00',
      '#4DBBFF',
      '#B0CCFF',
      '#F78FE7',
      '#FEBAD7',
      '#00D3D0',
      '#70E9F3',
    )
  }

  public static chocula(): Theme {
    return new Theme(
      ThemeId.Chocula,
      'Chocula',
      ColorScheme.Dark,
      '#000000',
      '#282A36',
      '#F8F8F2',
      '#21222C',
      '#8491B8',
      '#FF5555',
      '#FF6E6E',
      '#50FA7B',
      '#69FF94',
      '#F1FA8C',
      '#FFFFA5',
      '#BD93F9',
      '#D6ACFF',
      '#FF79C6',
      '#FF92DF',
      '#8BE9FD',
      '#A4FFFF',
    )
  }

  public static mambo(): Theme {
    return new Theme(
      ThemeId.Mambo,
      'Mambo',
      ColorScheme.Dark,
      '#000000',
      '#23282A',
      '#EEEEEC',
      '#2E3436',
      '#D3D7CF',
      '#FF6969',
      '#F8A5A5',
      '#58AF06',
      '#8AE234',
      '#C4A000',
      '#FCE94F',
      '#739DD3',
      '#9FBEDE',
      '#B18FB6',
      '#CEB2CB',
      '#06ACAF',
      '#34E2E2',
    )
  }

  public static p1Phosphor(): Theme {
    return new Theme(
      ThemeId.P1Phosphor,
      'P1 Phosphor',
      ColorScheme.Dark,
      '#000000',
      '#001408',
      '#B6FFC5',
      '#082A11',
      '#20A040',
      '#24B548',
      '#00F23C',
      '#2BD756',
      '#2BFF60',
      '#68EE88',
      '#9DFFB6',
      '#28C74F',
      '#00FA3E',
      '#209F40',
      '#00EA3A',
      '#3DE566',
      '#74FF97',
    )
  }

  public static solaris(): Theme {
    return new Theme(
      ThemeId.Solaris,
      'Solaris',
      ColorScheme.Light,
      '#073642',
      '#FDF6E3',
      '#40565D',
      '#EEE8D5',
      '#5C6B6C',
      '#942F31',
      '#CA2522',
      '#44590C',
      '#606F00',
      '#5F510C',
      '#856300',
      '#155780',
      '#1E6DA6',
      '#8B2F65',
      '#BF2A72',
      '#155B59',
      '#1E746C',
    )
  }

  public static tres(): Theme {
    return new Theme(
      ThemeId.Tres,
      'TRES',
      ColorScheme.Dark,
      '#000000',
      '#0000AA',
      '#FFFFFF',
      '#000080',
      '#AAAAAA',
      '#FF0000',
      '#FF5555',
      '#00AA00',
      '#55FF55',
      '#BF6000',
      '#FFFF55',
      '#6666FF',
      '#55AAFF',
      '#D600D6',
      '#FF55FF',
      '#00AAAA',
      '#55FFFF',
    )
  }

  public static custom(source: Theme, colors: Partial<Record<ThemeColor, string>> = {}): Theme {
    const background = colors.background ?? source.background
    const foreground = colors.foreground ?? source.foreground

    return new Theme(
      ThemeId.Custom,
      'Personalizado',
      Theme.detectColorScheme(background, foreground),
      colors.bezel ?? source.bezel,
      background,
      foreground,
      colors.neutral ?? source.neutral,
      colors.neutralEmphasis ?? source.neutralEmphasis,
      colors.danger ?? source.danger,
      colors.dangerEmphasis ?? source.dangerEmphasis,
      colors.success ?? source.success,
      colors.successEmphasis ?? source.successEmphasis,
      colors.warning ?? source.warning,
      colors.warningEmphasis ?? source.warningEmphasis,
      colors.primary ?? source.primary,
      colors.primaryEmphasis ?? source.primaryEmphasis,
      colors.accent ?? source.accent,
      colors.accentEmphasis ?? source.accentEmphasis,
      colors.info ?? source.info,
      colors.infoEmphasis ?? source.infoEmphasis,
    )
  }

  private static detectColorScheme(background: string, foreground: string): ColorScheme {
    return colord(background).contrast(BLACK) > colord(foreground).contrast(BLACK)
      ? ColorScheme.Light
      : ColorScheme.Dark
  }

  public toCssProperties(): Record<string, string> {
    return {
      'color-scheme': this.colorScheme,
      '--color-bezel': this.bezel,
      '--color-background': this.background,
      '--color-foreground': this.foreground,
      '--color-neutral': this.neutral,
      '--color-neutral-emphasis': this.neutralEmphasis,
      '--color-danger': this.danger,
      '--color-danger-emphasis': this.dangerEmphasis,
      '--color-success': this.success,
      '--color-success-emphasis': this.successEmphasis,
      '--color-warning': this.warning,
      '--color-warning-emphasis': this.warningEmphasis,
      '--color-primary': this.primary,
      '--color-primary-emphasis': this.primaryEmphasis,
      '--color-accent': this.accent,
      '--color-accent-emphasis': this.accentEmphasis,
      '--color-info': this.info,
      '--color-info-emphasis': this.infoEmphasis,
    }
  }
}
