import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL);
async function run() {
    const slugs = await redis.zrange('products:index', 0, -1);
    console.log('Cleaning up corrupted image fields...');
    for (const slug of slugs) {
        const key = `product:${slug}`;
        const image = await redis.hget(key, 'image');
        if (image === '[object Object]') {
            await redis.hset(key, 'image', '');
            console.log(`  ✓ Cleared image for ${slug}`);
        }
    }
    console.log('Cleanup complete. Please re-import your Excel file to restore images.');
    process.exit(0);
}
run();
