import ProjectList from '@/components/ProjectList/ProjectList.vue'
import { bashunit, huezzle } from '@/components/ProjectList/stories.fixtures'
import { Viewport } from '@/config/Viewport'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: ProjectList,
  beforeEach() {
    const originalRandom = Math.random.bind(Math)

    // High values always select the default hint. This cannot be a spy: Storybook logs every spy call with a random id, so
    // it would call itself endlessly.
    Math.random = () => 0.5 + originalRandom() / 2

    return () => {
      Math.random = originalRandom
    }
  },
} satisfies Meta<typeof ProjectList>

export const default_state: StoryObj<typeof ProjectList> = {
  args: {
    compact: false,
    projects: [
      bashunit,
      huezzle,
    ],
  },
}

export const default_xs: StoryObj<typeof ProjectList> = {
  ...default_state,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}
