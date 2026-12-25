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
    disabled: false,
    onExecute: fn(),
  },
} satisfies Meta<typeof CommandPrompt>

export const default_state: StoryObj<typeof CommandPrompt> = {}

export const with_completed_command: StoryObj<typeof CommandPrompt> = {
  async play({ canvas }) {
    await userEvent.keyboard('cl{Tab}')

    await expect(canvas.getByLabelText('Terminal command')).toHaveValue('clear')
  },
}

export const completes_only_the_common_part: StoryObj<typeof CommandPrompt> = {
  parameters: withoutCapture,
  async play({ canvas }) {
    await userEvent.keyboard('pr{Tab}')

    await expect(canvas.getByLabelText('Terminal command')).toHaveValue('projects')
  },
}

export const executes_the_command: StoryObj<typeof CommandPrompt> = {
  parameters: withoutCapture,
  async play({ args, canvas }) {
    await userEvent.keyboard('clear{Enter}')

    await expect(args.onExecute).toHaveBeenCalledExactlyOnceWith('clear')
    await expect(canvas.getByLabelText('Terminal command')).toHaveValue('')
  },
}

export const recalls_previous_commands: StoryObj<typeof CommandPrompt> = {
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

export const ignores_the_keyboard_when_disabled: StoryObj<typeof CommandPrompt> = {
  args: {
    disabled: true,
  },

  parameters: withoutCapture,

  async play({ args, canvas }) {
    await userEvent.keyboard('clear{Enter}')

    await expect(canvas.getByLabelText('Terminal command')).toHaveValue('')
    await expect(args.onExecute).not.toHaveBeenCalled()
  },
}

export const ignores_the_keyboard_inside_a_combobox: StoryObj<typeof CommandPrompt> = {
  parameters: withoutCapture,

  decorators: [
    () => ({
      template: `
        <button type="button" role="combobox" aria-label="Fruta" aria-expanded="false">Pera</button>
        <story />
      `,
    }),
  ],

  async play({ args, canvas }) {
    const input = canvas.getByLabelText('Terminal command')

    await userEvent.keyboard('cl')
    canvas.getByRole('combobox', { name: 'Fruta' }).focus()
    await userEvent.keyboard('s{Enter}{Escape}')

    await expect(input).toHaveValue('cl')
    await expect(args.onExecute).not.toHaveBeenCalled()
  },
}
