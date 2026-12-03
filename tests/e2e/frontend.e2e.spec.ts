import { expect, test } from '@playwright/test'

test.describe('Public site', () => {
  test('home page renders in French with the demo notice', async ({ page }) => {
    const response = await page.goto('/')
    expect(response?.status()).toBe(200)

    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await expect(page).toHaveTitle(/SOS SECOURS/)
    await expect(page.getByRole('note')).toContainText('Données de démonstration')
    await expect(page.locator('h1')).toBeVisible()
  })

  test('is never indexed', async ({ page, request }) => {
    const response = await page.goto('/')
    expect(response?.headers()['x-robots-tag']).toContain('noindex')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)

    const robots = await request.get('/robots.txt')
    expect(await robots.text()).toMatch(/Disallow: \//)
  })

  test('has no horizontal scroll', async ({ page }) => {
    await page.goto('/')
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('health endpoint reports the database as reachable', async ({ request }) => {
    const res = await request.get('/healthz')
    expect(res.status()).toBe(200)
    expect(await res.json()).toEqual({ status: 'ok' })
  })
})
