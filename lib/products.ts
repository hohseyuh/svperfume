export type Product = {
  slug: string;
  title: string;
  family: string; // e.g. "Woody & Spicy"
  image: string;
  description: string;
  notes: {
    top?: string[];
    heart?: string[];
    base?: string[];
  };
  year?: number;
  price?: string; // e.g. "250 USD"
};

export const products: Product[] = [
  {
    slug: 'oud-nobile',
    title: 'Oud Nobile',
    family: 'Odunlu və Ədviyyatlı',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
    description:
      'Zəfəran və sidr ağacı ilə möhkəmləndirilmiş, dəri notları ilə tamamlanan hökmlü ud ətri. Cəsarətli və qalıcı.',
    notes: {
      top: ['Zəfəran', 'Berqamot', 'Hil'],
      heart: ['Ud', 'Qızılgül', 'Buxur'],
      base: ['Sidr', 'Dəri', 'Müşk'],
    },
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
    notes: {
      top: ['İris', 'Pion', 'Süd Akordu'],
      heart: ['Səndəl ağacı', 'Jasmin', 'Bənövşə'],
      base: ['Ağ Müşk', 'Kaşmeran', 'Dəri Akordu'],
    },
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
    notes: {
      top: ['Qara İstiot', 'Lavanda', 'Berqamot'],
      heart: ['Dəri', 'Tütün', 'Paçuli'],
      base: ['Ənbər', 'Vanil', 'Tonka lobyası'],
    },
    year: 2023,
    // price: '300 AZN' // Example of optional: not showing for this one yet, or can add.
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return products.map((p) => p.slug);
}
