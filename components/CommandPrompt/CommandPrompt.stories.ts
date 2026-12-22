import CommandPrompt from '@/components/CommandPrompt/CommandPrompt.vue'
import { clearCommandDefinition } from '@/src/Terminal/Command'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect, fn, userEvent } from 'storybook/test'

const withoutCapture = { snapshot: { enable: false } }

export default {
  component: CommandPrompt,
  args: {
    commands: [
      clearCommandDefinition,
      {
        type: 'navigation',
        command: 'projects',
        description: null,
        isPrimary: true,
        isPublic: true,
        url: '/projects',
      },
      {
        type: 'navigation',
        command: 'projects --compact',
        description: null,
        isPrimary: false,
        isPublic: true,
        url: '/projects?compact',
      },
    ],
    path: '/blog',
    onExecute: fn(),
  },
} satisfies Meta<typeof CommandPrompt>

export const Default: StoryObj<typeof CommandPrompt> = {}

export const WithCompletedCommand: StoryObj<typeof CommandPrompt> = {
  async play({ canvas }) {
    await userEvent.keyboard('cl{Tab}')

    await expect(canvas.getByLabelText('Terminal command')).toHaveValue('clear')
  },
}

export const CompletesOnlyTheCommonPart: StoryObj<typeof CommandPrompt> = {
  parameters: withoutCapture,
  async play({ canvas }) {
    await userEvent.keyboard('pr{Tab}')

    await expect(canvas.getByLabelText('Terminal command')).toHaveValue('projects')
  },
}

export const ExecutesTheCommand: StoryObj<typeof CommandPrompt> = {
  parameters: withoutCapture,
  async play({ args, canvas }) {
    await userEvent.keyboard('clear{Enter}')

    await expect(args.onExecute).toHaveBeenCalledExactlyOnceWith('clear')
    await expect(canvas.getByLabelText('Terminal command')).toHaveValue('')
  },
}

export const RecallsPreviousCommands: StoryObj<typeof CommandPrompt> = {
  parameters: withoutCapture,
  async play({ canvas }) {
    const input = canvas.getByLabelText('Terminal command')

    await userEvent.keyboard('first{Enter}second{Enter}draft')
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('second')
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('first')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')

    await expect(input).toHaveValue('draft')
  },
}
