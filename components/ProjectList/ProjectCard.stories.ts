import ProjectCard from '@/components/ProjectList/ProjectCard.vue'
import { bashunit, carDoorTrashBin, huezzle } from '@/components/ProjectList/stories.fixtures'
import { Viewport } from '@/config/Viewport'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: ProjectCard,
} satisfies Meta<typeof ProjectCard>

export const Bashunit: StoryObj<typeof ProjectCard> = {
  args: {
    project: bashunit,
  },
}

export const Huezzle: StoryObj<typeof ProjectCard> = {
  args: {
    project: huezzle,
  },
}

export const Compact: StoryObj<typeof ProjectCard> = {
  args: {
    compact: true,
    project: carDoorTrashBin,
  },
}

export const BashunitXs: StoryObj<typeof ProjectCard> = {
  ...Bashunit,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const BashunitMd: StoryObj<typeof ProjectCard> = {
  ...Bashunit,
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const BashunitLg: StoryObj<typeof ProjectCard> = {
  ...Bashunit,
  globals: {
    viewport: { value: Viewport.lg.name },
  },
}

export const BashunitXl: StoryObj<typeof ProjectCard> = {
  ...Bashunit,
  globals: {
    viewport: { value: Viewport.xl.name },
  },
}
