import ReadingMode from '@/components/ReadingMode/ReadingMode.vue'
import '@/components/Scrollbar/ScrollableContent.vue'
import { Viewport } from '@/config/Viewport'
import { ThemeId } from '@/src/Appearance/Theme'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import { expect, fireEvent, fn, userEvent, waitFor } from 'storybook/test'

const withoutCapture = { snapshot: { enable: false } }

const source = document.createElement('div')
source.innerHTML = `
  <h1 id="title">Título del artículo</h1>
  <p>
    Un párrafo con <strong>negrita</strong>, <em>cursiva</em>, <a href="#section">un enlace</a> y
    <code>código</code>, lo bastante largo como para ocupar varias líneas y mostrar el ancho de la columna de
    lectura en cada tamaño de pantalla.
  </p>
  <blockquote><p>Una cita dentro del artículo.</p></blockquote>
  <div class="language-ts"><pre class="vp-code"><code>const message = 'hello'</code></pre></div>
  <h2 id="section">Una sección</h2>
  <ul>
    <li>Primer elemento</li>
    <li>Segundo elemento</li>
  </ul>
  <table>
    <thead><tr><th>Columna</th><th>Valor</th></tr></thead>
    <tbody><tr><td>Uno</td><td>1</td></tr><tr><td>Dos</td><td>2</td></tr></tbody>
  </table>
`

const overflowingSource = document.createElement('div')
overflowingSource.innerHTML = `
  <h1>Contenido que desborda</h1>
  <div class="scrollable-content">
    <div class="scrollable-content__container">
      <div class="scrollable-content__target">
        <div class="language-ts"><pre class="vp-code"><code>const message = '${'hello '.repeat(40)}'</code></pre></div>
      </div>
      <div class="scrollbar__scrollbar scrollbar__scrollbar--content scrollbar__scrollbar--horizontal" role="scrollbar"></div>
    </div>
  </div>
  <p>Un párrafo entre los dos bloques.</p>
  <div class="scrollable-content">
    <div class="scrollable-content__container">
      <div class="scrollable-content__target">
        <table>
          <thead><tr><th>Columna</th><th>Valor</th></tr></thead>
          <tbody><tr><td>Uno</td><td>${'valor '.repeat(40)}</td></tr></tbody>
        </table>
      </div>
    </div>
  </div>
`

const meta = {
  component: ReadingMode,

  args: {
    path: '/blog/sample',
    source,
    onClose: fn(),
  },

  render: (args) => ({
    components: { ReadingMode },

    setup() {
      return { args }
    },

    template: `
      <p>Contenido del terminal que queda detrás del modo lectura.</p>
      <ReadingMode v-bind="args" />
    `,
  }),
} satisfies Meta<typeof ReadingMode>

export default meta

type Story = StoryObj<typeof meta>

export const default_state: Story = {}

export const light_theme: Story = {
  globals: {
    theme: ThemeId.Solaris,
  },
}

export const mobile: Story = {
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const medium: Story = {
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const extra_large: Story = {
  globals: {
    viewport: { value: Viewport.xl.name },
  },
}

export const overflowing_content: Story = {
  args: {
    source: overflowingSource,
  },
}

export const scrolls_the_overflowing_content_with_its_scrollbar: Story = {
  args: {
    source: overflowingSource,
  },

  parameters: withoutCapture,

  async play({ canvas }) {
    const scrollbars = await canvas.findAllByRole('scrollbar', { name: 'Horizontal content scroll' })
    await expect(scrollbars).toHaveLength(2)

    const code = canvas.getByText(/const message/)
    const initialLeft = code.getBoundingClientRect().left
    await waitFor(() => expect(scrollbars[0]).toHaveAttribute('tabindex', '0'))
    scrollbars[0]?.focus()
    await userEvent.keyboard('{End}')

    await waitFor(() => expect(code.getBoundingClientRect().left).toBeLessThan(initialLeft))
  },
}

export const removes_the_screen_effects: Story = {
  parameters: withoutCapture,

  async play({ canvas }) {
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveStyle({ textShadow: 'none' })
    await expect(canvas.getByRole('blockquote')).toHaveStyle({ boxShadow: 'none' })
    await expect(canvas.getByRole('table')).toHaveStyle({ boxShadow: 'none' })
  },
}

export const closes_with_the_button: Story = {
  parameters: withoutCapture,

  async play({ args, canvas }) {
    await userEvent.click(canvas.getByRole('button', { name: 'Cerrar modo lectura' }))

    await waitFor(() => expect(args.onClose).toHaveBeenCalledOnce())
  },
}

export const announces_the_close_at_once_with_the_button: Story = {
  parameters: withoutCapture,

  async play({ args, canvas }) {
    canvas.getByRole<HTMLButtonElement>('button', { name: 'Cerrar modo lectura' }).click()

    await expect(args.onClose).toHaveBeenCalledOnce()
  },
}

export const announces_the_close_at_once_with_escape: Story = {
  parameters: withoutCapture,

  async play({ args, canvas }) {
    const dialog = canvas.getByRole('dialog')

    void fireEvent(dialog, new Event('cancel', { cancelable: true }))

    await expect(args.onClose).toHaveBeenCalledOnce()
    await expect(dialog).not.toHaveAttribute('open')
  },
}

export const namespaces_the_ids_of_its_content: Story = {
  parameters: withoutCapture,

  async play({ canvas }) {
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveAttribute('id', 'route-history-reading-mode--title')
  },
}

export const closes_when_clicking_the_backdrop: Story = {
  parameters: withoutCapture,

  async play({ args, canvas }) {
    await userEvent.click(canvas.getByRole('dialog'))

    await waitFor(() => expect(args.onClose).toHaveBeenCalledOnce())
  },
}

export const stays_open_when_dragging_across_its_edge: Story = {
  parameters: withoutCapture,

  async play({ canvas }) {
    const dialog = canvas.getByRole('dialog')
    const heading = canvas.getByRole('heading', { level: 1 })

    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: heading },
      { keys: '[/MouseLeft]', target: dialog },
    ])
    await expect(dialog).toHaveAttribute('open')

    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: dialog },
      { keys: '[/MouseLeft]', target: heading },
    ])
    await expect(dialog).toHaveAttribute('open')
  },
}
