import { expect, test } from '@playwright/test'

import { DEMO_EVALUATION_TOKEN } from '../../src/lib/demo'
import { expectMail } from '../helpers/mailpit'

/**
 * The demo scenario of CLAUDE.md §10, end to end:
 * home → course page → registration → evaluation by link → rating updated → dashboard → shop quote cart.
 * Runs once (desktop) because the demo evaluation link is single-use; global setup reseeds the data.
 */
test.describe('Demo scenario', () => {
  test.describe.configure({ mode: 'serial' })
  test.skip(!!process.env.E2E_BASE_URL && !process.env.E2E_DEMO, 'Uses up the demo link: reseed the target, then set E2E_DEMO=1')

  const run = Date.now()
  const contactEmail = `demo-${run}@exemple.test`
  const company = `Maison Démo ${run} (fictive)`

  test('full journey', async ({ page }) => {
    test.skip(test.info().project.name !== 'desktop', 'Stateful scenario: desktop only')
    test.setTimeout(120_000)

    // 1. Home → featured course
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Apprendre les gestes qui sauvent')
    await page.getByRole('link', { name: /Sauveteur Secouriste du Travail/ }).first().click()
    await expect(page).toHaveURL(/\/formations\/sst-sauveteur-secouriste-du-travail$/)
    await expect(page.getByTestId('qualiopi-fields')).toContainText('Accessibilité handicap')
    const before = Number(await page.getByTestId('rating-responses').textContent())

    // 2. Registration
    await page.getByRole('link', { name: 'S’inscrire' }).first().click()
    await expect(page).toHaveURL(/\/inscription\?session=\d+/)
    await page.locator('input[name="participantName"]').first().fill('Alex Démo')
    await page.locator('input[name="participantEmail"]').first().fill(`participant-${run}@exemple.test`)
    await page.getByLabel(/^Entreprise/).fill(company)
    await page.getByLabel(/Nom et prénom du contact/).fill('Claire Démo')
    await page.locator("#f-email").fill(contactEmail)
    // Server-side validation: submitting without the terms is refused
    await page.getByRole('button', { name: 'Confirmer l’inscription' }).click()
    await expect(page.getByRole('alert').filter({ hasText: 'Certains champs' })).toContainText('conditions générales')
    await page.getByLabel(/J’accepte les conditions générales/).check()
    await page.getByRole('button', { name: 'Confirmer l’inscription' }).click()
    await expect(page.getByTestId('form-success')).toContainText('Inscription enregistrée')
    await expectMail(contactEmail, 'Inscription enregistrée')

    // 3. Evaluation through the unique link, then the rating is updated
    await page.goto(`/evaluation/${DEMO_EVALUATION_TOKEN}`)
    for (const name of ['trainer', 'content', 'means']) await page.locator(`input[name="${name}"][value="5"]`).check({ force: true })
    await page.getByRole('button', { name: 'Envoyer mon évaluation' }).click()
    await expect(page.getByTestId('evaluation-success')).toBeVisible()
    await page.goto('/formations/sst-sauveteur-secouriste-du-travail')
    await expect(page.getByTestId('rating-responses')).toHaveText(String(before + 1))
    // Single use
    await page.goto(`/evaluation/${DEMO_EVALUATION_TOKEN}`)
    await expect(page.getByTestId('evaluation-used')).toBeVisible()

    // 4. Dashboard (protected)
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/\/admin\/login/)
    await page.fill('#field-email', process.env.SEED_ADMIN_EMAIL!)
    await page.fill('#field-password', process.env.SEED_ADMIN_PASSWORD!)
    await page.click('button[type="submit"]')
    await page.waitForURL(/\/dashboard/)
    await expect(page.getByTestId('registrations-table')).toContainText(company)
    const csv = await page.request.get('/dashboard/export/inscriptions.csv')
    expect(csv.status()).toBe(200)
    expect(await csv.text()).toContain(company)

    // 5. Shop: quote cart
    await page.goto('/boutique/resqme')
    await expect(page.getByText('8,33 € HT')).toBeVisible()
    await page.getByRole('button', { name: 'Ajouter au panier de devis' }).click()
    await page.getByRole('link', { name: 'Voir le panier de devis' }).click()
    await expect(page.getByTestId('cart-lines')).toContainText('Resqme')
    await page.getByLabel(/^Entreprise/).fill(company)
    await page.getByLabel(/^Nom et prénom/).fill('Claire Démo')
    await page.locator("#f-email").fill(contactEmail)
    await page.getByLabel(/établir mon devis/).check()
    await page.getByRole('button', { name: 'Envoyer la demande de devis' }).click()
    await expect(page.getByTestId('form-success')).toBeVisible()
    await expectMail(contactEmail, 'demande de devis matériel')
  })
})

test('dashboard and exports are protected', async ({ request }) => {
  const res = await request.get('/dashboard/export/devis.csv')
  expect(res.status()).toBe(401)
})
