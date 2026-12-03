import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { fr } from '@payloadcms/translations/languages/fr'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { ContactMessages } from './collections/ContactMessages'
import { Courses } from './collections/Courses'
import { Evaluations } from './collections/Evaluations'
import { Media } from './collections/Media'
import { Products } from './collections/Products'
import { QuoteRequests } from './collections/QuoteRequests'
import { References } from './collections/References'
import { Registrations } from './collections/Registrations'
import { Sectors } from './collections/Sectors'
import { Sessions } from './collections/Sessions'
import { Users } from './collections/Users'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

if (!process.env.PAYLOAD_SECRET) {
  throw new Error('PAYLOAD_SECRET is not set')
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · SOS SECOURS',
    },
    dateFormat: 'dd/MM/yyyy HH:mm',
  },
  i18n: {
    supportedLanguages: { fr },
    fallbackLanguage: 'fr',
  },
  collections: [
    Courses,
    Sessions,
    Sectors,
    Registrations,
    QuoteRequests,
    ContactMessages,
    Evaluations,
    Products,
    References,
    Media,
    Users,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET,
  serverURL: process.env.SERVER_URL || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    // Schema is pushed automatically in development; production runs these migrations on boot.
    prodMigrations: migrations,
  }),
  // All outgoing e-mail goes to the test SMTP server (Mailpit) during the POC.
  email: nodemailerAdapter({
    // No SMTP server exists at build time; delivery failures surface at send time instead.
    skipVerify: true,
    defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || 'no-reply@sos-secours.test',
    defaultFromName: 'SOS SECOURS (démo)',
    transportOptions: {
      host: process.env.SMTP_HOST || '127.0.0.1',
      port: Number(process.env.SMTP_PORT || 1025),
      secure: false,
      ignoreTLS: true,
    },
  }),
  sharp,
  plugins: [],
})
