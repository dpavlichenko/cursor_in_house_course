import { test as base } from '@playwright/test'

export const test = base.extend({
  loggedInPage: async ({ page }, use) => {
    await page.goto('/login')
    await page.fill('#email', 'test@example.com')
    await page.fill('#password', 'password123')
    await page.click('button[type="submit"]')
    await page.waitForSelector('text=Success')
    await use(page)
  },
})

export { expect } from '@playwright/test'
