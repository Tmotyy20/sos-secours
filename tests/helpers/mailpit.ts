import { expect } from '@playwright/test'

const MAILPIT = process.env.MAILPIT_URL || 'http://localhost:8025/mail'

type Message = { Subject: string; To: { Address: string }[] }

/** Waits until Mailpit has captured an e-mail for `to` whose subject contains `subject`. */
export async function expectMail(to: string, subject: string) {
  await expect
    .poll(
      async () => {
        const res = await fetch(`${MAILPIT}/api/v1/search?query=${encodeURIComponent(`to:"${to}"`)}`)
        if (!res.ok) return []
        const data = (await res.json()) as { messages: Message[] }
        return data.messages.map((m) => m.Subject)
      },
      { timeout: 15_000, message: `e-mail "${subject}" to ${to}` },
    )
    .toContainEqual(expect.stringContaining(subject))
}
