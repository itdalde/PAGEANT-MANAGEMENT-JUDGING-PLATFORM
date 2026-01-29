import crypto from 'crypto'

export function getClientIp(req: Request) {
  // Try common forwarded headers
  // Note: behind a proxy (Vercel/NGINX), you may use x-forwarded-for
  // Using Request headers in Next.js route
  // @ts-ignore
  const fwd = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || ''
  const ip = fwd.split(',')[0].trim() || 'anon'
  return ip
}

export function hashIp(ip: string) {
  return crypto.createHash('sha256').update(ip).digest('hex')
}
