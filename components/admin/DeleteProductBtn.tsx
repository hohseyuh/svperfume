'use client';

import { useTransition } from 'react';
import { deleteProductAction } from '@/lib/productActions';

type Props = {
    slug: string;
    title: string;
    onDelete?: (slug: string) => void;
};

export default function DeleteProductBtn({ slug, title, onDelete }: Props) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (window.confirm(`"${title}" məhsulunu silmək istədiyinizə əminsiniz?`)) {
            if (onDelete) {
                onDelete(slug);
            } else {
                startTransition(async () => {
                    const formData = new FormData();
                    formData.append('slug', slug);
                    await deleteProductAction(formData);
                });
            }
        }
    };

    return (
        <button
            type="button"
            className="adminActionBtn adminActionDelete"
            onClick={handleDelete}
            disabled={isPending}
            style={{ opacity: isPending ? 0.5 : 1 }}
        >
            {isPending ? 'Silinir...' : 'Sil'}
        </button>
    );
}
