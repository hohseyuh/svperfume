'use client';

import { useState, useTransition, useEffect } from 'react';
import Link from 'next/link';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Product } from '@/lib/products';
import { deleteProductsAction, reorderProductsAction } from '@/lib/productActions';
import DeleteProductBtn from '@/components/admin/DeleteProductBtn';

interface SortableRowProps {
    product: Product;
    isSelected: boolean;
    onToggleSelect: (slug: string) => void;
    onDelete: (slug: string) => void;
}

function SortableRow({ product, isSelected, onToggleSelect, onDelete }: SortableRowProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: product.slug });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="adminTableRow">
            <div className="adminTableCell" style={{ width: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <button {...attributes} {...listeners} style={{ cursor: 'grab', background: 'transparent', border: 'none', color: '#888' }} title="Drag to reorder">
                    ☰
                </button>
            </div>
            <div className="adminTableCell" style={{ width: '40px' }}>
                <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleSelect(product.slug)}
                    style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
            </div>
            <span className="adminTableName">{product.title}</span>
            <span className="adminTableCell adminTableMuted">{product.family}</span>
            <span className="adminTableCell">{product.price ?? '—'}</span>
            <span className="adminTableCell adminTableMuted">{product.year ?? '—'}</span>
            <span className="adminTableCell adminTableCode">{product.slug}</span>
            <div className="adminTableActions">
                <Link
                    href={`/admin/products/${product.slug}/edit`}
                    className="adminActionBtn adminActionEdit"
                >
                    Düzəlt
                </Link>
                <DeleteProductBtn slug={product.slug} title={product.title} onDelete={onDelete} />
            </div>
        </div>
    );
}

export default function ProductTableClient({ initialProducts }: { initialProducts: Product[] }) {
    const [products, setProducts] = useState(initialProducts);
    const [selectedSlugs, setSelectedSlugs] = useState<Set<string>>(new Set());
    const [isPending, startTransition] = useTransition();

    // Sync state if products changed on the server explicitly (e.g. created/deleted via other client actions)
    useEffect(() => {
        setProducts(initialProducts);
    }, [initialProducts]);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            setProducts((items) => {
                const oldIndex = items.findIndex((i) => i.slug === active.id);
                const newIndex = items.findIndex((i) => i.slug === over.id);

                const newItems = arrayMove(items, oldIndex, newIndex);

                // Save new order to server implicitly
                startTransition(async () => {
                    await reorderProductsAction(newItems.map(p => p.slug));
                });

                return newItems;
            });
        }
    }

    const handleToggleSelect = (slug: string) => {
        const newSet = new Set(selectedSlugs);
        if (newSet.has(slug)) {
            newSet.delete(slug);
        } else {
            newSet.add(slug);
        }
        setSelectedSlugs(newSet);
    };

    const handleToggleAll = () => {
        if (selectedSlugs.size === products.length) {
            setSelectedSlugs(new Set());
        } else {
            setSelectedSlugs(new Set(products.map(p => p.slug)));
        }
    };

    const handleMassDelete = () => {
        if (selectedSlugs.size === 0) return;
        if (confirm(`${selectedSlugs.size} məhsulu silmək istədiyinizə əminsiniz?`)) {
            const slugsToDelete = Array.from(selectedSlugs);

            // Optimistic update
            setProducts((prev) => prev.filter((p) => !slugsToDelete.includes(p.slug)));
            setSelectedSlugs(new Set());

            startTransition(async () => {
                try {
                    await deleteProductsAction(slugsToDelete);
                } catch (e) {
                    console.error('Mass delete failed:', e);
                }
            });
        }
    };

    const handleSingleDelete = (slug: string) => {
        setProducts((prev) => prev.filter((p) => p.slug !== slug));

        startTransition(async () => {
            try {
                // Reuse deleteProductsAction for single delete to avoid needing extra imports
                await deleteProductsAction([slug]);
            } catch (e) {
                console.error('Delete failed:', e);
            }
        });
    };

    if (products.length === 0) {
        return null;
    }

    return (
        <>
            {selectedSlugs.size > 0 && (
                <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 1rem', background: 'rgba(248, 113, 113, 0.1)', borderRadius: '6px', border: '1px solid rgba(248, 113, 113, 0.2)' }}>
                    <span style={{ color: '#f87171', fontWeight: 500 }}>{selectedSlugs.size} məhsul seçilib</span>
                    <button
                        onClick={handleMassDelete}
                        disabled={isPending}
                        className="adminBtn adminBtnPrimary"
                        style={{ background: '#f87171', borderColor: '#f87171', color: 'white' }}
                    >
                        {isPending ? 'Silinir...' : 'Seçilənləri Sil'}
                    </button>
                </div>
            )}

            <div className="adminTable">
                <div className="adminTableHead">
                    <span style={{ width: '40px' }}></span>
                    <span style={{ width: '40px', display: 'flex', alignItems: 'center' }}>
                        <input
                            type="checkbox"
                            checked={products.length > 0 && selectedSlugs.size === products.length}
                            onChange={handleToggleAll}
                            style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                        />
                    </span>
                    <span>Ad</span>
                    <span>Ailə</span>
                    <span>Qiymət</span>
                    <span>İl</span>
                    <span>Slug</span>
                    <span></span>
                </div>

                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={products.map(p => p.slug)}
                        strategy={verticalListSortingStrategy}
                    >
                        {products.map((p) => (
                            <SortableRow
                                key={p.slug}
                                product={p}
                                isSelected={selectedSlugs.has(p.slug)}
                                onToggleSelect={handleToggleSelect}
                                onDelete={handleSingleDelete}
                            />
                        ))}
                    </SortableContext>
                </DndContext>
            </div>
        </>
    );
}
