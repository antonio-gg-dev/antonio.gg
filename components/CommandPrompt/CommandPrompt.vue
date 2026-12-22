<template>
  <form
    class="command-prompt__line"
    @click="focus"
    @submit.prevent="submitCommand"
  >
    <span
      class="command-prompt__label"
      aria-hidden="true"
    >
      <span class="command-prompt__user">guest@antonio.gg</span>:<span class="command-prompt__path">{{
        shellPath
      }}</span
      >$
    </span>
    <span
      class="command-prompt__command"
      aria-hidden="true"
    >
      <span class="command-prompt__draft">{{ draft }}</span>
      <span class="command-prompt__cursor"></span>
    </span>
    <input
      id="route-history-command"
      ref="keyboardBridge"
      class="command-prompt__keyboard-bridge"
      type="text"
      :value="draft"
      aria-label="Terminal command"
      autocomplete="off"
      autocapitalize="off"
      enterkeyhint="go"
      inputmode="text"
      spellcheck="false"
      tabindex="-1"
      @input="handleKeyboardBridgeInput"
      @keydown="handleKeyboardBridgeKeydown"
    />
  </form>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import { formatShellPath, normalizeCommand, type CommandDefinition } from '@/src/Terminal/Command'

export default defineComponent({
  props: {
    commands: {
      required: true,
      type: Array as PropType<CommandDefinition[]>,
    },
    path: {
      required: true,
      type: String,
    },
  },

  emits: {
    execute(command: string): boolean {
      return command.trim() !== ''
    },
    typing(): boolean {
      return true
    },
  },

  data() {
    return {
      active: false,
      commandHistory: [] as string[],
      draft: '',
      historyDraft: '',
      historyIndex: null as number | null,
      windowKeydownListener: null as ((event: KeyboardEvent) => void) | null,
    }
  },

  computed: {
    shellPath(): string {
      return formatShellPath(this.path)
    },
  },

  mounted() {
    this.windowKeydownListener = (event: KeyboardEvent) => {
      this.handleWindowKeydown(event)
    }

    window.addEventListener('keydown', this.windowKeydownListener)
  },

  beforeUnmount() {
    if (this.windowKeydownListener !== null) {
      window.removeEventListener('keydown', this.windowKeydownListener)
    }
  },

  methods: {
    blur(): void {
      this.active = false
      this.getKeyboardBridge()?.blur()
    },

    cancelCommand(): void {
      this.active = false
      this.resetHistoryNavigation()
      this.setDraft('')
      this.getKeyboardBridge()?.blur()
    },

    completeCommand(): void {
      const normalizedDraft = normalizeCommand(this.draft)

      if (normalizedDraft === '') {
        return
      }

      const matchingCommands = this.commands.filter((definition) =>
        normalizeCommand(definition.command).startsWith(normalizedDraft),
      )

      if (matchingCommands.length === 1) {
        this.resetHistoryNavigation()
        this.setDraft(matchingCommands[0].command)
        this.requestScroll()

        return
      }

      const commonPrefix = findCommonPrefix(matchingCommands.map((definition) => normalizeCommand(definition.command)))

      if (commonPrefix.length > normalizedDraft.length) {
        this.resetHistoryNavigation()
        this.setDraft(commonPrefix)
        this.requestScroll()
      }
    },

    focus(): void {
      if (window.matchMedia('(pointer: coarse)').matches) {
        this.focusKeyboardBridge()
      }
    },

    focusKeyboardBridge(): void {
      const keyboardBridge = this.getKeyboardBridge()

      if (keyboardBridge === null) {
        return
      }

      keyboardBridge.focus({ preventScroll: true })
      keyboardBridge.setSelectionRange(keyboardBridge.value.length, keyboardBridge.value.length)
    },

    getKeyboardBridge(): HTMLInputElement | null {
      const keyboardBridge = this.$refs.keyboardBridge

      return keyboardBridge instanceof HTMLInputElement ? keyboardBridge : null
    },

    handleKeyboardBridgeInput(event: Event): void {
      if (!(event.target instanceof HTMLInputElement)) {
        return
      }

      this.active = true
      this.resetHistoryNavigation()
      this.draft = event.target.value
      event.target.setSelectionRange(event.target.value.length, event.target.value.length)
      this.requestScroll()
    },

    handleKeyboardBridgeKeydown(event: KeyboardEvent): void {
      if (event.isComposing || hasCommandShortcut(event)) {
        return
      }

      if (isHistoryKey(event.key)) {
        event.preventDefault()
        this.navigateHistory(event.key)

        return
      }

      if (event.key === 'Enter' && this.active) {
        event.preventDefault()
        this.submitCommand()

        return
      }

      if (event.key === 'Tab' && this.active) {
        event.preventDefault()
        this.completeCommand()

        return
      }

      if (event.key === 'Escape' && this.active) {
        event.preventDefault()
        this.cancelCommand()
      }
    },

    handleWindowKeydown(event: KeyboardEvent): void {
      if (
        event.target === this.getKeyboardBridge() ||
        event.isComposing ||
        hasCommandShortcut(event) ||
        isEditableTarget(event.target)
      ) {
        return
      }

      if (isHistoryKey(event.key)) {
        event.preventDefault()
        this.navigateHistory(event.key)

        return
      }

      if (event.key === 'Enter' && this.active) {
        event.preventDefault()
        this.submitCommand()

        return
      }

      if (event.key === 'Backspace' && this.active) {
        event.preventDefault()
        this.resetHistoryNavigation()
        this.setDraft(removeLastCharacter(this.draft))
        this.requestScroll()

        return
      }

      if (event.key === 'Tab' && this.active) {
        event.preventDefault()
        this.completeCommand()

        return
      }

      if (event.key === 'Escape' && this.active) {
        event.preventDefault()
        this.cancelCommand()

        return
      }

      if (event.key === 'Dead') {
        this.focusKeyboardBridge()

        return
      }

      if (!isPrintableKey(event) || (!this.active && event.key === ' ' && isInteractiveTarget(event.target))) {
        return
      }

      event.preventDefault()
      this.active = true
      this.resetHistoryNavigation()
      this.setDraft(`${this.draft}${event.key}`)
      this.requestScroll()
    },

    navigateHistory(key: HistoryKey): void {
      if (this.commandHistory.length === 0) {
        return
      }

      const previousDraft = this.draft

      if (key === 'ArrowUp') {
        if (this.historyIndex === null) {
          this.historyDraft = this.draft
          this.historyIndex = this.commandHistory.length - 1
        } else if (this.historyIndex > 0) {
          this.historyIndex -= 1
        }
      } else if (this.historyIndex === null) {
        return
      } else if (this.historyIndex < this.commandHistory.length - 1) {
        this.historyIndex += 1
      } else {
        const historyDraft = this.historyDraft

        this.resetHistoryNavigation()
        this.active = true
        this.setDraft(historyDraft)

        if (historyDraft !== previousDraft) {
          this.requestScroll()
        }

        return
      }

      this.active = true
      this.setDraft(this.commandHistory[this.historyIndex])

      if (this.draft !== previousDraft) {
        this.requestScroll()
      }
    },

    requestScroll(): void {
      this.$emit('typing')
    },

    resetHistoryNavigation(): void {
      this.historyDraft = ''
      this.historyIndex = null
    },

    setDraft(draft: string): void {
      this.draft = draft

      const keyboardBridge = this.getKeyboardBridge()

      if (keyboardBridge !== null) {
        keyboardBridge.value = draft
        keyboardBridge.setSelectionRange(draft.length, draft.length)
      }
    },

    submitCommand(): void {
      if (this.draft.trim() === '') {
        return
      }

      const command = this.draft

      this.commandHistory.push(command)
      this.resetHistoryNavigation()
      this.active = false
      this.$emit('execute', command)
      this.setDraft('')
    },
  },
})

type HistoryKey = 'ArrowDown' | 'ArrowUp'

function hasCommandShortcut(event: KeyboardEvent): boolean {
  const altGraph = event.getModifierState('AltGraph')

  return event.metaKey || (event.ctrlKey && !altGraph) || (event.altKey && !altGraph)
}

function findCommonPrefix(values: string[]): string {
  let commonPrefix = values[0] ?? ''

  values.slice(1).forEach((value) => {
    while (!value.startsWith(commonPrefix)) {
      commonPrefix = commonPrefix.slice(0, -1)
    }
  })

  return commonPrefix
}

function isHistoryKey(key: string): key is HistoryKey {
  return key === 'ArrowDown' || key === 'ArrowUp'
}

function isEditableTarget(target: EventTarget | null): boolean {
  return (
    target instanceof Element &&
    target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])') !== null
  )
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  return (
    target instanceof Element &&
    target.closest(
      'a, button, input, textarea, select, option, summary, [contenteditable]:not([contenteditable="false"]), [role="button"], [role="link"]',
    ) !== null
  )
}

function isPrintableKey(event: KeyboardEvent): boolean {
  return event.key.length === 1
}

function removeLastCharacter(value: string): string {
  return Array.from(value).slice(0, -1).join('')
}
</script>

<style lang="scss">
@use '@/styles/mixins/crt';

.command-prompt {
  &__line {
    @apply my-8 break-words;

    @media print {
      @apply hidden;
    }
  }

  &__label {
    @apply shrink-0;
  }

  &__user {
    @apply text-success-emphasis;
  }

  &__path {
    @apply text-primary-emphasis;
  }

  &__command {
    @apply text-foreground;
  }

  &__draft {
    @apply whitespace-pre-wrap;
  }

  &__cursor {
    @include crt.shadow(theme('colors.foreground'));
    @apply inline-block h-4 w-2.5 bg-foreground;
    transform: translateY(0.1em);
    animation: command-prompt-cursor-blink 1s steps(1, end) infinite;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }

    html[data-effect-flicker='true'] & {
      animation:
        command-prompt-cursor-blink 1s steps(1, end) infinite,
        crt-shadow-glow 4s linear infinite;
    }
  }

  &__keyboard-bridge {
    @apply pointer-events-none fixed bottom-0 right-0 h-px w-px opacity-0;
  }
}

@keyframes command-prompt-cursor-blink {
  0%,
  49% {
    opacity: 1;
  }

  50%,
  100% {
    opacity: 0;
  }
}
</style>
