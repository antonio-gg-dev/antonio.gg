import SocialLinks from '@/components/SocialLinks/SocialLinks.vue'
import { roundLogo, squareLogo } from '@/components/SocialLinks/stories.fixtures'
import LinkIcon from '@/components/Icons/LinkIcon.vue'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { markRaw } from 'vue'

export default {
  component: SocialLinks,
} satisfies Meta<typeof SocialLinks>

export const all_enabled: StoryObj<typeof SocialLinks> = {
  args: {
    customLink: 'https://bashunit.typeddevs.com/',
    customImage: squareLogo,
    customLabel: 'bashunit',
    linkedInHandle: 'agg-dev',
    xHandle: 'antonio_gg_dev',
    gitHubHandle: 'antonio-gg-dev',
    printablesHandle: 'Katarn',
    printablesModelId: 421668,
  },
}

export const only_linked_in: StoryObj<typeof SocialLinks> = {
  args: {
    linkedInHandle: 'agg-dev',
  },
}

export const only_x: StoryObj<typeof SocialLinks> = {
  args: {
    xHandle: 'antonio_gg_dev',
  },
}

export const only_git_hub_user: StoryObj<typeof SocialLinks> = {
  args: {
    gitHubHandle: 'antonio-gg-dev',
  },
}

export const only_git_hub_repository: StoryObj<typeof SocialLinks> = {
  args: {
    gitHubHandle: 'antonio-gg-dev/Huezzle',
  },
}

export const only_printables_user: StoryObj<typeof SocialLinks> = {
  args: {
    printablesHandle: 'Katarn',
  },
}

export const only_printables_model: StoryObj<typeof SocialLinks> = {
  args: {
    printablesModelId: 421668,
  },
}

export const only_custom_bashunit: StoryObj<typeof SocialLinks> = {
  args: {
    customLink: 'https://bashunit.typeddevs.com/',
    customImage: squareLogo,
    customLabel: 'bashunit',
  },
}

export const only_custom_huezzle: StoryObj<typeof SocialLinks> = {
  args: {
    customLink: 'https://huezzle.antonio.gg/',
    customImage: roundLogo,
    customLabel: 'Huezzle',
  },
}

export const only_custom_icon: StoryObj<typeof SocialLinks> = {
  args: {
    customLink: 'https://antonio-gg-dev.github.io/chess-board-generator/',
    customIcon: markRaw(LinkIcon),
    customLabel: 'Probar',
  },
}
