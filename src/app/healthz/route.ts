import configPromise from '@payload-config'
import { getPayload } from 'payload'

export const dynamic = 'force-dynamic'

// Used by the Docker healthcheck: OK only when Payload has connected to the database.
export const GET = async () => {
  try {
    const payload = await getPayload({ config: configPromise })
    await payload.count({ collection: 'users' })
    return Response.json({ status: 'ok' })
  } catch {
    return Response.json({ status: 'error' }, { status: 503 })
  }
}
