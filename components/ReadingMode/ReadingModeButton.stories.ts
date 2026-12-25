import ReadingModeButton from '@/components/ReadingMode/ReadingModeButton.vue'
import { Viewport } from '@/config/Viewport'
import { ThemeId } from '@/src/Appearance/Theme'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect, fn, userEvent } from 'storybook/test'

const meta = {
  component: ReadingModeButton,

  args: {
    onOpen: fn(),
  },

  render: (args) => ({
    components: { ReadingModeButton },

    setup() {
      return { args }
    },

    template: `
      <div class="relative h-40">
        <ReadingModeButton v-bind="args" />
      </div>
    `,
  }),
} satisfies Meta<typeof ReadingModeButton>

export default meta

type Story = StoryObj<typeof meta>

export const default_state: Story = {}

export const light_theme: Story = {
  globals: {
    theme: ThemeId.Solaris,
  },
}

export const mobile: Story = {
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const large: Story = {
  globals: {
    viewport: { value: Viewport.lg.name },
  },
}

export const over_text: Story = {
  render: (args) => ({
    components: { ReadingModeButton },

    setup() {
      return { args }
    },

    template: `
      <div class="relative">
        <p class="break-all">{{ 'Texto que queda detrás del botón. '.repeat(40) }}</p>
        <ReadingModeButton v-bind="args" />
      </div>
    `,
  }),
}

export const opens_the_reading_mode: Story = {
  parameters: { snapshot: { enable: false } },

  async play({ args, canvas }) {
    await userEvent.click(canvas.getByRole('button', { name: 'Modo lectura' }))

    await expect(args.onOpen).toHaveBeenCalledOnce()
  },
}
