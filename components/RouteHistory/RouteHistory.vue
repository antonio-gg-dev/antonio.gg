<template>
  <div
    ref="container"
    class="route-history__container"
    @route-history-command="handleRouteHistoryCommand"
  >
    <template
      v-for="item in terminal.timeline"
      :key="item.key"
    >
      <RouteHistoryEntry
        v-if="'route' === item.type"
        :entry="item.entry"
        :current="item.entry.id === currentEntry.id"
        @read="$emit('read', item.entry.path, $event)"
      />
      <div
        v-else-if="'command' === item.type"
        class="route-history__terminal-line"
      >
        <span class="route-history__prompt-label">
          <span class="route-history__prompt-user">guest@antonio.gg</span>:<span class="route-history__prompt-path">{{
            item.shellPath
          }}</span
          >$
        </span>
        <span class="route-history__terminal-command">{{ item.command }}</span>
      </div>
      <div
        v-else-if="'hint' === item.type"
        class="route-history__terminal-line route-history__terminal-hint"
        role="note"
      >
        Escribe
        <a
          class="route-history__terminal-hint-link"
          href="/help"
          ><code>help</code></a
        >
        para ver los comandos disponibles.
      </div>
      <div
        v-else
        class="route-history__terminal-line route-history__terminal-error"
        role="status"
      >
        {{ item.message }}
      </div>
    </template>
    <CommandPrompt
      v-if="promptVisible"
      ref="commandPrompt"
      :commands="commands"
      :path="currentEntry.path"
      :disabled="reading"
      @execute="executeCommand"
      @typing="handleCommandTyping"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, markRaw, ref, shallowRef } from 'vue'
import { dataSymbol, type Router, type VitePressData } from 'vitepress'
import { commandNotFoundMessage, findCommand, formatShellPath } from '@/src/Terminal/Command'
import { archiveEntry, findAnchor, findArchivedAnchor } from '@/src/Terminal/archiveEntry'
import { appendCommand, appendError, appendRoute, clearTerminal, createTerminal } from '@/src/Terminal/Terminal'
import CommandPrompt from '@/components/CommandPrompt/CommandPrompt.vue'
import { data as commands } from '@/pages/commands.data'
import { isReadablePage, nothingToReadMessage } from '@/src/Terminal/ReadablePage'
import { getNavigationOrigin } from '@/src/Terminal/NavigationOrigin'
import RouteHistoryEntry from '@/components/RouteHistory/RouteHistoryEntry.vue'
import { routeHistoryRouterSymbol } from '@/src/Terminal/RouteHistoryInjection'
import type { RouteHistoryItem } from '@/src/Terminal/RouteHistoryItem'

export default defineComponent({
  components: {
    CommandPrompt,
    RouteHistoryEntry,
  },

  inject: {
    routeHistoryData: {
      from: dataSymbol,
    },
    routeHistoryRouter: {
      from: routeHistoryRouterSymbol,
    },
  },

  props: {
    reading: {
      required: true,
      type: Boolean,
    },
  },

  emits: {
    navigate: () => true,
    read: (path: string, content: HTMLElement) => '' !== path && content instanceof HTMLElement,
  },

  data() {
    const data = this.routeHistoryData as unknown as VitePressData<unknown>
    const router = this.routeHistoryRouter as unknown as Router
    const initialEntry = createEntry(router.route.path, router.route.component, data, 0)

    return {
      commands,
      // The pages contain components and refs that Vue must not make reactive or unwrap.
      terminal: markRaw(createTerminal(initialEntry)),
      promptVisible: false !== data.frontmatter.value.route_history_prompt,
      previousAfterRouteChange: undefined as Router['onAfterRouteChange'],
      documentClickListener: null as ((event: MouseEvent) => void) | null,
      clearedContent: null as HTMLElement | null,
      routeHistoryListener: null as ((event: Event) => void) | null,
    }
  },

  computed: {
    currentEntry(): RouteHistoryItem {
      return this.terminal.entries[this.terminal.entries.length - 1]
    },

    vitePressData(): VitePressData {
      return this.routeHistoryData as VitePressData
    },

    vitePressRouter(): Router {
      return this.routeHistoryRouter as Router
    },
  },

  created() {
    if ('undefined' !== typeof window) {
      this.routeHistoryListener = (event: Event) => {
        this.handleRouteHistoryEvent(event)
      }
      window.addEventListener('route-history', this.routeHistoryListener)
    }
  },

  mounted() {
    const initialEntry = this.currentEntry
    initialEntry.path = `${window.location.pathname}${window.location.search}`
    initialEntry.hash = window.location.hash
    initialEntry.data.hash.value = window.location.hash

    this.previousAfterRouteChange = this.vitePressRouter.onAfterRouteChange
    this.vitePressRouter.onAfterRouteChange = async (to: string) => {
      await this.previousAfterRouteChange?.(to)
      await this.appendCurrentRoute(to)
    }

    this.documentClickListener = (event: MouseEvent) => {
      this.handleDocumentClick(event)
    }
    window.addEventListener('click', this.documentClickListener)

    this.$watch(
      () => this.vitePressData.hash.value,
      (hash) => {
        this.updateCurrentHash(hash)
      },
    )

    this.$watch(
      () => this.vitePressRouter.route.data,
      async () => {
        await this.updateCurrentDataSnapshot()
      },
    )
  },

  beforeUnmount() {
    this.vitePressRouter.onAfterRouteChange = this.previousAfterRouteChange

    if (null !== this.documentClickListener) {
      window.removeEventListener('click', this.documentClickListener)
    }
    if (null !== this.routeHistoryListener) {
      window.removeEventListener('route-history', this.routeHistoryListener)
    }
  },

  methods: {
    async appendCurrentRoute(to: string): Promise<void> {
      this.$emit('navigate')

      const previousEntry = this.currentEntry
      const previousElement = findEntryElement(this.getContainer(), previousEntry.id)

      if (null !== previousElement) {
        archiveEntry(previousElement, previousEntry)
      }

      const entry = createEntry(to, this.vitePressRouter.route.component, this.vitePressData, previousEntry.id + 1)
      this.terminal = markRaw(appendRoute(this.terminal, entry))

      await this.$nextTick()
      scrollToEntry(this.getContainer(), entry)
    },

    executeCommand(rawCommand: string): void {
      const definition = findCommand(this.commands, rawCommand)

      this.terminal = markRaw(appendCommand(this.terminal, rawCommand, formatShellPath(this.currentEntry.path)))

      if (definition === undefined) {
        this.terminal = markRaw(appendError(this.terminal, commandNotFoundMessage))
        this.returnToCommandPrompt()

        return
      }

      if ('clear' === definition.type) {
        this.clearHistory(false)

        return
      }

      if ('read' === definition.type) {
        this.readCurrentEntry()

        return
      }

      this.blurCommandPrompt()
      this.vitePressRouter.go(definition.url).catch((error: unknown) => {
        console.error(error)
      })
    },

    readCurrentEntry(): void {
      const content = this.findCurrentContent()

      if (null === content || !isReadablePage(this.currentEntry)) {
        this.terminal = markRaw(appendError(this.terminal, nothingToReadMessage))
        this.returnToCommandPrompt()

        return
      }

      this.blurCommandPrompt()
      this.$emit('read', this.currentEntry.path, content)
      void this.$nextTick(() => {
        this.scrollToCommandPrompt()
      })
    },

    findCurrentContent(): HTMLElement | null {
      const entryElement = findEntryElement(this.getContainer(), this.currentEntry.id)

      return entryElement?.querySelector<HTMLElement>('.route-history__content') ?? this.clearedContent
    },

    clearHistory(preserveCurrentRoute: boolean): void {
      this.clearedContent = this.findCurrentContent()
      this.terminal = markRaw(clearTerminal(this.terminal, preserveCurrentRoute))
      this.returnToCommandPrompt()
    },

    returnToCommandPrompt(): void {
      void this.$nextTick(() => {
        this.focusCommandPrompt()
        this.scrollToCommandPrompt()
      })
    },

    blurCommandPrompt(): void {
      const commandPrompt = this.$refs.commandPrompt as { blur?: () => void } | undefined
      commandPrompt?.blur?.()
    },

    focusCommandPrompt(): void {
      const commandPrompt = this.$refs.commandPrompt as { focus?: () => void } | undefined
      commandPrompt?.focus?.()
    },

    handleDocumentClick(event: MouseEvent): void {
      if (
        0 !== event.button ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.metaKey ||
        !(event.target instanceof Element)
      ) {
        return
      }

      const link = event.target.closest<HTMLAnchorElement>('a')

      if (null === link) {
        return
      }

      const archivedEntryId = link.dataset.routeHistoryEntry
      const archivedAnchor = link.dataset.routeHistoryAnchor

      if (
        archivedEntryId !== undefined &&
        '' !== archivedEntryId &&
        archivedAnchor !== undefined &&
        '' !== archivedAnchor
      ) {
        event.preventDefault()
        scrollToArchivedAnchor(this.getContainer(), Number(archivedEntryId), archivedAnchor)

        return
      }

      if (link.hasAttribute('download') || link.hasAttribute('target')) {
        return
      }

      const href = link.getAttribute('href')

      if (null === href || '' === href) {
        return
      }

      const targetUrl = new URL(href, link.baseURI)
      const navigationOrigin = getNavigationOrigin(event)

      if (null === navigationOrigin) {
        return
      }

      const originUrl = new URL(navigationOrigin)

      if (
        targetUrl.origin !== originUrl.origin ||
        targetUrl.pathname !== originUrl.pathname ||
        targetUrl.search !== originUrl.search ||
        '' !== targetUrl.hash
      ) {
        return
      }

      event.preventDefault()
      this.vitePressRouter.go(`${targetUrl.pathname}${targetUrl.search}`).catch((error: unknown) => {
        console.error(error)
      })
    },

    handleRouteHistoryCommand(event: Event): void {
      if (event instanceof CustomEvent && 'string' === typeof event.detail) {
        this.executeCommand(event.detail)
      }
    },

    handleCommandTyping(): void {
      void this.$nextTick(() => {
        this.scrollToCommandPrompt()
      })
    },

    handleRouteHistoryEvent(event: Event): void {
      if (!(event instanceof CustomEvent) || 'object' !== typeof event.detail || null === event.detail) {
        return
      }

      const detail = event.detail as { action?: string; preserveCurrentRoute?: boolean; visible?: boolean }

      if ('clear' === detail.action) {
        this.clearHistory(true === detail.preserveCurrentRoute)
      } else if ('set-prompt-visible' === detail.action && 'boolean' === typeof detail.visible) {
        this.promptVisible = detail.visible
      } else if ('scroll-to-bottom' === detail.action) {
        void this.$nextTick(() => {
          this.scrollToBottom()
        })
      }
    },

    updateCurrentHash(hash: string): void {
      this.currentEntry.hash = hash
      this.currentEntry.data.hash.value = hash
    },

    async updateCurrentDataSnapshot(): Promise<void> {
      await this.$nextTick()

      if (new URL(this.currentEntry.path, 'http://antonio.gg').pathname === this.vitePressRouter.route.path) {
        updateDataSnapshot(this.currentEntry.data, this.vitePressData)
      }
    },

    getContainer(): HTMLElement | null {
      const container = this.$refs.container

      return container instanceof HTMLElement ? container : null
    },

    scrollToCommandPrompt(): void {
      const commandPrompt = this.$refs.commandPrompt as { $el?: unknown } | undefined

      if (commandPrompt?.$el instanceof HTMLElement) {
        scrollToElement(commandPrompt.$el)
      }
    },

    scrollToBottom(): void {
      const scrollContainer = document.querySelector<HTMLElement>('.layout__surface')

      if (null === scrollContainer) {
        window.scrollTo(0, document.documentElement.scrollHeight)

        return
      }

      scrollContainer.scrollTop = scrollContainer.scrollHeight
    },
  },
})

function createEntry(
  to: string,
  component: RouteHistoryItem['component'],
  data: VitePressData<unknown>,
  id: number,
): RouteHistoryItem {
  const url = new URL(to, 'http://antonio.gg')

  return {
    id,
    path: `${url.pathname}${url.search}`,
    hash: url.hash,
    component,
    data: createDataSnapshot(data, url.hash),
  }
}

function createDataSnapshot(data: VitePressData<unknown>, hash: string): VitePressData<unknown> {
  return {
    site: shallowRef(data.site.value),
    theme: shallowRef(data.theme.value),
    page: shallowRef(data.page.value),
    frontmatter: shallowRef(data.frontmatter.value),
    params: shallowRef(data.params.value),
    title: ref(data.title.value),
    description: ref(data.description.value),
    lang: ref(data.lang.value),
    dir: ref(data.dir.value),
    localeIndex: ref(data.localeIndex.value),
    isDark: data.isDark,
    hash: ref(hash),
  }
}

function updateDataSnapshot(snapshot: VitePressData<unknown>, data: VitePressData<unknown>): void {
  snapshot.site.value = data.site.value
  snapshot.theme.value = data.theme.value
  snapshot.page.value = data.page.value
  snapshot.frontmatter.value = data.frontmatter.value
  snapshot.params.value = data.params.value
  snapshot.title.value = data.title.value
  snapshot.description.value = data.description.value
  snapshot.lang.value = data.lang.value
  snapshot.dir.value = data.dir.value
  snapshot.localeIndex.value = data.localeIndex.value
}

function scrollToEntry(container: HTMLElement | null, entry: RouteHistoryItem): void {
  const entryElement = findEntryElement(container, entry.id)

  if (null !== entryElement) {
    scrollToElement(findAnchor(entryElement, entry.hash) ?? entryElement)
  }
}

function scrollToArchivedAnchor(container: HTMLElement | null, entryId: number, anchor: string): void {
  const entryElement = findEntryElement(container, entryId)
  const target = null === entryElement ? undefined : findArchivedAnchor(entryElement, entryId, anchor)

  if (target !== undefined) {
    scrollToElement(target)
  }
}

function scrollToElement(element: HTMLElement): void {
  const scrollContainer = document.querySelector<HTMLElement>('.layout__surface')

  if (null === scrollContainer) {
    const top = window.scrollY + element.getBoundingClientRect().top
    window.scrollTo(0, top)

    return
  }

  const top =
    scrollContainer.scrollTop + element.getBoundingClientRect().top - scrollContainer.getBoundingClientRect().top

  scrollContainer.scrollTo(0, top)
}

function findEntryElement(container: HTMLElement | null, entryId: number): HTMLElement | null {
  return container?.querySelector<HTMLElement>(`[data-route-history-id="${entryId.toString()}"]`) ?? null
}
</script>

<style lang="scss">
.route-history {
  &__terminal-line {
    @apply my-8 break-words;

    @media print {
      @apply hidden;
    }
  }

  &__terminal-command {
    @apply whitespace-pre-wrap;
  }

  &__terminal-hint {
    @apply text-info;
  }

  &__terminal-hint-link {
    @apply text-foreground;

    &:focus,
    &:hover {
      @apply text-primary-emphasis;
    }
  }

  &__terminal-error {
    @apply text-danger-emphasis;
  }

  &__prompt-label {
    @apply shrink-0;
  }

  &__prompt-user {
    @apply text-success-emphasis;
  }

  &__prompt-path {
    @apply text-primary-emphasis;
  }

  &__entry {
    @apply relative;

    @media print {
      &:not(&--current) {
        @apply hidden;
      }
    }
  }
}
</style>
