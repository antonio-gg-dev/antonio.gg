<template>
  <div
    class="route-history__entry"
    :class="{ 'route-history__entry--current': current }"
    :data-route-history-id="entry.id"
  >
    <ReadingModeButton
      v-if="isReadable"
      @open="onReadingModeOpen"
    />
    <div
      v-if="entry.component"
      ref="content"
      class="route-history__content"
    >
      <component :is="entry.component" />
    </div>
    <div
      v-else
      class="route-history__terminal-line route-history__terminal-error"
      role="status"
    >
      {{ commandNotFoundMessage }}
    </div>
  </div>
</template>

<script lang="ts">
import { dataSymbol } from 'vitepress'
import { defineComponent, type PropType } from 'vue'
import ReadingModeButton from '@/components/ReadingMode/ReadingModeButton.vue'
import { commandNotFoundMessage } from '@/src/Terminal/Command'
import { isReadablePage } from '@/src/Terminal/ReadablePage'
import type { RouteHistoryItem } from '@/src/Terminal/RouteHistoryItem'

export default defineComponent({
  components: {
    ReadingModeButton,
  },

  provide() {
    return {
      [dataSymbol]: this.entry.data,
    }
  },

  props: {
    entry: {
      required: true,
      type: Object as PropType<RouteHistoryItem>,
    },
    current: {
      required: true,
      type: Boolean as PropType<boolean>,
    },
  },

  emits: {
    read: (content: HTMLElement) => content instanceof HTMLElement,
  },

  data() {
    return {
      commandNotFoundMessage,
    }
  },

  computed: {
    isReadable(): boolean {
      return isReadablePage(this.entry)
    },
  },

  methods: {
    onReadingModeOpen(): void {
      this.$emit('read', this.$refs.content as HTMLElement)
    },
  },
})
</script>
