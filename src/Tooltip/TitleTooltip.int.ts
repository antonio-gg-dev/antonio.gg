import { titleTooltip } from '@/src/Tooltip/TitleTooltip'

beforeEach(() => {
  vi.useFakeTimers()
  titleTooltip.start()
})

afterEach(() => {
  titleTooltip.stop()
  document.body.innerHTML = ''
  vi.useRealTimers()
})

test('hovering shows the title after a delay and removes the native one', () => {
  document.body.innerHTML = '<span id="words" title="~1200 palabras">~1,2k</span>'
  const words = document.querySelector('#words')

  words?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))
  vi.advanceTimersByTime(299)
  expect(titleTooltip.active).toBeNull()
  vi.advanceTimersByTime(1)

  expect(titleTooltip.active).toEqual({ element: words, text: '~1200 palabras' })
  expect(words?.hasAttribute('title')).toBe(false)
})

test('leaving before the delay shows nothing', () => {
  document.body.innerHTML = '<span id="words" title="~1200 palabras">~1,2k</span>'

  document
    .querySelector('#words')
    ?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))
  document.body.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))
  vi.advanceTimersByTime(300)

  expect(titleTooltip.active).toBeNull()
})

test('moving inside the element keeps its tooltip open', () => {
  document.body.innerHTML = '<a title="GitHub"><i id="icon"></i></a>'
  const icon = document.querySelector('#icon')

  icon?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))
  vi.advanceTimersByTime(300)
  icon?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))

  expect(titleTooltip.active?.text).toBe('GitHub')
})

test('focusing with the keyboard shows the title and losing the focus hides it', () => {
  document.body.innerHTML = '<button id="copy" title="Copy">Copy</button>'
  const copy = document.querySelector<HTMLElement>('#copy')

  copy?.focus()
  vi.advanceTimersToNextFrame()
  expect(titleTooltip.active?.text).toBe('Copy')
  copy?.blur()

  expect(titleTooltip.active).toBeNull()
  expect(copy?.title).toBe('Copy')
})

function closingEventProvider(): Array<
  [
    string,
    Event,
  ]
> {
  return [
    [
      'pressing outside',
      new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }),
    ],
    [
      'scrolling',
      new Event('scroll'),
    ],
    [
      'pressing a key',
      new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }),
    ],
    [
      'leaving the window',
      new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }),
    ],
  ]
}

test.each(closingEventProvider())('%s hides the tooltip and restores the title', (_name, closingEvent) => {
  document.body.innerHTML = '<span id="words" title="~1200 palabras">~1,2k</span>'
  const words = document.querySelector<HTMLElement>('#words')
  words?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))
  vi.advanceTimersByTime(300)

  document.body.dispatchEvent(closingEvent)

  expect(titleTooltip.active).toBeNull()
  expect(words?.title).toBe('~1200 palabras')
})

test('an element named by its title keeps the name while the tooltip is open', () => {
  document.body.innerHTML = '<span id="badge" role="img" title="Buen contraste"><svg></svg></span>'
  const badge = document.querySelector('#badge')

  badge?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))
  vi.advanceTimersByTime(300)
  expect(badge?.getAttribute('aria-label')).toBe('Buen contraste')
  document.body.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))

  expect(badge?.hasAttribute('aria-label')).toBe(false)
})

test('an element with its own name keeps it', () => {
  document.body.innerHTML = '<a id="link" title="GitHub" aria-label="Perfil de GitHub"><svg></svg></a>'
  const link = document.querySelector('#link')

  link?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))
  vi.advanceTimersByTime(300)
  expect(link?.getAttribute('aria-label')).toBe('Perfil de GitHub')
  document.body.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))

  expect(link?.getAttribute('aria-label')).toBe('Perfil de GitHub')
})

test('a title updated while the tooltip is open is not overwritten', () => {
  document.body.innerHTML = '<span id="badge" title="Buen contraste">AA</span>'
  const badge = document.querySelector<HTMLElement>('#badge')
  badge?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))
  vi.advanceTimersByTime(300)

  badge?.setAttribute('title', 'Contraste bajo')
  document.body.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))

  expect(badge?.title).toBe('Contraste bajo')
})

test.each([
  '<a href="#target"><span id="title" title="Title">Text</span></a>',
  '<button><span id="title" title="Title">Text</span></button>',
  '<label><span id="title" title="Title">Text</span></label>',
  '<div role="option"><span id="title" title="Title">Text</span></div>',
])('clicking a title inside a control only shows the tooltip: %s', (html) => {
  document.body.innerHTML = html
  const title = document.querySelector('#title')
  const onClick = vi.fn()
  const click = new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 })
  title?.parentElement?.addEventListener('click', onClick)

  title?.dispatchEvent(click)

  expect(titleTooltip.active?.text).toBe('Title')
  expect(click.defaultPrevented).toBe(true)
  expect(onClick).not.toHaveBeenCalled()
})

test('clicking again a title inside a control still does not run the action', () => {
  document.body.innerHTML = '<button><span id="title" title="Title">Text</span></button>'
  const title = document.querySelector('#title')
  const onClick = vi.fn()
  title?.parentElement?.addEventListener('click', onClick)

  title?.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }))
  title?.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }))

  expect(titleTooltip.active?.text).toBe('Title')
  expect(onClick).not.toHaveBeenCalled()
})

test('clicking a control with its own title shows the tooltip and runs the action', () => {
  document.body.innerHTML = '<button id="copy" title="Copy">Copy</button>'
  const copy = document.querySelector('#copy')
  const onClick = vi.fn()
  copy?.addEventListener('click', onClick)

  copy?.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }))

  expect(titleTooltip.active?.text).toBe('Copy')
  expect(onClick).toHaveBeenCalledOnce()
})

test('activating a control with the keyboard runs the action even if its content has a title', () => {
  document.body.innerHTML = '<button><span id="title" title="Title">Text</span></button>'
  const title = document.querySelector('#title')
  const onClick = vi.fn()
  title?.parentElement?.addEventListener('click', onClick)

  title?.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }))

  expect(titleTooltip.active).toBeNull()
  expect(onClick).toHaveBeenCalledOnce()
})
