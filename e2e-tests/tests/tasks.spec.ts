import { test, expect } from '@playwright/test'

test.describe('Task Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/kanban')
  })

  test('displays kanban board with columns', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Kanban Board' })).toBeVisible()
    await expect(page.getByText('Todo')).toBeVisible()
    await expect(page.getByText('In Progress')).toBeVisible()
    await expect(page.getByText('Done')).toBeVisible()
  })

  test('can add new task', async ({ page }) => {
    await page.click('text=Add Task')
    await expect(page.getByRole('heading', { name: 'Add Task' })).toBeVisible()
    await page.fill('#task-title', 'E2E Test Task')
    await page.fill('#task-desc', 'Created by Playwright')
    await page.click('button[type="submit"]')
    await expect(page.getByText('E2E Test Task')).toBeVisible()
  })

  test('can search tasks', async ({ page }) => {
    await page.fill('input[placeholder="Search tasks..."]', 'Design')
    await expect(page.getByText('Design mockups')).toBeVisible()
  })

  test('search with no results', async ({ page }) => {
    await page.fill('input[placeholder="Search tasks..."]', 'xyznonexistent')
    await expect(page.getByText('Design mockups')).not.toBeVisible()
  })

  test('dashboard shows task cards', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page.getByText('Implement user authentication')).toBeVisible()
    await expect(page.getByText('Total Tasks')).toBeVisible()
  })
})
