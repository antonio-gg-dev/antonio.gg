<template>
  <span
    :class="{
      'contrast-badge__badge': true,
      [`contrast-badge__badge--${level}`]: true,
    }"
    role="img"
    :title="title"
  >
    <component
      :is="contrastLevel.icon"
      aria-hidden="true"
      class="contrast-badge__icon"
    />
  </span>
</template>

<script lang="ts">
import { defineComponent, type Component, type PropType } from 'vue'
import BadgeCheckIcon from '@/components/Icons/BadgeCheckIcon.vue'
import CheckCircleIcon from '@/components/Icons/CheckCircleIcon.vue'
import ExclamationTriangleIcon from '@/components/Icons/ExclamationTriangleIcon.vue'
import OctagonTimesIcon from '@/components/Icons/OctagonTimesIcon.vue'
import { ContrastLevel } from '@/src/Appearance/ThemeContrast'

const contrastLevels: Record<ContrastLevel, { label: string; icon: Component }> = {
  [ContrastLevel.Fail]: {
    label: 'Contraste insuficiente: cuesta leer el texto.',
    icon: OctagonTimesIcon,
  },

  [ContrastLevel.LargeText]: {
    label: 'Contraste bajo: solo se lee bien el texto grande.',
    icon: ExclamationTriangleIcon,
  },

  [ContrastLevel.AA]: {
    label: 'Buen contraste: el texto se lee bien (nivel AA de las pautas de accesibilidad web WCAG).',
    icon: CheckCircleIcon,
  },

  [ContrastLevel.AAA]: {
    label: 'Contraste muy alto: el texto se lee con facilidad (nivel AAA de las pautas de accesibilidad web WCAG).',
    icon: BadgeCheckIcon,
  },
}

export default defineComponent({
  props: {
    level: {
      required: true,
      type: String as PropType<ContrastLevel>,
    },

    details: {
      required: true,
      type: Array as PropType<string[]>,
    },
  },

  computed: {
    contrastLevel(): { label: string; icon: Component } {
      return contrastLevels[this.level]
    },

    title(): string {
      return [
        this.contrastLevel.label,
        ...this.details,
      ].join('\n')
    },
  },
})
</script>

<style lang="scss">
.contrast-badge {
  &__badge {
    @apply shrink-0;

    &--fail {
      @apply text-danger-emphasis;
    }

    &--large-text {
      @apply text-warning-emphasis;
    }

    &--aa {
      @apply text-info-emphasis;
    }

    &--aaa {
      @apply text-success-emphasis;
    }
  }

  &__icon {
    @apply h-5 w-5;
  }
}
</style>
