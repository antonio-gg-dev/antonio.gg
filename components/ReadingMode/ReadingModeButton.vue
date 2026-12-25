<template>
  <div class="reading-mode-button__track">
    <button
      class="reading-mode-button__button"
      type="button"
      aria-label="Modo lectura"
      @click="$emit('open')"
    >
      <BookIcon
        class="reading-mode-button__icon"
        aria-hidden="true"
      />
      <span class="reading-mode-button__label">Modo lectura</span>
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import BookIcon from '@/components/Icons/BookIcon.vue'

export default defineComponent({
  components: {
    BookIcon,
  },

  emits: {
    open: () => true,
  },
})
</script>

<style lang="scss">
@use '@/styles/mixins/crt';

.reading-mode-button {
  &__track {
    @apply pointer-events-none absolute inset-0;

    @media print {
      @apply hidden;
    }
  }

  &__button {
    @apply pointer-events-auto sticky top-2 z-reading-mode-button ml-auto flex h-8 w-8 items-center justify-center gap-2 bg-primary shadow-background-pixel-4;

    &::before {
      @include crt.shadow(theme('colors.primary.DEFAULT'));
      @apply pointer-events-none absolute inset-0;
      content: '';
    }

    [data-color-scheme='light'] & {
      @apply text-background;
    }

    @screen md {
      @apply top-4;
    }

    @screen lg {
      @apply w-auto px-3;
    }

    @screen xl {
      @apply top-8;
    }

    &:hover,
    &:focus {
      @apply bg-primary-emphasis;

      &::before {
        @include crt.shadow(theme('colors.primary.emphasis'));
      }
    }
  }

  &__icon {
    @apply pointer-events-none h-4 w-4;
  }

  &__label {
    @apply hidden;

    @screen lg {
      @apply inline;
    }
  }
}
</style>
