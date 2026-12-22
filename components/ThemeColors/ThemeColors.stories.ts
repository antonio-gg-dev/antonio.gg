import ThemeColors from '@/components/ThemeColors/ThemeColors.vue'
import { Viewport } from '@/config/Viewport'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: ThemeColors,
} satisfies Meta<typeof ThemeColors>

export const Default: StoryObj<typeof ThemeColors> = {}

export const DefaultXs: StoryObj<typeof ThemeColors> = {
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const DefaultSm: StoryObj<typeof ThemeColors> = {
  globals: {
    viewport: { value: Viewport.sm.name },
  },
}
