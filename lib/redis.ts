import { createClient } from 'redis'

let client: ReturnType<typeof createClient> | undefined
let subscriber: ReturnType<typeof createClient> | undefined

export function getRedisClient() {
  if (client) return client
  client = createClient({ url: process.env.REDIS_URL })
  client.on('error', (err) => console.error('Redis Client Error', err))
  // connect lazily
  if (process.env.NODE_ENV !== 'test') client.connect().catch(e => console.error('Redis connect error', e))
  return client
}

export function getRedisSubscriber() {
  if (subscriber) return subscriber
  subscriber = createClient({ url: process.env.REDIS_URL })
  subscriber.on('error', (err) => console.error('Redis Subscriber Error', err))
  subscriber.connect().catch(e => console.error('Redis subscribe error', e))
  return subscriber
}
