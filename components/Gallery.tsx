import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { products } from '@/lib/products';

export default function Gallery() {
  return (
    <Reveal>
      <h2 className="sectionTitle" id="collection">
        Kolleksiya
      </h2>
      <span className="sectionTitleAccent" aria-hidden />
      <div className="collectionIntro">
        <p>
          Müstəsna ətirlərdən ibarət xüsusi seçim. Hər bir ətir xarakteri,
          sənətkarlığı və təsiri üçün seçilmişdir.
        </p>
      </div>
      <section className="gallery">
        {products.map((product) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            className="perfumeItem perfumeItemLink"
          >
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="itemDetails">
              <h3>{product.title}</h3>
              <p>{product.family}</p>
              {product.price && <p className="itemPrice">{product.price}</p>}
              <span className="viewDetail">Ətraflı bax</span>
            </div>
          </Link>
        ))}
      </section>
    </Reveal>
  );
}
