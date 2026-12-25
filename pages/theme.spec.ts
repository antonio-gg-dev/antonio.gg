import { expect, test } from 'playwright/test'

test('the chosen theme is applied and kept after reloading', async ({ page }) => {
  await page.goto('/theme')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'mambo')

  await page.getByRole('combobox', { name: 'Tema' }).click()
  await page.getByRole('option', { name: 'Solaris' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'solaris')
  await page.reload()

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'solaris')
  await expect(page.getByRole('combobox')).toHaveText('Solaris')
})

test('changing a color creates a custom theme that is kept after reloading', async ({ page }) => {
  await page.goto('/theme')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'mambo')

  await page.getByLabel('Fondo').fill('#123456')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'custom')
  await page.reload()

  await expect(page.getByRole('combobox')).toHaveText('Personalizado')
  await expect(page.getByLabel('Fondo')).toHaveValue('#123456')
  await expect(page.locator('html')).toHaveCSS('--color-background', '#123456')
})

test('a disabled effect also disables the one that depends on it and is kept after reloading', async ({ page }) => {
  await page.goto('/theme')
  await expect(page.locator('html')).toHaveAttribute('data-effect-scanlines', 'true')

  await page.getByText('Líneas de exploración').click()
  await expect(page.locator('html')).toHaveAttribute('data-effect-scanlines', 'false')
  await page.reload()

  await expect(page.locator('html')).toHaveAttribute('data-effect-scanlines', 'false')
  await expect(page.getByLabel('Líneas de exploración')).not.toBeChecked()
  await expect(page.getByLabel('Barrido luminoso')).toBeDisabled()
})
