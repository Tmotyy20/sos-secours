import { execSync } from 'node:child_process'

/** Local runs start from a fresh demo dataset (the demo evaluation link is single-use). */
export default function globalSetup() {
  if (process.env.E2E_BASE_URL) return
  execSync('pnpm seed', { stdio: 'inherit' })
}
