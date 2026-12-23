import BlogList from '@/components/BlogList/BlogList.vue'
import { porQueUsarInlineSvgs, reAprendiendoOop } from '@/components/BlogList/stories.fixtures'
import { Viewport } from '@/config/Viewport'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: BlogList,
  beforeEach() {
    const originalRandom = Math.random.bind(Math)

    // High values always select the default hint. This cannot be a spy: Storybook logs every spy call with a random id, so
    // it would call itself endlessly.
    Math.random = () => 0.5 + originalRandom() / 2

    return () => {
      Math.random = originalRandom
    }
  },
} satisfies Meta<typeof BlogList>

export const default_state: StoryObj<typeof BlogList> = {
  args: {
    compact: false,
    posts: [
      reAprendiendoOop,
      porQueUsarInlineSvgs,
    ],
  },
}

export const default_xs: StoryObj<typeof BlogList> = {
  ...default_state,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}
