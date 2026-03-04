'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth';
import { upsertProduct, deleteProduct, deleteProducts, reorderProducts } from '@/lib/products';
import type { Product } from '@/lib/products';
import ExcelJS from 'exceljs';

function parseNotes(raw: string): string[] {
    return raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
}

async function handleImageUpload(formData: FormData): Promise<string> {
    const file = formData.get('image') as File | null;
    const existingImage = formData.get('existing_image') as string;

    if (file && file.size > 0) {
        // Convert to base64 to store in database
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64 = buffer.toString('base64');
        return `data:${file.type};base64,${base64}`;
    }

    return existingImage || '';
}

async function formDataToProduct(formData: FormData): Promise<Product> {
    const imageUrl = await handleImageUpload(formData);

    return {
        slug: (formData.get('slug') as string).trim().toLowerCase().replace(/\s+/g, '-'),
        title: (formData.get('title') as string).trim(),
        family: (formData.get('family') as string).trim(),
        image: imageUrl,
        description: (formData.get('description') as string).trim(),
        notes: {
            top: parseNotes(formData.get('notes_top') as string),
            heart: parseNotes(formData.get('notes_heart') as string),
            base: parseNotes(formData.get('notes_base') as string),
        },
        year: formData.get('year') ? parseInt(formData.get('year') as string, 10) : undefined,
        price: (formData.get('price') as string).trim() || undefined,
    };
}

export async function createProductAction(formData: FormData) {
    await requireAdmin();
    const product = await formDataToProduct(formData);
    await upsertProduct(product, Date.now());
    revalidatePath('/admin/dashboard');
    revalidatePath('/');
    redirect('/admin/dashboard');
}

export async function updateProductAction(formData: FormData) {
    await requireAdmin();
    const product = await formDataToProduct(formData);
    // Update hash without changing sorted-set score (NX flag in upsertProduct)
    await upsertProduct(product);
    revalidatePath('/admin/dashboard');
    revalidatePath('/');
    revalidatePath(`/products/${product.slug}`);
    redirect('/admin/dashboard');
}

export async function deleteProductAction(formData: FormData) {
    await requireAdmin();
    const slug = formData.get('slug') as string;
    await deleteProduct(slug);
    revalidatePath('/admin/dashboard');
    revalidatePath('/');
}

export async function deleteProductsAction(slugs: string[]) {
    await requireAdmin();
    await deleteProducts(slugs);
    revalidatePath('/admin/dashboard');
    revalidatePath('/');
}

export async function reorderProductsAction(slugs: string[]) {
    await requireAdmin();
    await reorderProducts(slugs);
    revalidatePath('/admin/dashboard');
    revalidatePath('/');
}
export async function importExcelAction(formData: FormData) {
    await requireAdmin();
    const file = formData.get('file') as File | null;

    if (!file || file.size === 0) {
        throw new Error('No file provided');
    }

    const arrayBuffer = await file.arrayBuffer();

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(arrayBuffer as ArrayBuffer);

    const worksheet = workbook.worksheets[0];
    if (!worksheet) {
        throw new Error('Worksheet tapılmadı');
    }

    const totalRows = worksheet.rowCount;
    if (totalRows < 2) {
        throw new Error('Exceldə data tapılmadı');
    }

    const headerRow = worksheet.getRow(1);
    const colMap: Record<string, number> = {};
    headerRow.eachCell((cell, colNumber) => {
        const val = String(cell.value || '').trim().toLowerCase();
        colMap[val] = colNumber;
    });

    if (!colMap['title']) {
        throw new Error('Excel listində ən azı "title" başlığı olmalıdır.');
    }

    const imagesByRow: Record<number, string> = {};
    const imageColIdx = colMap['image'] || colMap['şəkil'] || colMap['sekil'] || colMap['foto'] || colMap['resm'] || colMap['şəkil (image)'];

    for (const image of worksheet.getImages()) {
        const imgObj = workbook.getImage(Number(image.imageId));
        const tl = image.range?.tl;
        const rowRaw = tl?.nativeRow ?? tl?.row ?? -1;
        const colRaw = tl?.nativeCol ?? tl?.col ?? -1;

        const rowNum = Math.round(rowRaw) + 1;
        const colNum = Math.round(colRaw) + 1;

        // Strict column check: images must be in the designated column
        if (imageColIdx && colNum !== imageColIdx) continue;

        if (imgObj && imgObj.buffer) {
            const ext = String(imgObj.extension || 'jpeg').toLowerCase();
            const mimeMap: Record<string, string> = {
                'png': 'image/png', 'gif': 'image/gif', 'webp': 'image/webp', 'bmp': 'image/bmp',
                'tiff': 'image/tiff', 'tif': 'image/tiff', 'jpeg': 'image/jpeg', 'jpg': 'image/jpeg',
                'emf': 'image/x-emf', 'wmf': 'image/x-wmf', 'svg': 'image/svg+xml'
            };
            const mimeType = mimeMap[ext] || 'image/jpeg';
            const base64 = Buffer.from(imgObj.buffer).toString('base64');
            imagesByRow[rowNum] = `data:${mimeType};base64,${base64}`;
        }
    }

    console.log(`[Excel Import] Extracted ${Object.keys(imagesByRow).length} images.`);

    let order = Date.now();

    for (let r = 2; r <= totalRows; r++) {
        const row = worksheet.getRow(r);
        const titleColIdx = colMap['title'];
        const titleCell = titleColIdx ? row.getCell(titleColIdx).value : null;
        if (!titleCell) continue;

        const getVal = (colName: string): any => {
            const idx = colMap[colName];
            if (!idx) return undefined;
            const val = row.getCell(idx).value;
            // Support hyperlink objects
            if (val && typeof val === 'object' && 'text' in val) return (val as any).text;
            // Support richText objects
            if (val && typeof val === 'object' && 'richText' in val) {
                return (val as any).richText.map((t: any) => t.text).join('');
            }
            return val;
        };

        const title = String(getVal('title') || titleCell).trim();
        const rawSlug = getVal('slug') || title;
        const slug = String(rawSlug).trim().toLowerCase().replace(/[\s_]+/g, '-').replace(/[^\w-]/g, '');

        // Grab extracted image or fallback to URL string
        let imageVal = imagesByRow[r] || '';
        if (!imageVal) {
            const txt = getVal('image');
            if (txt && typeof txt === 'string') {
                imageVal = txt.trim();
            } else if (txt && typeof txt === 'object' && 'text' in txt) {
                // handle case where link is in image column
                imageVal = String((txt as any).text).trim();
            }
        }

        // Final safety check to avoid [object Object] in DB
        if (typeof imageVal !== 'string' || imageVal === '[object Object]') {
            imageVal = '';
        }

        const product: Product = {
            slug,
            title,
            family: getVal('family') ? String(getVal('family')).trim() : '',
            image: imageVal,
            description: getVal('description') ? String(getVal('description')).trim() : '',
            notes: {
                top: parseNotes(String(getVal('notes_top') || '')),
                heart: parseNotes(String(getVal('notes_heart') || '')),
                base: parseNotes(String(getVal('notes_base') || '')),
            },
            year: getVal('year') ? parseInt(String(getVal('year')), 10) : undefined,
            price: getVal('price') ? String(getVal('price')).trim() : undefined,
        };

        await upsertProduct(product, order++);
    }

    revalidatePath('/admin/dashboard');
    revalidatePath('/');
    redirect('/admin/dashboard');
}
