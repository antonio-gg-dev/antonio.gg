import TitleTooltip from '@/components/Tooltip/TitleTooltip.vue'
import { Viewport } from '@/config/Viewport'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent } from 'storybook/test'

const longTitle =
  'Contraste muy alto: el texto se lee con facilidad (nivel AAA de las pautas de accesibilidad web WCAG).'

const meta = {
  component: TitleTooltip,

  async play({ canvas }) {
    const element = canvas.getByText('Texto')

    await expect(element).toHaveStyle({ cursor: 'help' })
    await userEvent.hover(element)

    await expect(await canvas.findByRole('tooltip')).toBeVisible()
    await expect(element).toHaveStyle({ cursor: 'help' })
  },
} satisfies Meta<typeof TitleTooltip>

export default meta

type Story = StoryObj<typeof meta>

export const short_text: Story = {
  render: () => ({
    components: { TitleTooltip },

    template: `
      <div class="flex h-40 items-center justify-center">
        <span title="~1200 palabras">Texto</span>
        <TitleTooltip />
      </div>
    `,
  }),
}

export const several_lines: Story = {
  render: () => ({
    components: { TitleTooltip },

    setup() {
      return { title: `${longTitle}\nFondo: 2,14:1\nNeutro: 1,78:1` }
    },

    template: `
      <div class="flex h-80 items-end justify-center pb-4">
        <span :title="title">Texto</span>
        <TitleTooltip />
      </div>
    `,
  }),
}

export const below_the_element: Story = {
  render: () => ({
    components: { TitleTooltip },

    template: `
      <div class="flex h-40 items-start justify-center">
        <span title="~1200 palabras">Texto</span>
        <TitleTooltip />
      </div>
    `,
  }),
}

export const next_to_the_edge: Story = {
  globals: {
    viewport: { value: Viewport.xs.name },
  },

  render: () => ({
    components: { TitleTooltip },

    setup() {
      return { title: longTitle }
    },

    template: `
      <div class="flex h-80 items-end justify-end p-4">
        <span :title="title">Texto</span>
        <TitleTooltip />
      </div>
    `,
  }),
}
