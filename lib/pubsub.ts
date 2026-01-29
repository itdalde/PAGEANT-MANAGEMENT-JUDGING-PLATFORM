import { getRedisClient, getRedisSubscriber } from './redis'

const CHANNEL = 'pageant:live'

export async function publish(payload: any) {
  const client = getRedisClient()
  try {
    await client.publish(CHANNEL, JSON.stringify(payload))
  } catch (err) {
    console.error('publish error', err)
  }
}

export async function subscribe(handler: (msg: string) => void) {
  const sub = getRedisSubscriber()
  await sub.subscribe(CHANNEL, (message) => {
    handler(message)
  })
  return async () => {
    try {
      await sub.unsubscribe(CHANNEL)
    } catch (err) {
      console.error('unsubscribe error', err)
    }
  }
}
