import { type Preview } from '@storybook/vue3-vite'
import { visAnnotations } from 'storybook-addon-vis'
import '@/styles/index.scss'
import '@/styles/stories.scss'
import { isPresetThemeId, Theme, ThemeId } from '@/src/Appearance/Theme'
import { Viewport } from '@/config/Viewport'

const MAX_VIEWPORT_FRAMES = 120

const availableThemes = Theme.all()
const viewports = [
  Viewport.xs,
  Viewport.sm,
  Viewport.md,
  Viewport.lg,
  Viewport.xl,
  Viewport.xxl,
]

export default {
  globalTypes: {
    theme: {
      description: 'Theme for the preview',
      toolbar: {
        icon: 'paintbrush',
        items: Object.values(availableThemes).map((theme) => ({
          value: theme.id,
          title: theme.name,
        })),
      },
    },
  },

  initialGlobals: {
    theme: ThemeId.Mambo,
    viewport: { value: Viewport.xxl.name },
  },

  decorators: [
    (story, context) => {
      const themeId: unknown = context.globals.theme
      const theme = isPresetThemeId(themeId) ? availableThemes[themeId] : availableThemes[ThemeId.Mambo]

      document.documentElement.dataset.theme = theme.id
      document.documentElement.dataset.colorScheme = theme.colorScheme
      Object.entries(theme.toCssProperties()).forEach(
        ([
          property,
          value,
        ]) => {
          document.documentElement.style.setProperty(property, value)
        },
      )
      document.body.style.backgroundColor = 'var(--color-background)'

      return story()
    },
  ],

  beforeEach: [
    (context) => {
      visAnnotations.beforeEach(context)
    },

    async ({ globals }) => {
      // The viewport global is applied to the preview iframe after the play function may already have started, so a play
      // that queries layout-dependent elements can fail. This waits, bounded, until the iframe width matches the story
      // viewport.
      const selected = globals.viewport as { value?: string } | undefined
      const width = viewports.find((viewport) => viewport.name === selected?.value)?.width

      for (let frame = 0; frame < MAX_VIEWPORT_FRAMES && width !== undefined && window.innerWidth !== width; frame++) {
        await new Promise((resolve) => requestAnimationFrame(resolve))
      }
    },
  ],

  afterEach: [
    async () => {
      await document.fonts.ready
    },

    async () => {
      // Full-page captures include lazy-loaded images outside the viewport, which would otherwise still be loading.
      await Promise.all(
        Array.from(document.images, (image) => {
          image.loading = 'eager'

          return image.decode()
        }),
      )
    },
  ],

  parameters: {
    layout: 'fullscreen',

    snapshot: {
      enable: true,
      animations: 'disabled',
      fullPage: true,
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    viewport: {
      options: Object.fromEntries(
        viewports.map((viewport) => [
          viewport.name,
          {
            name: viewport.name,
            styles: { width: viewport.pixelWidth, height: '100%' },
          },
        ]),
      ),
    },
  },
} satisfies Preview
