import BlogCard from '@/components/BlogList/BlogCard.vue'
import { porQueUsarInlineSvgs, reAprendiendoOop } from '@/components/BlogList/stories.fixtures'
import { Viewport } from '@/config/Viewport'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: BlogCard,
} satisfies Meta<typeof BlogCard>

export const re_aprendiendo_oop: StoryObj<typeof BlogCard> = {
  args: {
    compact: false,
    post: reAprendiendoOop,
  },
}

export const por_que_usar_inline_svgs: StoryObj<typeof BlogCard> = {
  args: {
    compact: false,
    post: porQueUsarInlineSvgs,
  },
}

export const compact: StoryObj<typeof BlogCard> = {
  args: {
    compact: true,
    post: reAprendiendoOop,
  },
}

export const re_aprendiendo_oop_xs: StoryObj<typeof BlogCard> = {
  ...re_aprendiendo_oop,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const re_aprendiendo_oop_md: StoryObj<typeof BlogCard> = {
  ...re_aprendiendo_oop,
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const re_aprendiendo_oop_lg: StoryObj<typeof BlogCard> = {
  ...re_aprendiendo_oop,
  globals: {
    viewport: { value: Viewport.lg.name },
  },
}

export const re_aprendiendo_oop_xl: StoryObj<typeof BlogCard> = {
  ...re_aprendiendo_oop,
  globals: {
    viewport: { value: Viewport.xl.name },
  },
}
