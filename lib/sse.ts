import { NextResponse } from 'next/server'

export function sseStream(init?: (send: (ev: string, data: any) => void) => void) {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder()
      const send = (ev: string, data: any) => {
        controller.enqueue(encoder.encode(`event: ${ev}\ndata: ${JSON.stringify(data)}\n\n`))
      }
      if (init) init(send)
    }
  })

  return new Response(stream, {
    status: 200,
    headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' }
  })
}
