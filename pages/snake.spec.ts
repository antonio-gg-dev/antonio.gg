import { expect, test } from 'playwright/test'

test('the game replaces the history and the terminal, starts, pauses and resumes', async ({ page }) => {
  await page.goto('/help')
  await expect(page.getByLabel('Terminal command')).toBeAttached()
  await page.keyboard.type('snake')
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL('/snake')
  await expect(page.getByRole('heading', { name: 'Snake' })).toBeVisible()
  await expect(page.getByLabel('Terminal command')).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Ayuda' })).toHaveCount(0)

  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Snake' })).toHaveCount(0)

  await page.keyboard.press('Space')
  await expect(page.getByRole('heading', { name: 'Pause' })).toBeVisible()

  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Pause' })).toHaveCount(0)
})

test('leaving the title screen returns to the home and shows the terminal again', async ({ page }) => {
  await page.goto('/snake')
  await expect(page.getByRole('heading', { name: 'Snake' })).toBeVisible()
  await expect(page.getByLabel('Terminal command')).toHaveCount(0)

  await page.keyboard.press('Escape')

  await expect(page).toHaveURL('/')
  await expect(page.getByLabel('Terminal command')).toBeAttached()
})
