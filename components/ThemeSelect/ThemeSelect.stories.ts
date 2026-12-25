import ThemeSelect from '@/components/ThemeSelect/ThemeSelect.vue'
import { appearanceService } from '@/src/Appearance/AppearanceService'
import { Theme, ThemeColor } from '@/src/Appearance/Theme'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, within } from 'storybook/test'

export default {
  component: ThemeSelect,
} satisfies Meta<typeof ThemeSelect>

export const default_state: StoryObj<typeof ThemeSelect> = {}

export const open_list: StoryObj<typeof ThemeSelect> = {
  async play({ canvas }) {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Tema' }))

    await expect(canvas.getAllByRole('option')).toHaveLength(7)
  },
}

export const options_with_a_custom_theme: StoryObj<typeof ThemeSelect> = {
  parameters: {
    snapshot: { enable: false },
  },

  beforeEach() {
    appearanceService.activateThemeColor(ThemeColor.Primary, '#000000')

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
    await userEvent.click(canvas.getByRole('combobox', { name: 'Tema' }))

    const names = canvas
      .getAllByRole('option')
      .map((option) => `${within(option).getByRole('img').title} ${option.textContent.trim()}`)

    await expect(names).toEqual([
      'Contraste muy alto: el texto se lee con facilidad (nivel AAA de las pautas de accesibilidad web WCAG). Arrakis',
      'Contraste muy alto: el texto se lee con facilidad (nivel AAA de las pautas de accesibilidad web WCAG). Atlantis',
      'Buen contraste: el texto se lee bien (nivel AA de las pautas de accesibilidad web WCAG). Chocula',
      'Buen contraste: el texto se lee bien (nivel AA de las pautas de accesibilidad web WCAG). Mambo',
      'Buen contraste: el texto se lee bien (nivel AA de las pautas de accesibilidad web WCAG). P1 Phosphor',
      'Contraste insuficiente: cuesta leer el texto.\nEl mínimo recomendado es 4,5:1 (nivel AA de las pautas de accesibilidad web WCAG). Personalizado',
      'Buen contraste: el texto se lee bien (nivel AA de las pautas de accesibilidad web WCAG). Solaris',
      'Contraste bajo: solo se lee bien el texto grande.\nEl mínimo recomendado es 4,5:1 (nivel AA de las pautas de accesibilidad web WCAG). TRES',
    ])
  },
}
