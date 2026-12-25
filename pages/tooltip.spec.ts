import { expect, test } from 'playwright/test'

test.use({
  hasTouch: true,
  viewport: {
    width: 390,
    height: 844,
  },
})

test('tapping the word count shows it without opening the article and tapping the card opens it', async ({ page }) => {
  await page.goto('/blog/')
  await expect(page.getByText('para ver los comandos disponibles')).toBeAttached()
  const card = page.locator('a[href*="el-indice-de-indices-z"]').first()

  await card.getByTitle(/palabras$/).tap()
  await expect(page.getByRole('tooltip')).toHaveText(/^~\d+ palabras$/)
  await expect(page.getByRole('tooltip')).toBeInViewport({ ratio: 1 })
  await expect(page).toHaveURL('/blog/')

  await card.getByText('el-indice-de-indices-z').first().tap()
  await expect(page).toHaveURL(/el-indice-de-indices-z$/)
  await expect(page.getByRole('tooltip')).toHaveCount(0)
})

test('tapping the copy button of the reading mode shows its tooltip over the dialog', async ({ page }) => {
  await page.goto('/blog/2025-11-10-el-indice-de-indices-z')
  await page.getByRole('button', { name: 'Modo lectura' }).tap()
  const dialog = page.getByRole('dialog', { name: 'Modo lectura' })

  await dialog.locator('button.copy').first().tap()

  await expect(dialog.getByRole('tooltip')).toHaveText('Copiar código')
  await expect(dialog.getByRole('tooltip')).toBeInViewport({ ratio: 1 })
})
