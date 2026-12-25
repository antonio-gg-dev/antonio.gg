import { shallowRef } from 'vue'

export interface ActiveTitle {
  element: Element
  text: string
}

class TitleTooltip {
  private static readonly hoverDelayMs = 300
  private static readonly controlSelector = 'a, button, label, [role="option"]'

  private readonly state = shallowRef<ActiveTitle | null>(null)

  private started = false
  private hasTemporaryName = false
  private hoveredElement: Element | null = null
  private hoverTimeout: ReturnType<typeof setTimeout> | undefined

  get active(): ActiveTitle | null {
    return this.state.value
  }

  start(): void {
    this.started = true
    window.addEventListener('pointerover', this.onPointerOver)
    window.addEventListener('pointerout', this.onPointerOut)
    window.addEventListener('pointerdown', this.onPointerDown, { capture: true })
    window.addEventListener('focusin', this.onFocusIn)
    window.addEventListener('focusout', this.onFocusOut)
    window.addEventListener('keydown', this.onDismiss, { capture: true })
    window.addEventListener('scroll', this.onDismiss, { capture: true })
  }

  stop(): void {
    this.started = false
    this.hide()
    window.removeEventListener('pointerover', this.onPointerOver)
    window.removeEventListener('pointerout', this.onPointerOut)
    window.removeEventListener('pointerdown', this.onPointerDown, { capture: true })
    window.removeEventListener('focusin', this.onFocusIn)
    window.removeEventListener('focusout', this.onFocusOut)
    window.removeEventListener('keydown', this.onDismiss, { capture: true })
    window.removeEventListener('scroll', this.onDismiss, { capture: true })
  }

  readonly onClick = (event: MouseEvent): void => {
    const isKeyboardClick = 0 === event.detail

    if (!this.started || isKeyboardClick) {
      return
    }

    const element = this.findElement(event.target)

    if (null === element) {
      return
    }

    this.show(element)

    if (this.isInsideControl(element)) {
      event.preventDefault()
      event.stopImmediatePropagation()
    }
  }

  private readonly onPointerOver = (event: PointerEvent): void => {
    if ('touch' === event.pointerType) {
      return
    }

    const element = this.findElement(event.target)

    if (null !== element && (element === this.hoveredElement || element === this.active?.element)) {
      return
    }

    this.hide()

    if (null === element) {
      return
    }

    this.hoveredElement = element
    this.hoverTimeout = setTimeout(() => {
      this.show(element)
    }, TitleTooltip.hoverDelayMs)
  }

  private readonly onPointerOut = (event: PointerEvent): void => {
    if ('touch' !== event.pointerType && null === event.relatedTarget) {
      this.hide()
    }
  }

  private readonly onPointerDown = (event: PointerEvent): void => {
    if (this.findElement(event.target) !== this.active?.element) {
      this.hide()
    }
  }

  private readonly onFocusIn = (event: FocusEvent): void => {
    const element = this.findElement(event.target)

    if (null === element) {
      return
    }

    requestAnimationFrame(() => {
      if (this.started && element.matches(':focus-visible')) {
        this.show(element)
      }
    })
  }

  private readonly onFocusOut = (event: FocusEvent): void => {
    if (this.findElement(event.target) === this.active?.element) {
      this.hide()
    }
  }

  private readonly onDismiss = (): void => {
    this.hide()
  }

  private findElement(target: EventTarget | null): Element | null {
    if (!(target instanceof Element)) {
      return null
    }

    if (this.active?.element.contains(target)) {
      return this.active.element
    }

    return target.closest('[title]:not([title=""])')
  }

  private isInsideControl(element: Element): boolean {
    return !element.matches(TitleTooltip.controlSelector) && null !== element.closest(TitleTooltip.controlSelector)
  }

  private show(element: Element): void {
    if (element === this.active?.element) {
      return
    }

    this.hide()
    const text = element.getAttribute('title')

    if (null === text || !element.isConnected) {
      return
    }

    this.hasTemporaryName = this.isNamedByTitle(element)

    if (this.hasTemporaryName) {
      element.setAttribute('aria-label', text)
    }

    element.removeAttribute('title')
    element.setAttribute('data-title-open', '')
    this.state.value = {
      element,
      text,
    }
  }

  private hide(): void {
    clearTimeout(this.hoverTimeout)
    this.hoveredElement = null

    if (null === this.active) {
      return
    }

    const { element, text } = this.active

    if (!element.hasAttribute('title')) {
      element.setAttribute('title', text)
    }

    element.removeAttribute('data-title-open')

    if (this.hasTemporaryName) {
      element.removeAttribute('aria-label')
    }

    this.state.value = null
  }

  private isNamedByTitle(element: Element): boolean {
    const hasOwnName = [
      'aria-label',
      'aria-labelledby',
      'alt',
    ].some((attribute) => element.hasAttribute(attribute))

    return !hasOwnName && '' === element.textContent.trim()
  }
}

export const titleTooltip = new TitleTooltip()

if ('undefined' !== typeof window) {
  window.addEventListener('click', titleTooltip.onClick, { capture: true })
}
