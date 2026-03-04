import Link from 'next/link';
import { requireAdmin, logoutAction } from '@/lib/auth';
import { getAllProducts } from '@/lib/products';
import DeleteProductBtn from '@/components/admin/DeleteProductBtn';
import ExcelUploadBtn from '@/components/admin/ExcelUploadBtn';
import ProductTableClient from '@/components/admin/ProductTableClient';

export default async function AdminDashboard() {
    await requireAdmin();
    const products = await getAllProducts();

    return (
        <div className="adminLayout">
            {/* Sidebar */}
            <aside className="adminSidebar">
                <div className="adminSidebarLogo">SV</div>
                <nav className="adminNav">
                    <Link href="/admin/dashboard" className="adminNavItem adminNavItemActive">
                        Məhsullar
                    </Link>
                    <Link href="/" className="adminNavItem" target="_blank">
                        Saytı Aç ↗
                    </Link>
                </nav>
                <form action={logoutAction} className="adminSidebarFooter">
                    <button type="submit" className="adminNavItem adminNavLogout">
                        Çıxış
                    </button>
                </form>
            </aside>

            {/* Main */}
            <main className="adminMain">
                <div className="adminHeader">
                    <div>
                        <h1 className="adminPageTitle">Məhsullar</h1>
                        <p className="adminPageSub">{products.length} məhsul Redis-də saxlanılır</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <ExcelUploadBtn />
                        <Link href="/admin/products/new" className="adminBtn adminBtnPrimary">
                            + Yeni Məhsul
                        </Link>
                    </div>
                </div>

                {products.length === 0 ? (
                    <div className="adminEmpty">
                        <p>Hələ heç bir məhsul yoxdur.</p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
                            <ExcelUploadBtn />
                            <Link href="/admin/products/new" className="adminBtn adminBtnPrimary">
                                İlk məhsulu əlavə et
                            </Link>
                        </div>
                    </div>
                ) : (
                    <ProductTableClient initialProducts={products} />
                )}
            </main>
        </div>
    );
}
