'use client';

import { useRef, useTransition, useState } from 'react';
import { importExcelAction } from '@/lib/productActions';

export default function ExcelUploadBtn() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setError(null);

        startTransition(async () => {
            try {
                const formData = new FormData();
                formData.append('file', file);
                await importExcelAction(formData);
                // Reset input on success
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            } catch (err: any) {
                console.error(err);
                setError(err.message || 'Xəta baş verdi. Zəhmət olmasa faylı yoxlayın.');
            }
        });
    };

    const handleClickText = () => {
        fileInputRef.current?.click();
    };

    return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem' }}>
            {error && <span style={{ color: '#f87171', fontSize: '0.875rem' }}>{error}</span>}
            <input
                type="file"
                accept=".xlsx, .xls"
                style={{ display: 'none' }}
                ref={fileInputRef}
                onChange={handleFileChange}
            />
            <button
                type="button"
                onClick={handleClickText}
                disabled={isPending}
                className="adminBtn"
                style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    opacity: isPending ? 0.5 : 1
                }}
            >
                {isPending ? 'Yüklənir...' : 'Excel İlə Yüklə'}
            </button>
        </div>
    );
}
