<template>
  <span
    :class="{
      'hash-tag__label': true,
      [variantClass]: true,
    }"
  >
    {{ tag }}
  </span>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    tag: {
      required: true,
      type: String,
    },
  },

  computed: {
    variantClass(): string {
      return `hash-tag__label--${(this.hash(this.tag) % 28).toString()}`
    },
  },

  methods: {
    /**
     * @see https://www.rfc-editor.org/rfc/rfc9923.html#section-5
     */
    hash(value: string): number {
      const FNV_OFFSET_BASIS = 2166136261
      const FNV_PRIME = 16777619
      let result = FNV_OFFSET_BASIS

      for (const character of value) {
        result ^= character.codePointAt(0) ?? 0
        result = Math.imul(result, FNV_PRIME)
      }

      return result >>> 0
    },
  },
})
</script>

<style lang="scss">
@use '@/styles/mixins/crt';

.hash-tag {
  &__label {
    @apply inline-block whitespace-nowrap px-1;

    &--0 {
      @apply bg-neutral text-foreground;
      @include crt.shadow(theme('colors.neutral.DEFAULT'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-foreground text-background;
      }
    }

    &--1 {
      @apply bg-danger text-foreground;
      @include crt.shadow(theme('colors.danger.DEFAULT'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-danger text-background;
      }
    }

    &--2 {
      @apply bg-success text-foreground;
      @include crt.shadow(theme('colors.success.DEFAULT'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-success text-background;
      }
    }

    &--3 {
      @apply bg-warning text-foreground;
      @include crt.shadow(theme('colors.warning.DEFAULT'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-warning text-background;
      }
    }

    &--4 {
      @apply bg-primary text-foreground;
      @include crt.shadow(theme('colors.primary.DEFAULT'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-primary text-background;
      }
    }

    &--5 {
      @apply bg-accent text-foreground;
      @include crt.shadow(theme('colors.accent.DEFAULT'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-accent text-background;
      }
    }

    &--6 {
      @apply bg-info text-foreground;
      @include crt.shadow(theme('colors.info.DEFAULT'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-info text-background;
      }
    }

    &--7 {
      @apply bg-neutral-emphasis text-background;
      @include crt.shadow(theme('colors.neutral.emphasis'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-neutral text-bezel;
      }
    }

    &--8 {
      @apply bg-danger-emphasis text-background;
      @include crt.shadow(theme('colors.danger.emphasis'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-danger-emphasis text-bezel;
      }
    }

    &--9 {
      @apply bg-success-emphasis text-background;
      @include crt.shadow(theme('colors.success.emphasis'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-success-emphasis text-bezel;
      }
    }

    &--10 {
      @apply bg-warning-emphasis text-background;
      @include crt.shadow(theme('colors.warning.emphasis'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-warning-emphasis text-bezel;
      }
    }

    &--11 {
      @apply bg-primary-emphasis text-background;
      @include crt.shadow(theme('colors.primary.emphasis'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-primary-emphasis text-bezel;
      }
    }

    &--12 {
      @apply bg-accent-emphasis text-background;
      @include crt.shadow(theme('colors.accent.emphasis'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-accent-emphasis text-bezel;
      }
    }

    &--13 {
      @apply bg-info-emphasis text-background;
      @include crt.shadow(theme('colors.info.emphasis'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-info-emphasis text-bezel;
      }
    }

    &--14 {
      @apply bg-foreground text-neutral;
      @include crt.shadow(theme('colors.foreground'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-background text-neutral-emphasis;
      }
    }

    &--15 {
      @apply bg-foreground text-danger;
      @include crt.shadow(theme('colors.foreground'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-background text-danger-emphasis;
      }
    }

    &--16 {
      @apply bg-foreground text-success;
      @include crt.shadow(theme('colors.foreground'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-background text-success-emphasis;
      }
    }

    &--17 {
      @apply bg-foreground text-warning;
      @include crt.shadow(theme('colors.foreground'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-background text-warning-emphasis;
      }
    }

    &--18 {
      @apply bg-foreground text-primary;
      @include crt.shadow(theme('colors.foreground'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-background text-primary-emphasis;
      }
    }

    &--19 {
      @apply bg-foreground text-accent;
      @include crt.shadow(theme('colors.foreground'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-background text-accent-emphasis;
      }
    }

    &--20 {
      @apply bg-foreground text-info;
      @include crt.shadow(theme('colors.foreground'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-background text-info-emphasis;
      }
    }

    &--21 {
      @apply bg-background text-neutral-emphasis;
      @include crt.shadow(theme('colors.background'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-bezel text-neutral;
      }
    }

    &--22 {
      @apply bg-background text-danger-emphasis;
      @include crt.shadow(theme('colors.background'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-bezel text-danger-emphasis;
      }
    }

    &--23 {
      @apply bg-background text-success-emphasis;
      @include crt.shadow(theme('colors.background'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-bezel text-success-emphasis;
      }
    }

    &--24 {
      @apply bg-background text-warning-emphasis;
      @include crt.shadow(theme('colors.background'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-bezel text-warning-emphasis;
      }
    }

    &--25 {
      @apply bg-background text-primary-emphasis;
      @include crt.shadow(theme('colors.background'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-bezel text-primary-emphasis;
      }
    }

    &--26 {
      @apply bg-background text-accent-emphasis;
      @include crt.shadow(theme('colors.background'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-bezel text-accent-emphasis;
      }
    }

    &--27 {
      @apply bg-background text-info-emphasis;
      @include crt.shadow(theme('colors.background'));

      [data-theme='arrakis'] &,
      [data-theme='solaris'] & {
        @apply bg-bezel text-info-emphasis;
      }
    }
  }
}
</style>
