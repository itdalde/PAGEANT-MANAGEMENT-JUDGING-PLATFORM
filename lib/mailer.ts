import sgMail from '@sendgrid/mail'
import { renderOtpEmail } from './emailTemplates'

if (process.env.SENDGRID_API_KEY) sgMail.setApiKey(process.env.SENDGRID_API_KEY)

export async function sendOtpEmail(to: string, code: string) {
  const from = process.env.MAIL_FROM || 'no-reply@example.com'
  const { subject, text, html } = renderOtpEmail(code)
  try {
    await sgMail.send({ to, from, subject, text, html })
    return { ok: true }
  } catch (err) {
    console.error('sendOtpEmail error', err)
    return { ok: false, error: String(err) }
  }
}
