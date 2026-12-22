import BlogCard from '@/components/BlogList/BlogCard.vue'
import { porQueUsarInlineSvgs, reAprendiendoOop } from '@/components/BlogList/stories.fixtures'
import { Viewport } from '@/config/Viewport'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: BlogCard,
} satisfies Meta<typeof BlogCard>

export const ReAprendiendoOop: StoryObj<typeof BlogCard> = {
  args: {
    post: reAprendiendoOop,
  },
}

export const PorQueUsarInlineSvgs: StoryObj<typeof BlogCard> = {
  args: {
    post: porQueUsarInlineSvgs,
  },
}

export const Compact: StoryObj<typeof BlogCard> = {
  args: {
    compact: true,
    post: reAprendiendoOop,
  },
}

export const ReAprendiendoOopXs: StoryObj<typeof BlogCard> = {
  ...ReAprendiendoOop,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const ReAprendiendoOopMd: StoryObj<typeof BlogCard> = {
  ...ReAprendiendoOop,
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const ReAprendiendoOopLg: StoryObj<typeof BlogCard> = {
  ...ReAprendiendoOop,
  globals: {
    viewport: { value: Viewport.lg.name },
  },
}

export const ReAprendiendoOopXl: StoryObj<typeof BlogCard> = {
  ...ReAprendiendoOop,
  globals: {
    viewport: { value: Viewport.xl.name },
  },
}
