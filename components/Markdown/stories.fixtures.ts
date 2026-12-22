import { waitFor } from 'storybook/test'

// The source code is highlighted asynchronously, so a capture taken earlier would not include it.
export async function waitForHighlightedCode({ canvasElement }: { canvasElement: HTMLElement }): Promise<void> {
  await waitFor(() => {
    if (canvasElement.querySelector('.shiki') === null) {
      throw new Error('The source code is not highlighted yet.')
    }
  })
}
