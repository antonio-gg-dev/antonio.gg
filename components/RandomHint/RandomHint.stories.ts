import RandomHint from '@/components/RandomHint/RandomHint.vue'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: RandomHint,
} satisfies Meta<typeof RandomHint>

export const default_state: StoryObj<typeof RandomHint> = {
  render() {
    return {
      components: { RandomHint },

      template: `
        <RandomHint :hints="{}">
          Este es el hint por defecto.
        </RandomHint>
      `,
    }
  },
}

export const random_variant: StoryObj<typeof RandomHint> = {
  render() {
    return {
      components: { RandomHint },

      template: `
        <RandomHint :hints="{ secret: 100 }">
          Este es el hint por defecto.
          <template #secret>
            Este hint contiene el comando <code>secret --option</code>.
          </template>
        </RandomHint>
      `,
    }
  },
}

export const without_selected_content: StoryObj<typeof RandomHint> = {
  args: {
    hints: {},
  },
}
