import ThemeColors from '@/components/ThemeColors/ThemeColors.vue'
import { Viewport } from '@/config/Viewport'
import { appearanceService } from '@/src/Appearance/AppearanceService'
import { Theme, ThemeId } from '@/src/Appearance/Theme'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect, fireEvent } from 'storybook/test'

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

export const every_contrast_level: StoryObj<typeof ThemeColors> = {
  async play({ canvas }) {
    await expect(canvas.getByTitle('No pasa Fondo: 2,13:1 Neutro: 1,77:1')).toBeVisible()
    await expect(canvas.getByTitle('Solo texto grande Neutro: 4,20:1')).toBeVisible()
    await expect(canvas.getAllByTitle('AA')).toHaveLength(2)
    await expect(canvas.getAllByTitle('AAA')).toHaveLength(3)
  },
}

export const contrast_after_changing_the_theme: StoryObj<typeof ThemeColors> = {
  parameters: withoutCapture,

  async play({ canvas }) {
    await expect(canvas.getByTitle('Solo texto grande Neutro: 3,80:1')).toBeVisible()

    appearanceService.activateTheme(Theme.chocula())

    await expect(await canvas.findByTitle('Solo texto grande Fondo: 3,02:1 Neutro: 3,35:1')).toBeVisible()
    await expect(canvas.queryByTitle('Solo texto grande Neutro: 3,80:1')).not.toBeInTheDocument()
  },
}

export const contrast_after_editing_a_color: StoryObj<typeof ThemeColors> = {
  parameters: withoutCapture,

  async play({ canvas }) {
    await expect(canvas.getByTitle('No pasa Fondo: 2,13:1 Neutro: 1,77:1')).toBeVisible()

    await fireEvent.input(canvas.getByLabelText('Primario'), { target: { value: '#ffffff' } })

    await expect(await canvas.findAllByTitle('AAA')).toHaveLength(4)
    await expect(canvas.queryByTitle('No pasa Fondo: 2,13:1 Neutro: 1,77:1')).not.toBeInTheDocument()
  },
}
