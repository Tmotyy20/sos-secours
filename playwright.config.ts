import { defineConfig, devices } from '@playwright/test'
import 'dotenv/config'

const baseURL = process.env.E2E_BASE_URL || 'http://localhost:3200'

/**
 * Every lot is checked on a phone and on a desktop (CLAUDE.md §10).
 */
export default defineConfig({
  testDir: './tests/e2e',
  globalSetup: './tests/e2e/global-setup.ts',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL,
    // Behind Caddy (Docker stack / VPS), authenticate with the POC access password.
    httpCredentials:
      process.env.E2E_BASE_URL && process.env.BASIC_AUTH_PASSWORD
        ? { username: process.env.BASIC_AUTH_USER || '', password: process.env.BASIC_AUTH_PASSWORD }
        : undefined,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'pnpm dev',
        reuseExistingServer: true,
        url: baseURL,
        timeout: 180_000,
      },
})
