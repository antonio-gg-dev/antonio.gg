import type { Meta, StoryObj } from '@storybook/vue3-vite'
import MarkdownWrapper from '@/components/Markdown/MarkdownWrapper.vue'
import { waitForHighlightedCode } from '@/components/Markdown/stories.fixtures'
import { Viewport } from '@/config/Viewport'

enum headings {
  h1 = '#',
  h2 = '##',
  h3 = '###',
  h4 = '####',
  h5 = '#####',
  h6 = '######',
}

interface args {
  tag: headings
  content: string
}

export default {
  title: 'Markdown/Headings',
  argTypes: {
    tag: {
      control: 'select',
      options: Object.values({ ...headings }),
    },
    content: {
      control: 'text',
    },
  },
  args: {
    tag: headings.h1,
  },
  play: waitForHighlightedCode,
  render(args) {
    return {
      components: { MarkdownWrapper },
      computed: {
        template() {
          return `${args.tag} ${args.content}`
        },
      },
      template: `
        <MarkdownWrapper
          :template="template"
        />
      `,
    }
  },
} satisfies Meta<args>

export const heading_level_1: StoryObj<args> = {
  args: {
    tag: headings.h1,
    content: 'Heading',
  },
}

export const heading_level_2: StoryObj<args> = {
  args: {
    tag: headings.h2,
    content: 'Heading',
  },
}

export const heading_level_3: StoryObj<args> = {
  args: {
    tag: headings.h3,
    content: 'Heading',
  },
}

export const heading_level_4: StoryObj<args> = {
  args: {
    tag: headings.h4,
    content: 'Heading',
  },
}

export const heading_level_5: StoryObj<args> = {
  args: {
    tag: headings.h5,
    content: 'Heading',
  },
}

export const heading_level_6: StoryObj<args> = {
  args: {
    tag: headings.h6,
    content: 'Heading',
  },
}

export const heading_with_styles: StoryObj<args> = {
  args: {
    content: 'Heading **Bold** _italic_ `code`',
  },
}

export const heading_level_1_xs: StoryObj<args> = {
  args: {
    content: 'Heading',
  },
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}
