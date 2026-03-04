import { NextRequest, NextResponse } from 'next/server';
import redis from '@/lib/db';

export async function GET(
    request: NextRequest,
    { params }: { params: { slug: string } }
) {
    const slug = params.slug;
    const image = await redis.hget(`product:${slug}`, 'image');

    if (!image) {
        return new NextResponse(null, { status: 404 });
    }

    // Handle data URIs stored in Redis
    if (image.startsWith('data:')) {
        const matches = image.match(/^data:([^;]+);base64,(.+)$/);
        if (matches) {
            const contentType = matches[1];
            const base64Data = matches[2];
            const buffer = Buffer.from(base64Data, 'base64');
            return new NextResponse(buffer, {
                headers: {
                    'Content-Type': contentType,
                    'Cache-Control': 'public, max-age=31536000, immutable',
                },
            });
        }
    }

    // Handle plain URLs if any (rare in current setup)
    if (image.startsWith('http')) {
        return NextResponse.redirect(image);
    }

    return new NextResponse(null, { status: 404 });
}
