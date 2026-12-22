import { expect, test } from 'playwright/test'

test('a command opens its page and keeps the previous one in the history', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Antonio Gonzalez Gea' })).toBeVisible()

  await page.keyboard.type('help')
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL('/help')
  await expect(page.getByRole('heading', { level: 1, name: 'Ayuda' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: 'Antonio Gonzalez Gea' })).toBeAttached()
  await expect(page.getByText('guest@antonio.gg:~$ help')).toBeAttached()
})

test('a command ignores the case and the extra spaces', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('note')).toBeVisible()

  await page.keyboard.type('  BLOG   --compact ')
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL('/blog/?compact')
})

test('an unknown command shows an error and stays on the page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('note')).toBeVisible()

  await page.keyboard.type('unknown')
  await page.keyboard.press('Enter')

  await expect(page.getByRole('status')).toHaveText('404 Command Not Found')
  await expect(page).toHaveURL('/')
})

test('clear empties the history and the terminal keeps working', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('note')).toBeVisible()

  await page.keyboard.type('clear')
  await page.keyboard.press('Enter')

  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(0)
  await expect(page.getByRole('note')).toHaveCount(0)

  await page.keyboard.type('theme')
  await page.keyboard.press('Enter')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Tema/)
})

test('the anchors of a previous page scroll to its own headings without navigating', async ({ page }) => {
  await page.goto('/blog/2025-11-10-el-indice-de-indices-z')
  await expect(page.getByRole('note')).toBeAttached()
  await page.keyboard.type('help')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1, name: 'Ayuda' })).toBeInViewport()

  const heading = page.getByRole('heading', { name: 'Mantenimiento y coherencia' })
  await expect(heading).toHaveAttribute('id', 'route-history-0--mantenimiento-y-coherencia')
  await heading.getByRole('link').dispatchEvent('click')

  await expect(heading).toBeInViewport()
  await expect(page).toHaveURL('/help')
})

test('the links of a previous page still navigate', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('note')).toBeVisible()
  await page.keyboard.type('help')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1, name: 'Ayuda' })).toBeInViewport()

  await page.getByRole('link', { name: 'Huezzle' }).click()

  await expect(page).toHaveURL('/projects/huezzle')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(3)
})

test('a link to the current page adds it again to the history', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('note').getByRole('link', { name: 'help' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Ayuda' })).toHaveCount(1)

  await page.getByRole('note').getByRole('link', { name: 'help' }).first().click()

  await expect(page.getByRole('heading', { level: 1, name: 'Ayuda' })).toHaveCount(2)
  await expect(page).toHaveURL('/help')
})
