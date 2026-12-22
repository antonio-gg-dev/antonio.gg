import type { StorybookConfig } from '@storybook/vue3-vite'
import { defineStorybookVis } from 'storybook-addon-vis/node'

export default {
  stories: [
    '../components/**/*.stories.ts',
  ],
  addons: [
    '@storybook/addon-vitest',
    defineStorybookVis({ visProjects: [{ snapshotRootDir: () => '__snapshots__' }] }),
  ],
  framework: '@storybook/vue3-vite',
} satisfies StorybookConfig
