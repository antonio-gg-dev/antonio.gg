import ProjectCard from '@/components/ProjectList/ProjectCard.vue'
import {
  bashunit as bashunitProject,
  carDoorTrashBin,
  huezzle as huezzleProject,
} from '@/components/ProjectList/stories.fixtures'
import { Viewport } from '@/config/Viewport'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: ProjectCard,
} satisfies Meta<typeof ProjectCard>

export const bashunit: StoryObj<typeof ProjectCard> = {
  args: {
    compact: false,
    project: bashunitProject,
  },
}

export const huezzle: StoryObj<typeof ProjectCard> = {
  args: {
    compact: false,
    project: huezzleProject,
  },
}

export const compact: StoryObj<typeof ProjectCard> = {
  args: {
    compact: true,
    project: carDoorTrashBin,
  },
}

export const bashunit_xs: StoryObj<typeof ProjectCard> = {
  ...bashunit,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const bashunit_md: StoryObj<typeof ProjectCard> = {
  ...bashunit,
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const bashunit_lg: StoryObj<typeof ProjectCard> = {
  ...bashunit,
  globals: {
    viewport: { value: Viewport.lg.name },
  },
}

export const bashunit_xl: StoryObj<typeof ProjectCard> = {
  ...bashunit,
  globals: {
    viewport: { value: Viewport.xl.name },
  },
}
