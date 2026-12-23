import type { Meta, StoryObj } from '@storybook/vue3-vite'
import MarkdownWrapper from '@/components/Markdown/MarkdownWrapper.vue'
import { waitForHighlightedCode } from '@/components/Markdown/stories.fixtures'

interface args {
  content: string
}

export default {
  title: 'Markdown/Links',
  argTypes: {
    content: {
      control: 'text',
    },
  },
  play: waitForHighlightedCode,
  render(args) {
    return {
      components: { MarkdownWrapper },
      computed: {
        template() {
          return args.content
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

export const default_state: StoryObj<args> = {
  args: {
    content: `[Link text](/)`,
  },
}

export const with_styles: StoryObj<args> = {
  args: {
    content: `[Link **bold** _italic_ and \`code\`](/)`,
  },
}
