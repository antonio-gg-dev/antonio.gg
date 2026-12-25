<template>
  <div class="select-field__container">
    <label
      :id="`${id}-label`"
      class="select-field__label"
      :for="id"
    >
      {{ label }}
    </label>

    <button
      :id="id"
      ref="trigger"
      class="select-field__trigger"
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      :aria-controls="listboxId"
      :aria-expanded="isOpen"
      :aria-labelledby="`${id}-label`"
      :aria-activedescendant="isOpen ? optionId(activeIndex) : undefined"
      @click="onTriggerClick"
      @blur="close"
      @keydown="onKeydown"
    >
      <slot
        name="icon"
        :value="modelValue"
      />
      <span class="select-field__value">{{ options[selectedIndex]?.label }}</span>
      <ChevronDownIcon
        aria-hidden="true"
        class="select-field__chevron"
      />
    </button>

    <div
      v-if="isOpen"
      :id="listboxId"
      class="select-field__listbox"
      role="listbox"
      :aria-labelledby="`${id}-label`"
      @mousedown.prevent
    >
      <div
        v-for="(option, index) in options"
        :id="optionId(index)"
        :key="option.value"
        ref="optionElements"
        :class="{
          'select-field__option': true,
          'select-field__option--active': index === activeIndex,
        }"
        role="option"
        :aria-selected="index === selectedIndex"
        @mousemove="activeIndex = index"
        @click="choose(index)"
      >
        <slot
          name="icon"
          :value="option.value"
        />
        <span>{{ option.label }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import ChevronDownIcon from '@/components/Icons/ChevronDownIcon.vue'

const SEARCH_TIMEOUT_MS = 500

export interface SelectFieldOption {
  value: string
  label: string
}

export default defineComponent({
  components: {
    ChevronDownIcon,
  },

  props: {
    id: {
      required: true,
      type: String,
    },

    label: {
      required: true,
      type: String,
    },

    options: {
      required: true,
      type: Array as PropType<SelectFieldOption[]>,
    },

    modelValue: {
      required: true,
      type: String,
    },
  },

  emits: {
    'update:modelValue': (value: string) => 'string' === typeof value,
  },

  data() {
    return {
      isOpen: false,
      activeIndex: 0,
      search: '',
      searchTimeout: undefined as ReturnType<typeof setTimeout> | undefined,
    }
  },

  computed: {
    listboxId(): string {
      return `${this.id}-listbox`
    },

    selectedIndex(): number {
      return this.options.findIndex((option) => option.value === this.modelValue)
    },
  },

  beforeUnmount() {
    clearTimeout(this.searchTimeout)
  },

  methods: {
    optionId(index: number): string {
      return `${this.id}-option-${index.toString()}`
    },

    onTriggerClick(): void {
      if (this.isOpen) {
        this.close()

        return
      }

      const trigger = this.$refs.trigger as HTMLButtonElement

      trigger.focus()
      this.open()
    },

    open(): void {
      this.isOpen = true
      this.activate(this.selectedIndex)
    },

    close(): void {
      this.isOpen = false
    },

    choose(index: number): void {
      this.close()

      if (index !== this.selectedIndex) {
        this.$emit('update:modelValue', this.options[index].value)
      }
    },

    activate(index: number): void {
      this.activeIndex = index
      void this.$nextTick(() => {
        const optionElements = this.$refs.optionElements as HTMLElement[] | undefined

        optionElements?.[index]?.scrollIntoView({ block: 'nearest' })
      })
    },

    onKeydown(event: KeyboardEvent): void {
      if (event.altKey || event.ctrlKey || event.metaKey) {
        return
      }

      const isSearching = '' !== this.search

      switch (event.key) {
        case 'ArrowDown':
          this.moveTo(event, this.currentIndex() + 1)
          break

        case 'ArrowUp':
          this.moveTo(event, this.currentIndex() - 1)
          break

        case 'Home':
          this.moveTo(event, 0)
          break

        case 'End':
          this.moveTo(event, this.options.length - 1)
          break

        case 'Escape':
          this.close()
          break

        case 'Tab':
          if (this.isOpen) {
            this.choose(this.activeIndex)
          }
          break

        case 'Enter':
          this.toggleWithKeyboard(event)
          break

        case ' ':
          if (isSearching) {
            this.searchOption(event)
          } else {
            this.toggleWithKeyboard(event)
          }
          break

        default:
          if (1 === event.key.length) {
            this.searchOption(event)
          }
      }
    },

    currentIndex(): number {
      return this.isOpen ? this.activeIndex : this.selectedIndex
    },

    moveTo(event: KeyboardEvent, index: number): void {
      event.preventDefault()
      const boundedIndex = Math.max(0, Math.min(index, this.options.length - 1))

      if (this.isOpen) {
        this.activate(boundedIndex)
      } else {
        this.choose(boundedIndex)
      }
    },

    toggleWithKeyboard(event: KeyboardEvent): void {
      event.preventDefault()

      if (this.isOpen) {
        this.choose(this.activeIndex)
      } else {
        this.open()
      }
    },

    searchOption(event: KeyboardEvent): void {
      event.preventDefault()
      clearTimeout(this.searchTimeout)
      this.search += event.key.toLocaleLowerCase()
      this.searchTimeout = setTimeout(() => {
        this.search = ''
      }, SEARCH_TIMEOUT_MS)

      if (!this.isOpen) {
        this.open()
      }

      const index = this.findSearchedIndex()

      if (index !== undefined) {
        this.activate(index)
      }
    },

    findSearchedIndex(): number | undefined {
      const firstLetter = this.search.charAt(0)
      const isRepeatedLetter = this.search === firstLetter.repeat(this.search.length)
      const text = isRepeatedLetter ? firstLetter : this.search
      const startIndex = isRepeatedLetter ? this.activeIndex + 1 : this.activeIndex
      const matchingIndexes = [...this.options.keys()].filter((index) =>
        this.options[index].label.toLocaleLowerCase().startsWith(text),
      )

      return matchingIndexes.find((index) => index >= startIndex) ?? matchingIndexes.at(0)
    },
  },
})
</script>

<style lang="scss">
@use '@/styles/mixins/crt';

.select-field {
  $p: &;

  &__container {
    @apply relative flex flex-col gap-2;
  }

  &__label {
    @apply self-start;
  }

  &__trigger {
    @include crt.shadow(theme('colors.neutral.emphasis'));
    @apply flex w-full cursor-pointer items-center gap-4 border-0.5 border-neutral-emphasis bg-neutral px-4 py-2 text-left text-foreground;

    &:hover,
    &:focus-visible,
    &[aria-expanded='true'] {
      @include crt.shadow(theme('colors.primary.emphasis'));
      @apply border-primary-emphasis outline-none;
    }
  }

  &__value {
    @include crt.text;
    @apply grow;
  }

  &__chevron {
    @apply h-5 w-5 shrink-0;

    #{$p}__trigger[aria-expanded='true'] & {
      @apply rotate-180;
    }
  }

  &__listbox {
    @apply absolute inset-x-0 top-full z-select-listbox mt-2 border-pixel border-primary-emphasis bg-neutral shadow-background-pixel-4;

    &::before {
      @include crt.shadow(theme('colors.primary.emphasis'));
      @apply pointer-events-none absolute;
      inset: calc(-1 * theme('spacing.pixel'));
      content: '';
    }
  }

  &__option {
    @apply flex cursor-pointer items-center gap-4 border-l-1 border-neutral px-3 py-2 text-foreground;

    &[aria-selected='true'] {
      @apply text-primary-emphasis;
    }

    &--active {
      @apply border-primary-emphasis bg-background;
    }
  }
}
</style>
