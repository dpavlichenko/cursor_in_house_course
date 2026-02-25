import { test, expect } from '@playwright/test'

test.describe('Authentication', () => {
  test('can navigate to login page', async ({ page }) => {
    await page.goto('/login')
    await expect(page.getByRole('heading', { name: /login/i })).toBeVisible()
  })

  test('login with valid credentials', async ({ page }) => {
    await page.goto('/login')
    await page.fill('#email', 'test@example.com')
    await page.fill('#password', 'password123')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Success')).toBeVisible()
  })

  test('login with invalid credentials shows error', async ({ page }) => {
    await page.goto('/login')
    await page.click('button[type="submit"]')
    await expect(page.getByRole('alert')).toContainText(/required/i)
  })

  test('can switch to register mode', async ({ page }) => {
    await page.goto('/login')
    await page.click('text=Register')
    await expect(page.getByRole('heading', { name: /register/i })).toBeVisible()
    await expect(page.locator('#name')).toBeVisible()
  })

  test('register with valid data', async ({ page }) => {
    await page.goto('/login')
    await page.click('text=Register')
    await page.fill('#name', 'Test User')
    await page.fill('#email', 'test@example.com')
    await page.fill('#password', 'password123')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Success')).toBeVisible()
  })

  test('register with missing fields shows error', async ({ page }) => {
    await page.goto('/login')
    await page.click('text=Register')
    await page.click('button[type="submit"]')
    await expect(page.getByRole('alert')).toContainText(/required/i)
  })
})
