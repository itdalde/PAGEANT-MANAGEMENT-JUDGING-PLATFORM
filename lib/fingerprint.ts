export async function generateFingerprint(): Promise<string> {
  try {
    const data = `${navigator.userAgent}|${screen.width}x${screen.height}|${navigator.language}|${Intl.DateTimeFormat().resolvedOptions().timeZone}`
    const enc = new TextEncoder().encode(data)
    const hashBuffer = await crypto.subtle.digest('SHA-256', enc)
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    const hashHex = hashArray.map(b => b.toString(16).padStart(2,'0')).join('')
    return hashHex
  } catch (err) {
    // fallback
    return btoa(Math.random().toString()).slice(0,32)
  }
}
