import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="productContent notFoundWrap">
        <h1 className="sectionTitle">Səhifə tapılmadı</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          Axtardığınız səhifə mövcud deyil və ya yeri dəyişdirilib.
        </p>
        <Link href="/" className="ctaLink">
          Ana səhifəyə qayıt
        </Link>
      </main>
      <Footer />
    </>
  );
}
