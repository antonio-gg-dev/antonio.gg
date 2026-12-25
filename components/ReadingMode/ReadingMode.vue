<template>
  <dialog
    ref="dialog"
    class="reading-mode__dialog"
    aria-label="Modo lectura"
    @cancel.prevent="closeDialog"
    @mousedown="onMouseDown"
    @mouseup="onMouseUp"
    @click="onClick"
  >
    <button
      class="reading-mode__close"
      type="button"
      aria-label="Cerrar modo lectura"
      @click="closeDialog"
    >
      <CloseIcon
        class="reading-mode__close-icon"
        aria-hidden="true"
      />
    </button>
    <div
      ref="surface"
      class="reading-mode__surface"
      tabindex="0"
      autofocus
      @click="onSurfaceClick"
    >
      <form
        ref="content"
        class="reading-mode__content"
        @submit.prevent
      ></form>
    </div>
    <CustomScrollbar
      v-if="null !== scrollTarget"
      :variant="scrollbarVariant"
      :orientation="scrollbarOrientation"
      :target-element="scrollTarget"
      target-id=""
    />
    <Teleport
      v-for="(target, index) in contentScrollTargets"
      :key="index"
      :to="target.parentElement"
    >
      <CustomScrollbar
        :variant="contentScrollbarVariant"
        :orientation="contentScrollbarOrientation"
        :target-element="target"
        target-id=""
      />
    </Teleport>
  </dialog>
</template>

<script lang="ts">
import '@fontsource-variable/atkinson-hyperlegible-next/wght.css'
import '@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css'
import '@fontsource-variable/atkinson-hyperlegible-mono/wght.css'
import '@fontsource-variable/atkinson-hyperlegible-mono/wght-italic.css'
import { defineComponent, type PropType } from 'vue'
import CloseIcon from '@/components/Icons/CloseIcon.vue'
import CustomScrollbar, {
  CustomScrollbarOrientation,
  CustomScrollbarVariant,
} from '@/components/Scrollbar/CustomScrollbar.vue'
import { archiveEntry, findArchivedAnchor, readingModeEntryId } from '@/src/Terminal/archiveEntry'

export default defineComponent({
  components: {
    CloseIcon,
    CustomScrollbar,
  },

  props: {
    path: {
      required: true,
      type: String,
    },
    source: {
      required: true,
      type: Object as PropType<HTMLElement>,
    },
  },

  emits: {
    close: () => true,
  },

  data() {
    return {
      contentScrollbarOrientation: CustomScrollbarOrientation.Horizontal,
      contentScrollbarVariant: CustomScrollbarVariant.Content,
      contentScrollTargets: [] as HTMLElement[],
      isBackdropClick: false,
      scrollTarget: null as HTMLElement | null,
      scrollbarOrientation: CustomScrollbarOrientation.Vertical,
      scrollbarVariant: CustomScrollbarVariant.Page,
    }
  },

  mounted() {
    const copy = this.source.cloneNode(true) as HTMLElement

    archiveEntry(copy, { id: readingModeEntryId, path: this.path })
    copy.querySelectorAll('.scrollbar__scrollbar').forEach((scrollbar) => {
      scrollbar.remove()
    })
    this.getContent().append(copy)
    this.getDialog().showModal()
    this.scrollTarget = this.$refs.surface as HTMLElement
    this.contentScrollTargets = Array.from(copy.querySelectorAll<HTMLElement>('.scrollable-content__target'))
  },

  methods: {
    closeDialog(): void {
      this.getDialog().close()
      this.$emit('close')
    },

    getContent(): HTMLElement {
      return this.$refs.content as HTMLElement
    },

    getDialog(): HTMLDialogElement {
      return this.$refs.dialog as HTMLDialogElement
    },

    onMouseDown(event: MouseEvent): void {
      this.isBackdropClick = event.target === this.getDialog()
    },

    onMouseUp(event: MouseEvent): void {
      this.isBackdropClick = this.isBackdropClick && event.target === this.getDialog()
    },

    onClick(): void {
      if (this.isBackdropClick) {
        this.closeDialog()
      }
    },

    onSurfaceClick(event: MouseEvent): void {
      if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || !(event.target instanceof Element)) {
        return
      }

      const anchor = event.target.closest('a')?.dataset.routeHistoryAnchor

      if (anchor === undefined) {
        return
      }

      event.preventDefault()
      event.stopPropagation()
      findArchivedAnchor(this.getContent(), readingModeEntryId, anchor)?.scrollIntoView()
    },
  },
})
</script>

<style lang="scss">
.reading-mode {
  &__dialog {
    --crt-override: none;

    @apply mx-auto my-0 h-dvh max-h-none w-full overflow-hidden bg-background font-reading text-foreground;
    max-width: calc(58ch + theme('spacing.32'));
    font-size: 16px;
    text-shadow: none;

    @media print {
      @apply hidden;
    }

    &::backdrop {
      @apply bg-bezel/75;
    }
  }

  &__surface {
    @apply h-full overflow-y-auto overflow-x-hidden overscroll-contain px-4 outline-none;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  &__content {
    @apply mx-auto py-8 text-base leading-relaxed;
    zoom: calc(16 / 20);
    max-width: 58ch;

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      @apply font-reading;
    }

    code,
    kbd,
    samp,
    pre {
      @apply font-reading-code;
    }
  }

  &__close {
    @apply absolute right-4 top-2 z-reading-mode-close flex h-8 w-8 items-center justify-center bg-primary shadow-background-pixel-4;

    @screen md {
      @apply right-6 top-4;
    }

    @screen xl {
      @apply right-8;
    }

    &:hover,
    &:focus {
      @apply bg-primary-emphasis;
    }
  }

  &__close-icon {
    @apply pointer-events-none h-4 w-4 text-foreground;

    [data-color-scheme='light'] & {
      @apply text-background;
    }
  }
}
</style>
