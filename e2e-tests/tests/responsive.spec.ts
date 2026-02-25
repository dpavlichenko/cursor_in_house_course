import { test, expect } from '@playwright/test'

const viewports = {
  mobile: { width: 375, height: 667 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1280, height: 720 },
}

test.describe('Responsive Design', () => {
  for (const [name, size] of Object.entries(viewports)) {
    test(`${name} viewport displays content`, async ({ page }) => {
      await page.setViewportSize(size)
      await page.goto('/profiles')
      await expect(page.getByRole('heading', { name: /User Profiles/i })).toBeVisible()
    })

    test(`${name} viewport - products page`, async ({ page }) => {
      await page.setViewportSize(size)
      await page.goto('/products')
      await expect(page.getByRole('heading', { name: /Products/i })).toBeVisible()
    })
  }

  test('mobile shows hamburger menu', async ({ page }) => {
    await page.setViewportSize(viewports.mobile)
    await page.goto('/')
    await expect(page.getByRole('button', { name: 'Toggle menu' })).toBeVisible()
  })

  test('desktop shows full nav', async ({ page }) => {
    await page.setViewportSize(viewports.desktop)
    await page.goto('/')
    await expect(page.getByRole('link', { name: 'Profiles' })).toBeVisible()
  })
})
