import redis from '@/lib/db';

export type Product = {
  slug: string;
  title: string;
  family: string;
  image: string;
  description: string;
  notes: {
    top?: string[];
    heart?: string[];
    base?: string[];
  };
  year?: number;
  price?: string;
};

// ------------------------------------------------------------------
// Redis key conventions
//   product:{slug}      → Hash  (all scalar fields + JSON notes)
//   products:index      → Sorted Set (score = insertion order / timestamp)
// ------------------------------------------------------------------

const INDEX_KEY = 'products:index';
const productKey = (slug: string) => `product:${slug}`;

// Serialize a Product into flat string fields for HSET
function toHash(p: Product): Record<string, string> {
  return {
    slug: p.slug,
    title: p.title,
    family: p.family,
    image: p.image,
    description: p.description,
    notes_top: JSON.stringify(p.notes.top ?? []),
    notes_heart: JSON.stringify(p.notes.heart ?? []),
    notes_base: JSON.stringify(p.notes.base ?? []),
    year: p.year != null ? String(p.year) : '',
    price: p.price != null ? p.price : '',
  };
}

// Deserialize flat hash fields back into a Product
function fromHash(h: Record<string, string>): Product {
  let image = h.image || '';
  // Defensive check against corrupted data
  if (image === '[object Object]') {
    image = '';
  }

  return {
    slug: h.slug,
    title: h.title,
    family: h.family,
    image: image,
    description: h.description,
    notes: {
      top: JSON.parse(h.notes_top || '[]'),
      heart: JSON.parse(h.notes_heart || '[]'),
      base: JSON.parse(h.notes_base || '[]'),
    },
    year: h.year ? parseInt(h.year, 10) : undefined,
    price: h.price || undefined,
  };
}

// ------------------------------------------------------------------
// Public API
// ------------------------------------------------------------------

export async function getAllProducts(): Promise<Product[]> {
  // Sorted set gives us slugs in insertion order (score = timestamp ms)
  const slugs = await redis.zrange(INDEX_KEY, 0, -1);
  if (!slugs.length) return [];

  const pipeline = redis.pipeline();
  for (const slug of slugs) {
    pipeline.hgetall(productKey(slug));
  }
  const results = await pipeline.exec();
  if (!results) return [];

  return results
    .map(([err, hash]) => {
      if (err || !hash) return null;
      return fromHash(hash as Record<string, string>);
    })
    .filter(Boolean) as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const hash = await redis.hgetall(productKey(slug));
  if (!hash || !hash.slug) return undefined;
  return fromHash(hash);
}

export async function getAllSlugs(): Promise<string[]> {
  return redis.zrange(INDEX_KEY, 0, -1);
}

// ------------------------------------------------------------------
// Write helpers (used by seed script)
// ------------------------------------------------------------------

export async function upsertProduct(p: Product, score?: number): Promise<void> {
  const s = score ?? Date.now();
  await redis.hset(productKey(p.slug), toHash(p));
  // GT ensures we only bump the score if the new value is larger (preserves old order on plain edits)
  await redis.zadd(INDEX_KEY, 'NX', s, p.slug);
}

export async function deleteProduct(slug: string): Promise<void> {
  await redis.del(productKey(slug));
  await redis.zrem(INDEX_KEY, slug);
}

export async function deleteProducts(slugs: string[]): Promise<void> {
  if (!slugs.length) return;
  const tasks: Promise<any>[] = [];
  for (const slug of slugs) {
    tasks.push(redis.del(productKey(slug)));
    tasks.push(redis.zrem(INDEX_KEY, slug));
  }
  await Promise.all(tasks);
}

export async function reorderProducts(slugs: string[]): Promise<void> {
  if (!slugs.length) return;
  const tasks: Promise<any>[] = [];
  slugs.forEach((slug, index) => {
    // using XX ensures it only updates score if the item already exists in the sorted set
    tasks.push(redis.zadd(INDEX_KEY, 'XX', index, slug));
  });
  await Promise.all(tasks);
}
