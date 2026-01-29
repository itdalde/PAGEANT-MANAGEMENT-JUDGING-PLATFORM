export function renderOtpEmail(code: string) {
  const subject = 'Your verification code'
  const text = `Your verification code is ${code}. It expires in 10 minutes.`
  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;color:#111">
    <h2 style="color:#0b1220">Your verification code</h2>
    <p>Your verification code is <strong style="font-size:18px">${code}</strong>.</p>
    <p>This code expires in 10 minutes. If you did not request this, please ignore this email.</p>
    <hr/>
    <p style="font-size:12px;color:#666">Pageant Management Platform</p>
  </div>
`
  return { subject, text, html }
}
