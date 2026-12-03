import { expect, test, type Page } from '@playwright/test'

import { login } from '../helpers/login'
import { cleanupTestUser, seedTestUser, testUser } from '../helpers/seedUser'

test.describe('Back-office', () => {
  test.describe.configure({ mode: 'serial' })
  let page: Page

  test.beforeAll(async ({ browser }) => {
    await seedTestUser()
    page = await (await browser.newContext()).newPage()
    await login({ page, user: testUser })
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('shows the dashboard in French', async () => {
    await page.goto('/admin')
    await expect(page.locator('span[title="Tableau de bord"]').first()).toBeVisible()
  })

  test('opens the user creation form', async () => {
    await page.goto('/admin/collections/users/create')
    await expect(page.locator('input[name="email"]')).toBeVisible()
  })
})
