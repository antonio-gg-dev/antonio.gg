import BadgeCheckIcon from '@/components/Icons/BadgeCheckIcon.vue'
import CheckCircleIcon from '@/components/Icons/CheckCircleIcon.vue'
import SelectField from '@/components/SelectField/SelectField.vue'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { ref } from 'vue'

const withoutCapture = { snapshot: { enable: false } }

const meta = {
  component: SelectField,

  args: {
    id: 'fruit',
    label: 'Fruta',
    modelValue: 'banana',
    options: [
      { value: 'apple', label: 'Manzana' },
      { value: 'banana', label: 'Plátano' },
      { value: 'pear', label: 'Pera' },
      { value: 'grape', label: 'Uva' },
    ],
    'onUpdate:modelValue': fn(),
  },

  render: (args) => ({
    components: { SelectField },

    setup() {
      const value = ref(args.modelValue)

      return { args, value }
    },

    template: `
      <div class="h-80 max-w-md p-4">
        <SelectField v-bind="args" v-model="value" />
      </div>
    `,
  }),
} satisfies Meta<typeof SelectField>

export default meta

type Story = StoryObj<typeof meta>

export const default_state: Story = {}

export const open_list: Story = {
  async play({ canvas }) {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Fruta' }))
    await userEvent.keyboard('{ArrowDown}')

    await expect(canvas.getByRole('option', { name: 'Plátano' })).toHaveAttribute('aria-selected', 'true')
  },
}

export const open_list_with_icons: Story = {
  render: (args) => ({
    components: { BadgeCheckIcon, CheckCircleIcon, SelectField },

    setup() {
      return { args }
    },

    template: `
      <div class="h-80 max-w-md p-4">
        <SelectField v-bind="args">
          <template #icon="{ value }">
            <BadgeCheckIcon v-if="'banana' === value" class="h-5 w-5" />
            <CheckCircleIcon v-else class="h-5 w-5" />
          </template>
        </SelectField>
      </div>
    `,
  }),

  async play({ canvas }) {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Fruta' }))

    await expect(canvas.getAllByRole('option')).toHaveLength(4)
  },
}

export const choose_with_the_pointer: Story = {
  parameters: withoutCapture,

  async play({ args, canvas }) {
    const combobox = canvas.getByRole('combobox', { name: 'Fruta' })

    await userEvent.click(combobox)
    await expect(combobox).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(canvas.getByRole('option', { name: 'Uva' }))

    await expect(args['onUpdate:modelValue']).toHaveBeenCalledExactlyOnceWith('grape')
    await expect(combobox).toHaveTextContent('Uva')
    await expect(combobox).toHaveFocus()
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
  },
}

export const choose_with_the_keyboard: Story = {
  parameters: withoutCapture,

  async play({ args, canvas }) {
    const combobox = canvas.getByRole('combobox', { name: 'Fruta' })

    await userEvent.tab()
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{End}')
    await expect(combobox).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Uva' }).id)
    await userEvent.keyboard('{ArrowDown}{ArrowUp}')
    await expect(combobox).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Pera' }).id)
    await expect(args['onUpdate:modelValue']).not.toHaveBeenCalled()
    await userEvent.keyboard('{Enter}')

    await expect(args['onUpdate:modelValue']).toHaveBeenCalledExactlyOnceWith('pear')
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
  },
}

export const change_with_the_list_closed: Story = {
  parameters: withoutCapture,

  async play({ canvas }) {
    const combobox = canvas.getByRole('combobox', { name: 'Fruta' })

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await expect(combobox).toHaveTextContent('Pera')
    await userEvent.keyboard('{Home}')
    await expect(combobox).toHaveTextContent('Manzana')
    await userEvent.keyboard('{ArrowUp}')
    await expect(combobox).toHaveTextContent('Manzana')

    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
  },
}

export const search_by_typing: Story = {
  parameters: withoutCapture,

  async play({ canvas }) {
    const combobox = canvas.getByRole('combobox', { name: 'Fruta' })

    await userEvent.tab()
    await userEvent.keyboard('pe')
    await expect(combobox).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Pera' }).id)
    await userEvent.keyboard('{Enter}')

    await expect(combobox).toHaveTextContent('Pera')
  },
}

export const search_repeating_a_letter: Story = {
  parameters: withoutCapture,

  async play({ canvas }) {
    const combobox = canvas.getByRole('combobox', { name: 'Fruta' })

    await userEvent.tab()
    await userEvent.keyboard('p')
    await expect(combobox).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Pera' }).id)
    await userEvent.keyboard('p')

    await expect(combobox).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Plátano' }).id)
  },
}

export const cancel_with_escape: Story = {
  parameters: withoutCapture,

  async play({ args, canvas }) {
    await userEvent.tab()
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowDown}{Escape}')

    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
    await expect(args['onUpdate:modelValue']).not.toHaveBeenCalled()
  },
}

export const close_when_clicking_outside: Story = {
  parameters: withoutCapture,

  async play({ args, canvas }) {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Fruta' }))
    await userEvent.click(document.body)

    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
    await expect(args['onUpdate:modelValue']).not.toHaveBeenCalled()
  },
}
