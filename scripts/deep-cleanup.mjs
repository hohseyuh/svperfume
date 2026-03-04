import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL);
async function run() {
    const keys = await redis.keys('product:*');
    console.log(`Found ${keys.length} product keys. Checking for corruption...`);
    for (const key of keys) {
        const image = await redis.hget(key, 'image');
        // Check for [object Object] as a string, OR anything that's not a valid URL/data URI
        if (image === '[object Object]' || (image && !image.startsWith('http') && !image.startsWith('data:') && !image.startsWith('/'))) {
            await redis.hset(key, 'image', '');
            console.log(`  ✓ Fixed image for ${key}: was "${image?.substring(0, 30)}..."`);
        }
    }
    console.log('Final check complete.');
    process.exit(0);
}
run();
