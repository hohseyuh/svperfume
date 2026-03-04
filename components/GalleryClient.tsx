'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/products';

interface GalleryClientProps {
    initialProducts: Product[];
}

export default function GalleryClient({ initialProducts }: GalleryClientProps) {
    const ITEMS_PER_BATCH = 12; // Roughly 3 rows on most screens
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_BATCH);

    const visibleProducts = initialProducts.slice(0, visibleCount);
    const hasMore = visibleCount < initialProducts.length;

    const handleViewMore = () => {
        setVisibleCount(prev => prev + ITEMS_PER_BATCH);
    };

    return (
        <>
            <section className="gallery">
                {visibleProducts.map((product) => (
                    <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        className="perfumeItem perfumeItemLink"
                    >
                        <div className="perfumeImgContainer">
                            <Image
                                src={`/api/products/${product.slug}/image`}
                                alt={product.title}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                                className="object-cover"
                                priority={false}
                            />
                        </div>
                        <div className="itemDetails">
                            <h3>{product.title}</h3>
                            <p>{product.family}</p>
                            {product.price && <p className="itemPrice">{product.price}</p>}
                            <span className="viewDetail">Ətraflı bax</span>
                        </div>
                    </Link>
                ))}
            </section>

            {hasMore && (
                <div className="viewMoreContainer">
                    <button onClick={handleViewMore} className="viewMoreBtn">
                        Daha çox gör
                        <span className="viewMoreIcon">↓</span>
                    </button>
                </div>
            )}
        </>
    );
}
