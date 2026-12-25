<template>
  <Teleport
    v-if="null !== active"
    :disabled="null === dialog"
    :to="dialog"
  >
    <div
      ref="box"
      :class="{
        'title-tooltip__box': true,
        'title-tooltip__box--below': isBelow,
      }"
      role="tooltip"
      :style="boxPosition"
    >
      <svg
        class="title-tooltip__arrow-outline"
        viewBox="0 1 16 8"
        shape-rendering="crispEdges"
        aria-hidden="true"
        :style="arrowPosition"
      >
        <path d="M0 1h16v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1z" />
      </svg>
      <div class="title-tooltip__frame">
        <span class="title-tooltip__text">{{ active.text }}</span>
        <svg
          ref="arrow"
          class="title-tooltip__arrow"
          viewBox="0 0 16 9"
          shape-rendering="crispEdges"
          aria-hidden="true"
          :style="arrowPosition"
        >
          <path
            class="title-tooltip__arrow-border"
            d="M3 0h10v1h-1v1h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1v-1h-1z"
          />
          <path
            class="title-tooltip__arrow-fill"
            d="M4 0h8v1h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1z"
          />
        </svg>
      </div>
    </div>
  </Teleport>
</template>

<script lang="ts">
import { arrow, computePosition, flip, offset, shift } from '@floating-ui/dom'
import { defineComponent } from 'vue'
import { titleTooltip, type ActiveTitle } from '@/src/Tooltip/TitleTooltip'

const SCREEN_MARGIN = 8

export default defineComponent({
  data() {
    return {
      arrowPosition: { left: '0px' },
      boxPosition: {
        left: '0px',
        top: '0px',
      },
      isBelow: false,
    }
  },

  computed: {
    active(): ActiveTitle | null {
      return titleTooltip.active
    },

    dialog(): HTMLElement | null {
      return this.active?.element.closest('dialog') ?? null
    },
  },

  watch: {
    active: {
      flush: 'post',
      async handler(): Promise<void> {
        await this.updatePosition()
      },
    },
  },

  mounted() {
    titleTooltip.start()
  },

  beforeUnmount() {
    titleTooltip.stop()
  },

  methods: {
    async updatePosition(): Promise<void> {
      if (null === this.active) {
        return
      }

      const box = this.$refs.box as HTMLElement
      const arrowElement = this.$refs.arrow as SVGElement
      const position = await computePosition(this.active.element, box, {
        placement: 'top',
        strategy: 'fixed',
        middleware: [
          offset(arrowElement.getBoundingClientRect().height),
          flip({ padding: SCREEN_MARGIN }),
          shift({ padding: SCREEN_MARGIN }),
          arrow({
            element: arrowElement,
            padding: SCREEN_MARGIN,
          }),
        ],
      })

      this.isBelow = 'bottom' === position.placement
      this.boxPosition = {
        left: `${Math.round(position.x).toString()}px`,
        top: `${Math.round(position.y).toString()}px`,
      }
      this.arrowPosition = {
        left: `${Math.round(position.middlewareData.arrow?.x ?? 0).toString()}px`,
      }
    },
  },
})
</script>

<style lang="scss">
@use '@/styles/mixins/crt';

.title-tooltip {
  $p: &;

  &__box {
    @apply pointer-events-none fixed z-tooltip w-max shadow-background-pixel-4;
    max-width: min(theme('maxWidth.xs'), calc(100vw - theme('spacing.4')));

    @media print {
      @apply hidden;
    }
  }

  &__frame {
    @include crt.icon;
    @apply relative border-pixel border-primary-emphasis bg-neutral px-3 py-1 text-primary-emphasis;
  }

  &__text {
    @apply block whitespace-pre-line break-words text-left text-sm font-normal text-foreground;
  }

  &__arrow {
    @apply absolute top-full;
    margin-left: calc(-1 * theme('spacing.pixel'));
    width: calc(16 * theme('spacing.pixel'));
    height: calc(9 * theme('spacing.pixel'));

    #{$p}__box--below & {
      @apply bottom-full top-auto rotate-180;
    }
  }

  &__arrow-outline {
    @apply absolute top-full fill-background;
    width: calc(16 * theme('spacing.pixel'));
    height: calc(8 * theme('spacing.pixel'));

    #{$p}__box--below & {
      @apply bottom-full top-auto rotate-180;
    }
  }

  &__arrow-border {
    @apply fill-primary-emphasis;
  }

  &__arrow-fill {
    @apply fill-neutral;
  }
}
</style>
