import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { createProductAction } from '@/lib/productActions';
import ProductForm from '@/components/admin/ProductForm';

export default async function NewProductPage() {
    await requireAdmin();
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
                        <h1 className="adminPageTitle">Yeni Məhsul</h1>
                    </div>
                </div>
                <ProductForm action={createProductAction} />
            </main>
        </div>
    );
}
