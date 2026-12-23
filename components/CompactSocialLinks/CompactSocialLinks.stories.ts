import CompactSocialLinks from '@/components/CompactSocialLinks/CompactSocialLinks.vue'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: CompactSocialLinks,
} satisfies Meta<typeof CompactSocialLinks>

export const all_enabled: StoryObj<typeof CompactSocialLinks> = {
  args: {
    linkedInHandle: 'agg-dev',
    xHandle: 'antonio_gg_dev',
    gitHubHandle: 'antonio-gg-dev',
    printablesHandle: 'Katarn',
  },
}

export const only_linked_in: StoryObj<typeof CompactSocialLinks> = {
  args: {
    linkedInHandle: 'agg-dev',
  },
}

export const only_x: StoryObj<typeof CompactSocialLinks> = {
  args: {
    xHandle: 'antonio_gg_dev',
  },
}

export const only_git_hub: StoryObj<typeof CompactSocialLinks> = {
  args: {
    gitHubHandle: 'antonio-gg-dev',
  },
}

export const only_printables: StoryObj<typeof CompactSocialLinks> = {
  args: {
    printablesHandle: 'Katarn',
  },
}
