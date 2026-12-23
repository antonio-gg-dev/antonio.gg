<template>
  <div class="theme-colors__groups">
    <fieldset
      v-for="group in colorGroups"
      :key="group.name"
      class="theme-colors__group"
    >
      <legend class="theme-colors__legend">{{ group.name }}</legend>

      <div class="theme-colors__fields">
        <div
          v-for="color in group.colors"
          :key="color.id"
          class="theme-colors__field"
        >
          <label class="theme-colors__label">
            <input
              class="theme-colors__input"
              type="color"
              :value="color.value"
              :aria-label="color.ariaLabel"
              @input="activateColor(color.id, $event)"
            />
            <span>{{ color.label }}</span>
          </label>

          <span
            v-if="null !== color.contrast"
            :class="{
              'theme-colors__contrast': true,
              [`theme-colors__contrast--${color.contrast.level}`]: true,
            }"
            role="img"
            :title="contrastTitle(color.contrast)"
          >
            <component
              :is="contrastLevels[color.contrast.level].icon"
              aria-hidden="true"
              class="theme-colors__contrast-icon"
            />
          </span>
        </div>
      </div>
    </fieldset>
  </div>
</template>

<script lang="ts">
import { defineComponent, type Component } from 'vue'
import BadgeCheckIcon from '@/components/Icons/BadgeCheckIcon.vue'
import CheckCircleIcon from '@/components/Icons/CheckCircleIcon.vue'
import ExclamationTriangleIcon from '@/components/Icons/ExclamationTriangleIcon.vue'
import OctagonTimesIcon from '@/components/Icons/OctagonTimesIcon.vue'
import { ThemeColor, type Theme } from '@/src/Appearance/Theme'
import { appearanceService } from '@/src/Appearance/AppearanceService'
import { type ColorContrast, ContrastLevel, themeColorContrast } from '@/src/Appearance/ThemeContrast'

const contrastLevels: Record<ContrastLevel, { label: string; icon: Component }> = {
  [ContrastLevel.Fail]: {
    label: 'No pasa',
    icon: OctagonTimesIcon,
  },

  [ContrastLevel.LargeText]: {
    label: 'Solo texto grande',
    icon: ExclamationTriangleIcon,
  },

  [ContrastLevel.AA]: {
    label: 'AA',
    icon: CheckCircleIcon,
  },

  [ContrastLevel.AAA]: {
    label: 'AAA',
    icon: BadgeCheckIcon,
  },
}

const colorGroups: Array<{
  name: string
  colors: Array<{
    id: ThemeColor
    label: string
    ariaLabel?: string
  }>
}> = [
  {
    name: 'Colores base',
    colors: [
      { id: ThemeColor.Bezel, label: 'Marco' },
      { id: ThemeColor.Background, label: 'Fondo' },
      { id: ThemeColor.Neutral, label: 'Neutro' },
      {
        id: ThemeColor.NeutralEmphasis,
        label: 'Neutro énf.',
        ariaLabel: 'Neutro con énfasis',
      },
      { id: ThemeColor.Foreground, label: 'Texto' },
    ],
  },
  {
    name: 'Colores semánticos',
    colors: [
      { id: ThemeColor.Danger, label: 'Peligro' },
      {
        id: ThemeColor.DangerEmphasis,
        label: 'Peligro énf.',
        ariaLabel: 'Peligro con énfasis',
      },
      { id: ThemeColor.Success, label: 'Éxito' },
      {
        id: ThemeColor.SuccessEmphasis,
        label: 'Éxito énf.',
        ariaLabel: 'Éxito con énfasis',
      },
      { id: ThemeColor.Warning, label: 'Advertencia' },
      {
        id: ThemeColor.WarningEmphasis,
        label: 'Advertencia énf.',
        ariaLabel: 'Advertencia con énfasis',
      },
      { id: ThemeColor.Primary, label: 'Primario' },
      {
        id: ThemeColor.PrimaryEmphasis,
        label: 'Primario énf.',
        ariaLabel: 'Primario con énfasis',
      },
      { id: ThemeColor.Accent, label: 'Acento' },
      {
        id: ThemeColor.AccentEmphasis,
        label: 'Acento énf.',
        ariaLabel: 'Acento con énfasis',
      },
      { id: ThemeColor.Info, label: 'Información' },
      {
        id: ThemeColor.InfoEmphasis,
        label: 'Información énf.',
        ariaLabel: 'Información con énfasis',
      },
    ],
  },
]

const colorLabels: Record<string, string> = Object.fromEntries(
  colorGroups
    .flatMap((group) => group.colors)
    .map((color) => [
      color.id,
      color.label,
    ]),
)

export default defineComponent({
  computed: {
    contrastLevels() {
      return contrastLevels
    },

    theme(): Theme {
      return appearanceService.appearance.theme
    },

    colorGroups() {
      return colorGroups.map((group) => ({
        ...group,
        colors: group.colors.map((color) => ({
          ...color,
          value: this.theme[color.id],
          contrast: themeColorContrast(this.theme, color.id),
        })),
      }))
    },
  },

  methods: {
    contrastTitle(contrast: ColorContrast): string {
      const ratioFormat = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2 })

      return [
        contrastLevels[contrast.level].label,
        ...contrast.insufficientPairs.map((pair) => `${colorLabels[pair.color]}: ${ratioFormat.format(pair.ratio)}:1`),
      ].join('\n')
    },

    activateColor(color: ThemeColor, event: Event): void {
      if (!(event.target instanceof HTMLInputElement)) {
        return
      }

      appearanceService.activateThemeColor(color, event.target.value)
    },
  },
})
</script>

<style lang="scss">
@use '@/styles/mixins/crt';

.theme-colors {
  &__groups {
    @apply my-8 flex flex-col gap-8;
  }

  &__group {
    @apply flex flex-col gap-2;
  }

  &__legend {
    @apply mb-2;
  }

  &__fields {
    @apply grid grid-cols-1 gap-2;

    @screen sm {
      @apply grid-cols-2;
    }
  }

  &__field {
    @apply flex items-center gap-4;
  }

  &__label {
    @apply flex cursor-pointer items-center gap-4;
  }

  &__contrast {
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

  &__contrast-icon {
    @apply h-5 w-5;
  }

  &__input {
    @include crt.shadow(theme('colors.neutral.emphasis'));
    @apply h-5 w-5 shrink-0 cursor-pointer border-0.5 border-neutral-emphasis bg-neutral p-0;

    &::-webkit-color-swatch-wrapper {
      @apply p-0;
    }

    &::-webkit-color-swatch,
    &::-moz-color-swatch {
      @apply border-0;
    }

    &:hover,
    &:focus-visible {
      @include crt.shadow(theme('colors.primary.emphasis'));
      @apply border-primary-emphasis outline-none;
    }
  }
}
</style>
