import 'server-only'

import type { Payload } from 'payload'

import { SITE } from './site'

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** Plain, sober HTML layout shared by every e-mail. Content lines are escaped. */
export function emailLayout(title: string, paragraphs: string[], cta?: { href: string; label: string }) {
  const body = paragraphs.map((p) => `<p style="margin:0 0 16px">${escape(p)}</p>`).join('')
  const button = cta
    ? `<p style="margin:24px 0"><a href="${escape(cta.href)}" style="background:#23262b;color:#f7f4ee;padding:12px 20px;text-decoration:none;display:inline-block">${escape(cta.label)}</a></p>`
    : ''
  return `<!doctype html><html lang="fr"><body style="margin:0;background:#f7f4ee;font-family:Helvetica,Arial,sans-serif;color:#23262b">
<div style="max-width:560px;margin:0 auto;padding:32px 24px">
<p style="font-family:Georgia,serif;font-size:20px;letter-spacing:.08em;margin:0 0 24px">SOS <span style="color:#8e1b1f">SECOURS</span></p>
<h1 style="font-family:Georgia,serif;font-weight:normal;font-size:24px;margin:0 0 20px">${escape(title)}</h1>
${body}${button}
<hr style="border:0;border-top:1px solid #ded8cc;margin:32px 0 16px">
<p style="font-size:12px;color:#5a5e66;margin:0">${escape(SITE.name)} · ${escape(SITE.address.street)}, ${SITE.address.postcode} ${escape(SITE.address.city)} · ${escape(SITE.phone)}<br>
Prototype : e-mail de démonstration, capturé par le serveur de test.</p>
</div></body></html>`
}

export async function sendMail(
  payload: Payload,
  to: string,
  subject: string,
  title: string,
  paragraphs: string[],
  cta?: { href: string; label: string },
) {
  try {
    await payload.sendEmail({ to, subject, html: emailLayout(title, paragraphs, cta), text: [title, ...paragraphs, cta ? `${cta.label} : ${cta.href}` : ''].join('\n\n') })
  } catch (error) {
    // The request itself is saved; a mail failure must not lose it.
    payload.logger.error({ err: error, msg: `E-mail not sent: ${subject}` })
  }
}

/** Absolute URL for links in e-mails. */
export const absoluteUrl = (path: string, origin?: string | null) =>
  `${(process.env.SERVER_URL || origin || 'http://localhost:3200').replace(/\/$/, '')}${path}`
