import ThemeSelect from '@/components/ThemeSelect/ThemeSelect.vue'
import { appearanceService } from '@/src/Appearance/AppearanceService'
import { Theme, ThemeColor } from '@/src/Appearance/Theme'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect } from 'storybook/test'

export default {
  component: ThemeSelect,
} satisfies Meta<typeof ThemeSelect>

export const default_state: StoryObj<typeof ThemeSelect> = {}

export const options_with_a_custom_theme: StoryObj<typeof ThemeSelect> = {
  parameters: {
    snapshot: { enable: false },
  },

  beforeEach() {
    appearanceService.activateThemeColor(ThemeColor.Primary, '#FFFFFF')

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

  async play({ canvas }) {
    const names = canvas.getAllByRole('option').map((option) => option.textContent)

    await expect(names).toEqual([
      'Arrakis',
      'Atlantis',
      'Chocula',
      'Mambo',
      'P1 Phosphor',
      'Personalizado',
      'Solaris',
    ])
  },
}
