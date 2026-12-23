import type { Meta, StoryObj } from '@storybook/vue3-vite'
import MarkdownWrapper from '@/components/Markdown/MarkdownWrapper.vue'
import { waitForHighlightedCode } from '@/components/Markdown/stories.fixtures'

interface args {
  content: string
}

export default {
  title: 'Markdown/Unordered Lists',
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

export const one_item: StoryObj<args> = {
  args: {
    content: `- One item`,
  },
}

export const many_items: StoryObj<args> = {
  args: {
    content: `\
- First item
- Second item
- Third item
- Fourth item`,
  },
}

export const with_paragraphs: StoryObj<args> = {
  args: {
    content: `\
- Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed cursus risus id velit lacinia tempus.
  Mauris in nisi ligula. Ut pulvinar diam purus. Nulla dignissim ante non rutrum cursus.

  Morbi id nisi sed elit accumsan auctor. Integer egestas velit non lectus lobortis, quis aliquet arcu elementum.
  Donec convallis lacus ut leo vehicula, in vulputate tortor consectetur.`,
  },
}

export const with_styles: StoryObj<args> = {
  args: {
    content: `\
- Bold **item**
- Italic _item_
- Code \`item\``,
  },
}

export const nested: StoryObj<args> = {
  args: {
    content: `\
- First item
  - First child
  - Second child
- Second item
  - Other child`,
  },
}
