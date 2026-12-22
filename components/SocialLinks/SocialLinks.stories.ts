import SocialLinks from '@/components/SocialLinks/SocialLinks.vue'
import { roundLogo, squareLogo } from '@/components/SocialLinks/stories.fixtures'
import LinkIcon from '@/components/Icons/LinkIcon.vue'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { markRaw } from 'vue'

export default {
  component: SocialLinks,
} satisfies Meta<typeof SocialLinks>

export const AllEnabled: StoryObj<typeof SocialLinks> = {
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

export const OnlyLinkedIn: StoryObj<typeof SocialLinks> = {
  args: {
    linkedInHandle: 'agg-dev',
  },
}

export const OnlyX: StoryObj<typeof SocialLinks> = {
  args: {
    xHandle: 'antonio_gg_dev',
  },
}

export const OnlyGitHubUser: StoryObj<typeof SocialLinks> = {
  args: {
    gitHubHandle: 'antonio-gg-dev',
  },
}

export const OnlyGitHubRepository: StoryObj<typeof SocialLinks> = {
  args: {
    gitHubHandle: 'antonio-gg-dev/Huezzle',
  },
}

export const OnlyPrintablesUser: StoryObj<typeof SocialLinks> = {
  args: {
    printablesHandle: 'Katarn',
  },
}

export const OnlyPrintablesModel: StoryObj<typeof SocialLinks> = {
  args: {
    printablesModelId: 421668,
  },
}

export const OnlyCustomBashunit: StoryObj<typeof SocialLinks> = {
  args: {
    customLink: 'https://bashunit.typeddevs.com/',
    customImage: squareLogo,
    customLabel: 'bashunit',
  },
}

export const OnlyCustomHuezzle: StoryObj<typeof SocialLinks> = {
  args: {
    customLink: 'https://huezzle.antonio.gg/',
    customImage: roundLogo,
    customLabel: 'Huezzle',
  },
}

export const OnlyCustomIcon: StoryObj<typeof SocialLinks> = {
  args: {
    customLink: 'https://antonio-gg-dev.github.io/chess-board-generator/',
    customIcon: markRaw(LinkIcon),
    customLabel: 'Probar',
  },
}
