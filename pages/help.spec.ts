import { expect, test } from 'playwright/test'

test('the table lists only the main public commands', async ({ page }) => {
  await page.goto('/help')

  await expect(page.getByRole('table').getByRole('link')).toHaveText([
    'blog',
    'clear',
    'help',
    'home',
    'projects',
    'snake',
    'theme',
  ])
})

test('pressing a command opens its page', async ({ page }) => {
  await page.goto('/help')
  await expect(page.getByLabel('Terminal command')).toBeAttached()

  await page.getByRole('table').getByRole('link', { name: 'theme' }).click()

  await expect(page).toHaveURL('/theme')
  await expect(page.getByRole('heading', { level: 1, name: 'Tema' })).toBeVisible()
})

test('pressing clear empties the history without navigating', async ({ page }) => {
  await page.goto('/help')
  await expect(page.getByLabel('Terminal command')).toBeAttached()

  await page.getByRole('table').getByRole('link', { name: 'clear' }).click()

  await expect(page.getByRole('table')).toHaveCount(0)
  await expect(page).toHaveURL('/help')
})
