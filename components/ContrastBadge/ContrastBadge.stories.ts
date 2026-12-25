import ContrastBadge from '@/components/ContrastBadge/ContrastBadge.vue'
import { ContrastLevel } from '@/src/Appearance/ThemeContrast'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: ContrastBadge,
} satisfies Meta<typeof ContrastBadge>

export const every_level: StoryObj<typeof ContrastBadge> = {
  render: () => ({
    components: { ContrastBadge },

    setup() {
      return { levels: Object.values(ContrastLevel) }
    },

    template: `
      <div class="flex gap-4 p-4">
        <ContrastBadge v-for="level in levels" :key="level" :level="level" :details="[]" />
      </div>
    `,
  }),
}
