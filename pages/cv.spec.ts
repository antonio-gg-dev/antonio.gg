import { expect, test } from 'playwright/test'

test('the English CV keeps its language in the history and the help page does not declare any', async ({ page }) => {
  await page.goto('/cv')
  await expect(page.getByRole('note')).toBeAttached()

  await page.keyboard.type('help')
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL('/help')
  const cv = page.locator('[lang="en"]').filter({ has: page.getByRole('heading', { name: 'Education' }) })
  const helpEntry = page
    .locator('[data-route-history-id]')
    .filter({ has: page.getByRole('heading', { level: 1, name: 'Ayuda' }) })
  await expect(helpEntry).toHaveCount(1)
  await expect(cv).toHaveCount(1)
  await expect(helpEntry).not.toHaveAttribute('lang')
})
