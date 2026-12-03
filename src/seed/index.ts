/**
 * Recreates the POC demo data (CLAUDE.md §7). Run with `pnpm seed`.
 * Lot 1: only the back-office admin account. Demo content is added in later lots.
 */
import configPromise from '@payload-config'
import { getPayload } from 'payload'

const email = process.env.SEED_ADMIN_EMAIL
const password = process.env.SEED_ADMIN_PASSWORD

if (!email || !password) {
  throw new Error('SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set')
}

const payload = await getPayload({ config: configPromise })

const existing = await payload.find({
  collection: 'users',
  where: { email: { equals: email } },
  limit: 1,
})

if (existing.docs.length === 0) {
  await payload.create({ collection: 'users', data: { email, password } })
  payload.logger.info(`Seed: admin account created (${email})`)
} else {
  payload.logger.info(`Seed: admin account already exists (${email})`)
}

process.exit(0)
