import ThemeColors from '@/components/ThemeColors/ThemeColors.vue'
import { Viewport } from '@/config/Viewport'
import { appearanceService } from '@/src/Appearance/AppearanceService'
import { Theme, ThemeId } from '@/src/Appearance/Theme'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect, fireEvent, waitFor } from 'storybook/test'

const withoutCapture = { snapshot: { enable: false } }

export default {
  component: ThemeColors,

  beforeEach() {
    return () => {
      appearanceService.activateTheme(Theme.mambo())
      document.documentElement
        .getAttributeNames()
        .filter((name) => name.startsWith('data-effect-'))
        .forEach((name) => {
          document.documentElement.removeAttribute(name)
        })
    }
  },
} satisfies Meta<typeof ThemeColors>

export const default_state: StoryObj<typeof ThemeColors> = {}

export const default_xs: StoryObj<typeof ThemeColors> = {
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const default_sm: StoryObj<typeof ThemeColors> = {
  globals: {
    viewport: { value: Viewport.sm.name },
  },
}

export const arrakis: StoryObj<typeof ThemeColors> = {
  globals: {
    theme: ThemeId.Arrakis,
  },

  beforeEach() {
    appearanceService.activateTheme(Theme.arrakis())
  },
}

export const atlantis: StoryObj<typeof ThemeColors> = {
  globals: {
    theme: ThemeId.Atlantis,
  },

  beforeEach() {
    appearanceService.activateTheme(Theme.atlantis())
  },
}

export const chocula: StoryObj<typeof ThemeColors> = {
  globals: {
    theme: ThemeId.Chocula,
  },

  beforeEach() {
    appearanceService.activateTheme(Theme.chocula())
  },
}

export const p1_phosphor: StoryObj<typeof ThemeColors> = {
  globals: {
    theme: ThemeId.P1Phosphor,
  },

  beforeEach() {
    appearanceService.activateTheme(Theme.p1Phosphor())
  },
}

export const solaris: StoryObj<typeof ThemeColors> = {
  globals: {
    theme: ThemeId.Solaris,
  },

  beforeEach() {
    appearanceService.activateTheme(Theme.solaris())
  },
}

export const tres: StoryObj<typeof ThemeColors> = {
  globals: {
    theme: ThemeId.Tres,
  },

  beforeEach() {
    appearanceService.activateTheme(Theme.tres())
  },
}

export const every_contrast_level: StoryObj<typeof ThemeColors> = {
  beforeEach() {
    appearanceService.activateTheme(
      Theme.custom(Theme.mambo(), {
        background: '#2E3436',
        neutral: '#3B4040',
        danger: '#CC0000',
        success: '#8AE234',
        warning: '#C4A000',
        primary: '#FFFFFF',
      }),
    )
  },

  async play({ canvas }) {
    await expect(
      canvas.getByTitle(
        'Contraste insuficiente: cuesta leer el texto con estos colores: - Fondo: 2,14:1 - Neutro: 1,78:1 El mínimo recomendado es 4,5:1 (nivel AA de las pautas de accesibilidad web WCAG).',
      ),
    ).toBeVisible()
    await expect(
      canvas.getByTitle(
        'Contraste bajo: solo se lee bien el texto grande con estos colores: - Neutro: 4,20:1 El mínimo recomendado es 4,5:1 (nivel AA de las pautas de accesibilidad web WCAG).',
      ),
    ).toBeVisible()
    await expect(
      canvas.getAllByTitle('Buen contraste: el texto se lee bien (nivel AA de las pautas de accesibilidad web WCAG).'),
    ).not.toHaveLength(0)
    await expect(
      canvas.getAllByTitle(
        'Contraste muy alto: el texto se lee con facilidad (nivel AAA de las pautas de accesibilidad web WCAG).',
      ),
    ).not.toHaveLength(0)
  },
}

export const contrast_after_changing_the_theme: StoryObj<typeof ThemeColors> = {
  parameters: withoutCapture,

  async play({ canvas }) {
    await expect(
      canvas.getAllByTitle(
        'Contraste muy alto: el texto se lee con facilidad (nivel AAA de las pautas de accesibilidad web WCAG).',
      ),
    ).toHaveLength(5)

    appearanceService.activateTheme(Theme.chocula())

    await waitFor(() =>
      expect(
        canvas.getAllByTitle(
          'Contraste muy alto: el texto se lee con facilidad (nivel AAA de las pautas de accesibilidad web WCAG).',
        ),
      ).toHaveLength(9),
    )
  },
}

export const contrast_after_editing_a_color: StoryObj<typeof ThemeColors> = {
  parameters: withoutCapture,

  async play({ canvas }) {
    await expect(canvas.queryByTitle(/^Contraste insuficiente/)).not.toBeInTheDocument()

    await fireEvent.input(canvas.getByLabelText('Primario'), { target: { value: '#000000' } })

    await expect(
      await canvas.findByTitle(/^Contraste insuficiente: cuesta leer el texto con estos colores: - Fondo/),
    ).toBeVisible()
  },
}
