import { test, expect } from '@playwright/test'

test.describe('Form Validation', () => {
  test('settings form has accessible inputs', async ({ page }) => {
    await page.goto('/settings')
    await expect(page.getByLabel('Display Name')).toBeVisible()
    await expect(page.getByLabel('Email')).toBeVisible()
  })

  test('settings save button works', async ({ page }) => {
    await page.goto('/settings')
    await page.click('button:has-text("Save")')
    await expect(page.getByText('Saved!')).toBeVisible()
  })

  test('multi-step registration - field validation', async ({ page }) => {
    await page.goto('/login')
    await page.click('text=Register')
    await page.click('button[type="submit"]')
    await expect(page.getByRole('alert')).toContainText(/required/i)
  })

  test('multi-step registration - valid submission', async ({ page }) => {
    await page.goto('/login')
    await page.click('text=Register')
    await page.fill('#name', 'Test')
    await page.fill('#email', 'test@test.com')
    await page.fill('#password', 'pass123')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Success')).toBeVisible()
  })

  test('create post form', async ({ page }) => {
    await page.goto('/feed')
    await expect(page.getByPlaceholder("What's on your mind?")).toBeVisible()
    await page.fill('textarea[placeholder="What\'s on your mind?"]', 'Hello from E2E!')
    await page.click('form button[type="submit"]')
    await expect(page.getByText('Hello from E2E!')).toBeVisible()
  })
})
