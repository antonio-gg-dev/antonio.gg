import { expect, test } from 'playwright/test'

test('the button opens the article and Escape returns to the terminal', async ({ page }) => {
  await page.goto('/blog/2025-11-10-el-indice-de-indices-z')
  await expect(page.getByLabel('Terminal command')).toBeAttached()

  await page.getByRole('button', { name: 'Modo lectura' }).click()

  const dialog = page.getByRole('dialog', { name: 'Modo lectura' })
  await expect(dialog.getByRole('heading', { level: 1, name: 'El índice de índices (Z)' })).toBeVisible()

  await page.keyboard.type('help')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/blog/2025-11-10-el-indice-de-indices-z')

  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(page.getByLabel('Terminal command')).toHaveValue('')

  await page.keyboard.type('help')
  await expect(page.getByLabel('Terminal command')).toHaveValue('help')
})

test('the arrow keys scroll the article instead of recalling commands', async ({ page }) => {
  await page.goto('/projects/huezzle')
  await expect(page.getByText('para ver los comandos disponibles')).toBeAttached()
  await page.keyboard.type('read')
  await page.keyboard.press('Enter')

  const heading = page.getByRole('dialog').getByRole('heading', { level: 1, name: 'Huezzle' })
  await expect(heading).toBeInViewport()
  await expect(async () => {
    await page.keyboard.press('ArrowDown')
    await expect(heading).not.toBeInViewport({ timeout: 100 })
  }).toPass()

  await expect(page.getByLabel('Terminal command')).toHaveValue('')
})

test('read shows an error on a page without anything to read', async ({ page }) => {
  await page.goto('/blog/')
  await expect(page.getByText('para ver los comandos disponibles')).toBeAttached()
  await expect(page.getByRole('button', { name: 'Modo lectura' })).toHaveCount(0)

  await page.keyboard.type('read')
  await page.keyboard.press('Enter')

  await expect(page.getByRole('status')).toHaveText('No hay nada que leer en esta página.')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('each article of the history has its own button and read opens the last one', async ({ page }) => {
  await page.goto('/projects/huezzle')
  await expect(page.getByText('para ver los comandos disponibles')).toBeAttached()
  await page.keyboard.type('projects open bashunit.src')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/projects/bashunit')

  const buttons = page.getByRole('button', { name: 'Modo lectura' })
  const dialog = page.getByRole('dialog')
  await expect(buttons).toHaveCount(2)
  await expect(buttons.first()).not.toBeInViewport()

  await buttons.first().click()
  await expect(dialog.getByRole('heading', { level: 1 })).toHaveText(/Huezzle/)
  await dialog.getByRole('button', { name: 'Cerrar modo lectura' }).click()
  await expect(page.locator('dialog')).toHaveCount(0)

  await page.keyboard.type('read')
  await page.keyboard.press('Enter')
  await expect(dialog.getByRole('heading', { level: 1 })).toHaveText(/bashunit/i)
})

test('read still opens the current article after clearing the terminal', async ({ page }) => {
  await page.goto('/projects/huezzle')
  await expect(page.getByText('para ver los comandos disponibles')).toBeAttached()
  await page.keyboard.type('clear')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(0)

  await page.keyboard.type('read')
  await page.keyboard.press('Enter')

  await expect(page.getByRole('dialog').getByText('Huezzle representa un hito')).toBeVisible()
})

test('changing the page closes the reading mode', async ({ page }) => {
  await page.goto('/projects/')
  await expect(page.getByText('para ver los comandos disponibles')).toBeAttached()
  await page.keyboard.type('projects open huezzle.src')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/projects/huezzle')
  await page.getByRole('button', { name: 'Modo lectura' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()

  await page.goBack()

  await expect(page).toHaveURL('/projects/')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('the links that open another tab keep the reading mode open', async ({ context, page }) => {
  await context.route('https://huezzle.antonio.gg/**', (route) => route.fulfill({ body: 'Huezzle' }))
  await page.goto('/projects/huezzle')
  await page.getByRole('button', { name: 'Modo lectura' }).click()

  const popup = page.waitForEvent('popup')
  await page.getByRole('dialog').getByRole('link', { name: 'Jugar' }).click()
  await popup

  await expect(page.getByRole('dialog')).toBeVisible()
})

test('the anchors and the code tabs of the reading mode do not affect the article behind it', async ({ page }) => {
  await page.goto('/blog/2025-11-10-el-indice-de-indices-z')
  const originalTab = page.locator('.route-history__container .vp-code-group input').first()
  await expect(originalTab).toBeChecked()
  await page.getByRole('button', { name: 'Modo lectura' }).click()

  const dialog = page.getByRole('dialog')
  await dialog.locator('.vp-code-group label').nth(1).click()
  await expect(dialog.locator('.vp-code-group input').nth(1)).toBeChecked()
  await expect(originalTab).toBeChecked()

  const heading = dialog.getByRole('heading', { name: 'Mantenimiento y coherencia' })
  await heading.getByRole('link').dispatchEvent('click')

  await expect(heading).toBeInViewport()
  await expect(dialog).toBeVisible()
  await expect(page).toHaveURL('/blog/2025-11-10-el-indice-de-indices-z')
})

test('printing ignores the reading mode', async ({ page }) => {
  await page.goto('/projects/huezzle')
  await page.getByRole('button', { name: 'Modo lectura' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()

  await page.emulateMedia({ media: 'print' })

  await expect(page.locator('dialog')).toBeHidden()
  await expect(page.locator('.route-history__container').getByText('Huezzle representa un hito')).toBeVisible()
})
