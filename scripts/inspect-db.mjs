import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL);
async function run() {
    const keys = await redis.keys('product:*');
    for (const key of keys) {
        const raw = await redis.hgetall(key);
        console.log(`Key: ${key}`);
        console.log(`  image: "${raw.image}" (type: ${typeof raw.image})`);
    }
    process.exit(0);
}
run();
