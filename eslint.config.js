import { fileURLToPath, URL } from 'node:url'
import js from '@eslint/js'
import { includeIgnoreFile } from 'eslint/config'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import storybook from 'eslint-plugin-storybook'
import vue from 'eslint-plugin-vue'
import globals from 'globals'
import typescriptEslint from 'typescript-eslint'
import vueParser from 'vue-eslint-parser'

const browserGlobals = {
  ...globals.browser,
  ...globals.es2021,
}

export default typescriptEslint.config(
  includeIgnoreFile(fileURLToPath(new URL('.gitignore', import.meta.url))),
  js.configs.recommended,
  {
    extends: [typescriptEslint.configs.strictTypeChecked],
    files: ['**/*.{ts,vue}'],
    languageOptions: {
      globals: browserGlobals,
      parserOptions: {
        projectService: true,
      },
    },
  },
  ...vue.configs['flat/recommended'],
  {
    files: ['**/*.vue'],
    languageOptions: {
      globals: browserGlobals,
      parser: vueParser,
      parserOptions: {
        extraFileExtensions: ['.vue'],
        parser: typescriptEslint.parser,
        projectService: true,
        sourceType: 'module',
      },
    },
  },
  ...storybook.configs['flat/recommended'],
  {
    // ESLint cannot resolve the types that .vue files export. vue-tsc checks them instead.
    files: [
      '**/*.vue',
      '**/*.stories.ts',
    ],
    rules: {
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
    },
  },
  prettierRecommended,
  {
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            '.*',
          ],
        },
      ],
      'prettier/prettier': 'error',
      'storybook/prefer-pascal-case': 'off',
    },
  },
)
