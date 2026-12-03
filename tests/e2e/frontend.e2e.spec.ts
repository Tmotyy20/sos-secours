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

  const PAGES = [
    '/', '/formations', '/formations/sst-sauveteur-secouriste-du-travail', '/formations/sst-sauveteur-secouriste-du-travail/inscription',
    '/sur-mesure', '/secteurs/luxe', '/secteurs/btp', '/references', '/qualite', '/contact', '/devis',
    '/boutique', '/boutique/resqme', '/boutique/panier', '/informations/mentions-legales', '/directions/a', '/directions/b', '/directions/c',
  ]
  for (const path of PAGES) {
    test(`renders ${path} without horizontal scroll`, async ({ page }) => {
      const res = await page.goto(path)
      expect(res?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow).toBeLessThanOrEqual(0)
    })
  }

  test('course page shows every Qualiopi field', async ({ page }) => {
    await page.goto('/formations/sst-sauveteur-secouriste-du-travail')
    const fields = page.getByTestId('qualiopi-fields')
    for (const label of ['Prérequis', 'Type de reconnaissance', 'Durée', 'Modalités pédagogiques', 'Méthodes mobilisées', 'Modalités de financement', 'Délais d’accès', 'Tarifs', 'Contacts', 'Modalités d’évaluation', 'Accessibilité handicap']) {
      await expect(fields).toContainText(label)
    }
    await expect(page.getByRole('heading', { name: /Objectifs/ })).toBeVisible()
    await expect(page.getByTestId('rating-responses')).toBeVisible()
  })

  test('catalogue filters narrow the list', async ({ page }) => {
    await page.goto('/formations')
    const all = Number(await page.getByTestId('course-count').getAttribute('data-count'))
    await page.goto('/formations?theme=electrique')
    const electric = Number(await page.getByTestId('course-count').getAttribute('data-count'))
    expect(all).toBeGreaterThanOrEqual(8)
    expect(electric).toBeGreaterThan(0)
    expect(electric).toBeLessThan(all)
  })

  test('shop shows a price only when known', async ({ page }) => {
    await page.goto('/boutique')
    await expect(page.getByText('Sur devis').first()).toBeVisible()
    await expect(page.getByText('8,33 € HT').first()).toBeVisible()
  })

  test('references list the 20 organisations as text', async ({ page }) => {
    await page.goto('/references')
    await expect(page.getByTestId('references-list').locator('li')).toHaveCount(20)
  })

  test('health endpoint reports the database as reachable', async ({ request }) => {
    const res = await request.get('/healthz')
    expect(res.status()).toBe(200)
    expect(await res.json()).toEqual({ status: 'ok' })
  })
})
