import { Page } from '@playwright/test'

export async function navigateTo(page: Page, path: string) {
  await page.goto(path)
  await page.waitForLoadState('networkidle')
}

export const selectors = {
  navbar: 'header[role="banner"]',
  navLink: (label: string) => `nav a:has-text("${label}")`,
  searchInput: 'input[aria-label="Search"], input[type="search"]',
  userProfile: '[data-testid="user-profile"]',
  productCard: '[data-testid="product-card"]',
} as const
