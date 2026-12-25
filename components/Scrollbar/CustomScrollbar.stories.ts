import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect, fireEvent, waitFor } from 'storybook/test'
import { defineComponent, nextTick } from 'vue'
import CustomScrollbar, {
  CustomScrollbarOrientation,
  CustomScrollbarVariant,
} from '@/components/Scrollbar/CustomScrollbar.vue'
import { Viewport } from '@/config/Viewport'

interface CustomScrollbarStoryArgs {
  contentHeight: string
  contentWidth: string
  initialScrollLeft: number
  initialScrollTop: number
  orientation: CustomScrollbarOrientation
  targetId: string
  variant: CustomScrollbarVariant
}

const meta = {
  title: 'CustomScrollbar',
  component: CustomScrollbar,
  render(args) {
    return defineComponent({
      components: {
        CustomScrollbar,
      },

      data() {
        return {
          contentHeight: args.contentHeight,
          contentWidth: args.contentWidth,
          containerBackground: args.variant === CustomScrollbarVariant.Content ? 'bg-neutral' : 'bg-background',
          initialScrollLeft: args.initialScrollLeft,
          initialScrollTop: args.initialScrollTop,
          orientation: args.orientation,
          targetId: args.targetId,
          variant: args.variant,
        }
      },

      mounted() {
        void nextTick(() => {
          const surface = document.getElementById(args.targetId)

          if (null !== surface) {
            surface.scrollLeft = args.initialScrollLeft
            surface.scrollTop = args.initialScrollTop
          }
        })
      },

      template: `
        <div
          :class="{
            relative: true,
            'm-8': true,
            'overflow-hidden': true,
            [containerBackground]: true,
          }"
        >
          <div
            ref="surface"
            :id="targetId"
            class="h-96 w-full overflow-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div
              class="relative p-8"
              :style="{ height: contentHeight, width: contentWidth }"
            >
              <span class="absolute left-8 top-8">Top left</span>
              <span class="absolute right-8 top-8">Top right</span>
              <span class="absolute bottom-8 left-8">Bottom left</span>
              <span class="absolute bottom-8 right-8">Bottom right</span>
            </div>
          </div>

          <CustomScrollbar
            :orientation="orientation"
            :target-element="null"
            :target-id="targetId"
            :variant="variant"
          />
        </div>
      `,
    })
  },
} satisfies Meta<CustomScrollbarStoryArgs>

export default meta

type Story = StoryObj<CustomScrollbarStoryArgs>

export const page_vertical: Story = {
  args: {
    contentHeight: '96rem',
    contentWidth: '100%',
    initialScrollLeft: 0,
    initialScrollTop: 0,
    orientation: CustomScrollbarOrientation.Vertical,
    targetId: 'scrollbar-story-page-vertical',
    variant: CustomScrollbarVariant.Page,
  },
}

export const page_horizontal: Story = {
  args: {
    contentHeight: '100%',
    contentWidth: '200%',
    initialScrollLeft: 0,
    initialScrollTop: 0,
    orientation: CustomScrollbarOrientation.Horizontal,
    targetId: 'scrollbar-story-page-horizontal',
    variant: CustomScrollbarVariant.Page,
  },
}

export const content_horizontal: Story = {
  args: {
    contentHeight: '100%',
    contentWidth: '200%',
    initialScrollLeft: 0,
    initialScrollTop: 0,
    orientation: CustomScrollbarOrientation.Horizontal,
    targetId: 'scrollbar-story-content-horizontal',
    variant: CustomScrollbarVariant.Content,
  },
}

export const content_vertical: Story = {
  args: {
    contentHeight: '96rem',
    contentWidth: '100%',
    initialScrollLeft: 0,
    initialScrollTop: 0,
    orientation: CustomScrollbarOrientation.Vertical,
    targetId: 'scrollbar-story-content-vertical',
    variant: CustomScrollbarVariant.Content,
  },
}

export const page_vertical_xs: Story = {
  ...page_vertical,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const page_vertical_md: Story = {
  ...page_vertical,
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const page_horizontal_xs: Story = {
  ...page_horizontal,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const page_horizontal_md: Story = {
  ...page_horizontal,
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const content_horizontal_xs: Story = {
  ...content_horizontal,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const content_horizontal_md: Story = {
  ...content_horizontal,
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const content_vertical_xs: Story = {
  ...content_vertical,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const content_vertical_md: Story = {
  ...content_vertical,
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const follows_the_pointer_in_zoomed_content: Story = {
  ...content_horizontal,

  parameters: {
    snapshot: { enable: false },
  },

  decorators: [() => ({ template: '<div style="zoom: 0.5"><story /></div>' })],

  async play({ canvas }) {
    const scrollbar = canvas.getByRole('scrollbar')
    await waitFor(() => expect(scrollbar).toHaveAttribute('tabindex', '0'))
    const { left, top, width } = scrollbar.getBoundingClientRect()
    const maximum = Number(scrollbar.getAttribute('aria-valuemax'))
    const pointer = { button: 0, clientY: top, pointerId: 1 }

    await fireEvent.pointerDown(scrollbar, { ...pointer, clientX: left + width / 2 })
    await waitFor(() => expect(Number(scrollbar.getAttribute('aria-valuenow'))).toBeCloseTo(maximum / 2, -1))

    await fireEvent.pointerMove(scrollbar, { ...pointer, clientX: left + width * 0.75 })
    await waitFor(() => expect(Number(scrollbar.getAttribute('aria-valuenow'))).toBeCloseTo(maximum, -1))
  },
}
