import { test, expect } from '@playwright/test'

test.describe('Error Handling', () => {
  test('invalid route shows 404 or redirects', async ({ page }) => {
    const response = await page.goto('/nonexistent-route')
    expect(response?.status()).toBeLessThan(500)
  })

  test('login shows error for empty submit', async ({ page }) => {
    await page.goto('/login')
    await page.click('button[type="submit"]')
    await expect(page.getByRole('alert')).toBeVisible()
  })

  test('product search empty state', async ({ page }) => {
    await page.goto('/products')
    await page.fill('input[aria-label="Search products"]', 'zzznomatch')
    await expect(page.getByText('No products found')).toBeVisible()
  })
})
