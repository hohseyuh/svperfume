import Redis from 'ioredis';

if (!process.env.REDIS_URL) {
    throw new Error('Missing REDIS_URL environment variable');
}

// Re-use a single client across hot-reloads in dev (Next.js module cache trick)
const globalForRedis = global as typeof global & { redis?: Redis };

const redis =
    globalForRedis.redis ??
    new Redis(process.env.REDIS_URL, {
        // RedisLabs / Redis Cloud works fine over TLS on rediss:// URLs;
        // for plain redis:// no extra config needed.
        lazyConnect: false,
        maxRetriesPerRequest: 3,
    });

if (process.env.NODE_ENV !== 'production') {
    globalForRedis.redis = redis;
}

export default redis;
