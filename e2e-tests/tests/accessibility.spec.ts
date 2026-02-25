import { test, expect } from '@playwright/test'

test.describe('Accessibility', () => {
  test('main content has proper structure', async ({ page }) => {
    await page.goto('/profiles')
    await expect(page.getByRole('banner')).toBeVisible()
    await expect(page.getByRole('main')).toBeVisible()
  })

  test('form inputs have labels', async ({ page }) => {
    await page.goto('/login')
    const emailInput = page.locator('#email')
    await expect(emailInput).toHaveAttribute('aria-required', 'true')
    const emailLabel = page.locator('label[for="email"]')
    await expect(emailLabel).toBeVisible()
  })

  test('buttons have accessible names', async ({ page }) => {
    await page.goto('/profiles')
    const followButton = page.getByRole('button', { name: /follow/i }).first()
    await expect(followButton).toBeVisible()
  })

  test('keyboard navigation works', async ({ page }) => {
    await page.goto('/profiles')
    await page.keyboard.press('Tab')
    const firstFocusable = page.locator(':focus')
    await expect(firstFocusable).toBeVisible()
  })

  test('theme toggle has aria-label', async ({ page }) => {
    await page.goto('/')
    const themeButton = page.getByRole('button', { name: /dark|light/i })
    await expect(themeButton).toBeVisible()
  })
})
