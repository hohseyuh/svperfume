import { getAllProducts } from '@/lib/products';
import GalleryClient from './GalleryClient';

export default async function Gallery() {
  const products = await getAllProducts();

  return (
    <>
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
      <GalleryClient initialProducts={products} />
    </>
  );
}
