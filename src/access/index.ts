import type { Access } from 'payload'

/** Any logged-in back-office user. */
export const isStaff: Access = ({ req }) => Boolean(req.user)

/** Public read (catalogue, shop, references…). */
export const anyone: Access = () => true
