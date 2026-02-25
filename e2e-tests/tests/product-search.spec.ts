import { test, expect } from '@playwright/test'

test.describe('Product Search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/products')
  })

  test('search with valid query', async ({ page }) => {
    await page.fill('input[aria-label="Search products"]', 'Headphones')
    await expect(page.getByText('Wireless Bluetooth Headphones')).toBeVisible()
  })

  test('search with no results', async ({ page }) => {
    await page.fill('input[aria-label="Search products"]', 'xyznonexistent123')
    await expect(page.getByText('No products found')).toBeVisible()
  })

  test('filter by category', async ({ page }) => {
    await page.selectOption('select[aria-label="Filter by category"]', 'Electronics')
    await expect(page.getByText('Wireless Bluetooth Headphones')).toBeVisible()
    await expect(page.getByText('Organic Cotton T-Shirt')).not.toBeVisible()
  })

  test('sort by price', async ({ page }) => {
    await page.selectOption('select[aria-label="Sort by"]', 'price-asc')
    await expect(page.getByText('$34.99')).toBeVisible()
  })

  test('clear filters shows all products', async ({ page }) => {
    await page.fill('input[aria-label="Search products"]', 'Watch')
    await expect(page.getByText('Minimalist Leather Watch')).toBeVisible()
    await page.fill('input[aria-label="Search products"]', '')
    await expect(page.getByText('Wireless Bluetooth Headphones')).toBeVisible()
  })
})
