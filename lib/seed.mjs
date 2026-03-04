/**
 * Seed script — loads initial products into Redis.
 * Run once:  node --env-file=.env.local lib/seed.mjs
 *
 * Requires Node 20.6+ for --env-file support, OR export REDIS_URL manually.
 */

import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

const INDEX_KEY = 'products:index';
const productKey = (slug) => `product:${slug}`;

const products = [
    {
        slug: 'oud-nobile',
        title: 'Oud Nobile',
        family: 'Odunlu və Ədviyyatlı',
        image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
        description:
            'Zəfəran və sidr ağacı ilə möhkəmləndirilmiş, dəri notları ilə tamamlanan hökmlü ud ətri. Cəsarətli və qalıcı.',
        notes: { top: ['Zəfəran', 'Berqamot', 'Hil'], heart: ['Ud', 'Qızılgül', 'Buxur'], base: ['Sidr', 'Dəri', 'Müşk'] },
        year: 2024,
        price: '280 AZN',
    },
    {
        slug: 'santal-blanc',
        title: 'Santal Blanc',
        family: 'Çiçəkli Müşk',
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop',
        description:
            'Ağ çiçəklər və təmiz müşkə bürünmüş kremvari səndəl ağacı. Gündüzdən gecəyə istifadə üçün eleqant və rahat.',
        notes: { top: ['İris', 'Pion', 'Süd Akordu'], heart: ['Səndəl ağacı', 'Jasmin', 'Bənövşə'], base: ['Ağ Müşk', 'Kaşmeran', 'Dəri Akordu'] },
        year: 2024,
        price: '240 AZN',
    },
    {
        slug: 'noir-intense',
        title: 'Noir Intense',
        family: 'Ənbər və Dəri',
        image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop',
        description:
            'Tüstü çalarlı tünd ənbər və zamşa dəri. Dərinlik və incəlik sevənlər üçün.',
        notes: { top: ['Qara İstiot', 'Lavanda', 'Berqamot'], heart: ['Dəri', 'Tütün', 'Paçuli'], base: ['Ənbər', 'Vanil', 'Tonka lobyası'] },
        year: 2023,
        price: null,
    },
];

console.log('🌱  Seeding products into Redis…\n');

let score = Date.now() - products.length * 1000; // spread scores by 1s each

for (const p of products) {
    score += 1000;
    const hash = {
        slug: p.slug,
        title: p.title,
        family: p.family,
        image: p.image,
        description: p.description,
        notes_top: JSON.stringify(p.notes.top ?? []),
        notes_heart: JSON.stringify(p.notes.heart ?? []),
        notes_base: JSON.stringify(p.notes.base ?? []),
        year: p.year != null ? String(p.year) : '',
        price: p.price ?? '',
    };

    await redis.hset(productKey(p.slug), hash);
    // NX = only add to sorted set if not already present (preserve order on re-seed)
    await redis.zadd(INDEX_KEY, 'NX', score, p.slug);
    console.log(`  ✓ ${p.title}`);
}

console.log('\n✅  Done!');
redis.disconnect();
