import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL);
async function run() {
    const slugs = await redis.zrange('products:index', 0, -1);
    for (const slug of slugs) {
        const hash = await redis.hgetall(`product:${slug}`);
        console.log(`Slug: ${slug}, Image Start: ${hash.image?.substring(0, 50)}`);
    }
    process.exit(0);
}
run();
