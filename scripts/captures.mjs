/**
 * Full-page screenshots of the main pages, on a phone and a desktop.
 * Usage: node scripts/captures.mjs [baseURL] [outDir] [page names...]
 * Behind Caddy, BASIC_AUTH_USER / BASIC_AUTH_PASSWORD are read from the environment.
 * The dashboard capture logs in with SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD: run with `node --env-file=.env`.
 * Run `pnpm seed` first so the demo evaluation link is still unused.
 */
import { chromium, devices } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const base = process.argv[2] || 'http://localhost:3200'
const out = process.argv[3] || 'docs/captures'
const only = process.argv.slice(4)

export const PAGES = [
  ['accueil', '/'],
  ['accueil-direction-a', '/directions/a'],
  ['accueil-direction-b', '/directions/b'],
  ['accueil-direction-c', '/directions/c'],
  ['catalogue', '/formations'],
  ['fiche-formation', '/formations/sst-sauveteur-secouriste-du-travail'],
  ['inscription', '/formations/sst-sauveteur-secouriste-du-travail/inscription'],
  ['sur-mesure', '/sur-mesure'],
  ['secteur-luxe', '/secteurs/luxe'],
  ['secteur-btp', '/secteurs/btp'],
  ['references', '/references'],
  ['qualite', '/qualite'],
  ['boutique', '/boutique'],
  ['fiche-produit', '/boutique/resqme'],
  ['panier-devis', '/boutique/panier'],
  ['devis', '/devis'],
  ['contact', '/contact'],
  ['evaluation', '/evaluation/demo-sst-7c41e9a2b85f'],
  ['mentions-legales', '/informations/mentions-legales'],
  ['dashboard', '/dashboard'],
]

/** Steps run before some captures (fill the quote cart, log in). */
const PREPARE = {
  'panier-devis': async (page) => {
    for (const slug of ['resqme', 'defibrillateur-defibtech-lifeline']) {
      const res = await page.goto(base + '/boutique/' + slug)
      if (res?.ok()) await page.getByRole('button', { name: 'Ajouter au panier de devis' }).click()
    }
  },
  dashboard: async (page) => {
    const res = await page.request.post(base + '/api/users/login', {
      data: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD },
    })
    if (!res.ok()) throw new Error(`Dashboard login failed (${res.status()}): set SEED_ADMIN_* (node --env-file=.env)`)
  },
}

mkdirSync(out, { recursive: true })
const auth = process.env.BASIC_AUTH_PASSWORD && !base.includes(':3200')
  ? { username: process.env.BASIC_AUTH_USER, password: process.env.BASIC_AUTH_PASSWORD }
  : undefined

const browser = await chromium.launch()
const profiles = [
  ['mobile', { ...devices['iPhone 13'] }],
  ['desktop', { viewport: { width: 1440, height: 900 } }],
]
for (const [profile, options] of profiles) {
  const context = await browser.newContext({ ...options, httpCredentials: auth, reducedMotion: 'reduce' })
  const page = await context.newPage()
  for (const [name, path] of PAGES) {
    if (only.length && !only.includes(name)) continue
    await PREPARE[name]?.(page)
    await page.goto(base + path, { waitUntil: 'networkidle' })
    await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `${out}/${name}-${profile}.png`, fullPage: true })
    console.log(`${out}/${name}-${profile}.png`)
  }
  await context.close()
}
await browser.close()
