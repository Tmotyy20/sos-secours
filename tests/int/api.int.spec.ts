import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'

let payload: Payload

describe('Payload', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  it('connects to the database and queries users', async () => {
    const users = await payload.find({ collection: 'users', limit: 1 })
    expect(users.docs).toBeInstanceOf(Array)
  })

  it('uses French as the back-office language', () => {
    expect(payload.config.i18n.fallbackLanguage).toBe('fr')
  })
})
