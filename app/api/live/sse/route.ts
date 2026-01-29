import { NextResponse } from 'next/server'
import { subscribe } from '../../../../lib/pubsub'

export const dynamic = 'force-dynamic'

export async function GET() {
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder()

      const send = (data: any) => {
        try {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`))
        } catch (err) {
          console.error('SSE enqueue error', err)
        }
      }

      // subscribe to Redis channel
      const unsub = await subscribe((message: string) => {
        try {
          const parsed = JSON.parse(message)
          send(parsed)
        } catch (e) {
          send({ raw: message })
        }
      })

      // keep-alive
      const interval = setInterval(() => controller.enqueue(encoder.encode(':' + Array(2049).join(' ') + '\n')), 15000)

      controller.signal.addEventListener('abort', async () => {
        try { await unsub() } catch (e) { console.error(e) }
        clearInterval(interval)
      })
    }
  })

  return new Response(stream, {
    headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' }
  })
}
