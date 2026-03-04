import { notFound } from 'next/navigation';
import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { getProductBySlug } from '@/lib/products';
import { updateProductAction } from '@/lib/productActions';
import ProductForm from '@/components/admin/ProductForm';

type Props = { params: Promise<{ slug: string }> };

export default async function EditProductPage({ params }: Props) {
    await requireAdmin();
    const { slug } = await params;
    const product = await getProductBySlug(slug);
    if (!product) notFound();

    return (
        <div className="adminLayout">
            <aside className="adminSidebar">
                <div className="adminSidebarLogo">SV</div>
                <nav className="adminNav">
                    <Link href="/admin/dashboard" className="adminNavItem">Məhsullar</Link>
                    <Link href="/" className="adminNavItem" target="_blank">Saytı Aç ↗</Link>
                </nav>
            </aside>
            <main className="adminMain">
                <div className="adminHeader">
                    <div>
                        <Link href="/admin/dashboard" className="adminBackLink">← Geri</Link>
                        <h1 className="adminPageTitle">Düzəliş: {product.title}</h1>
                    </div>
                </div>
                <ProductForm action={updateProductAction} product={product} isEdit />
            </main>
        </div>
    );
}
