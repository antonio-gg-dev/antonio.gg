import ThemeColors from '@/components/ThemeColors/ThemeColors.vue'
import { Viewport } from '@/config/Viewport'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: ThemeColors,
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
