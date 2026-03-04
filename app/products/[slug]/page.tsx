import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import { getProductBySlug, getAllSlugs } from '@/lib/products';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Product | SV PERFUME' };
  return {
    title: `${product.title} | SV PERFUME`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const { notes } = product;
  const hasNotes = notes.top?.length || notes.heart?.length || notes.base?.length;

  return (
    <>
      <Nav />
      <main className="productPageSimple">
        <div className="productContainer">
          <Link href="/#collection" className="backLinkSimple">
            ← Kolleksiya
          </Link>

          <div className="productGridSimple">
            <div className="productImageWrapperSimple">
              <Image
                src={`/api/products/${product.slug}/image`}
                alt={product.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="productImageSimple"
              />
            </div>

            <div className="productContentSimple">
              <div className="productHeaderSimple">
                <span className="productFamilySimple">{product.family}</span>
                <h1 className="productTitleSimple">{product.title}</h1>
                {product.year && (
                  <span className="productYearSimple">{product.year}</span>
                )}
                {product.price && (
                  <span className="productPriceSimple">{product.price}</span>
                )}
              </div>

              <p className="productDescriptionSimple">{product.description}</p>

              {hasNotes && (
                <div className="productNotesSimple">
                  {notes.top && notes.top.length > 0 && (
                    <div className="noteGroup">
                      <span className="noteLabel">Üst:</span>
                      <span className="noteList">{notes.top.join(', ')}</span>
                    </div>
                  )}
                  {notes.heart && notes.heart.length > 0 && (
                    <div className="noteGroup">
                      <span className="noteLabel">Ürək:</span>
                      <span className="noteList">{notes.heart.join(', ')}</span>
                    </div>
                  )}
                  {notes.base && notes.base.length > 0 && (
                    <div className="noteGroup">
                      <span className="noteLabel">Baza:</span>
                      <span className="noteList">{notes.base.join(', ')}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="productCtaSimple">
                <Link href="/#contact" className="ctaButton">
                  Əlaqə saxlayın
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
