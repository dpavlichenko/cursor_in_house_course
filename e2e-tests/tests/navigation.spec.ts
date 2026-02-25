import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {
  test('can navigate between main pages', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/profiles/)

    await page.click('nav a:has-text("Products")')
    await expect(page).toHaveURL('/products')

    await page.click('nav a:has-text("Dashboard")')
    await expect(page).toHaveURL('/dashboard')

    await page.click('nav a:has-text("Settings")')
    await expect(page).toHaveURL('/settings')

    await page.getByRole('link', { name: 'Feed' }).first().click()
    await expect(page).toHaveURL('/feed')
  })

  test('logo navigates to home', async ({ page }) => {
    await page.goto('/products')
    await page.click('a:has-text("CourseApp")')
    await expect(page).toHaveURL(/\/profiles/)
  })

  test('mobile menu opens and navigates', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    await page.click('button[aria-label="Toggle menu"]')
    await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Kanban' }).click()
    await expect(page).toHaveURL('/kanban')
  })
})
