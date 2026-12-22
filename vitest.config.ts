/* eslint-disable no-restricted-imports */

import { fileURLToPath } from 'node:url'
import { configDefaults, defineConfig, mergeConfig } from 'vitest/config'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { storybookVis } from 'storybook-addon-vis/vitest-plugin'
import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      exclude: [
        ...configDefaults.exclude,
        '.vitepress/**',
      ],
      root: fileURLToPath(new URL('./', import.meta.url)),
      api: {
        host: '127.0.0.1',
      },
      globals: true,
      maxWorkers: '25%',

      projects: [
        {
          extends: true,
          test: {
            name: 'unit',
            environment: 'node',
            include: ['src/**/*.unit.ts'],
          },
        },

        {
          extends: true,
          test: {
            name: 'integration',
            environment: 'jsdom',
            include: ['src/**/*.int.ts'],
          },
        },

        {
          extends: true,
          plugins: [
            storybookTest({ configDir: fileURLToPath(new URL('./.storybook', import.meta.url)) }),
            storybookVis({ snapshotRootDir: () => '__snapshots__' }),
          ],
          resolve: {
            alias: {
              '@vue/compiler-dom': '@vue/compiler-dom/dist/compiler-dom.esm-browser.js',
            },
          },
          test: {
            name: 'storybook',
            setupFiles: [fileURLToPath(new URL('./.storybook/vitest.setup.ts', import.meta.url))],
            api: {
              host: '127.0.0.1',
              allowWrite: true,
            },
            browser: {
              enabled: true,
              headless: true,
              provider: playwright({
                contextOptions: {
                  locale: 'es-ES',
                  timezoneId: 'UTC',
                  viewport: {
                    width: 1920,
                    height: 10000,
                  },
                },
                launchOptions: {
                  args: [
                    '--font-render-hinting=none',
                    '--disable-lcd-text',
                  ],
                  env: {
                    ...process.env,
                    LANG: 'es_ES.UTF-8',
                    LANGUAGE: 'es_ES',
                    LC_ALL: 'es_ES.UTF-8',
                  },
                },
              }),
              instances: [{ browser: 'chromium' as const }],
            },
          },
        },
      ],

      coverage: {
        provider: 'istanbul',
        include: ['src/**/*.ts'],
        exclude: ['src/**/*.{unit,int}.ts'],
        reporter: [
          'text',
          'html',
        ],
      },
    },
  }),
)
