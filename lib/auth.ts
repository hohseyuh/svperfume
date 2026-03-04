'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const SESSION_COOKIE = 'sv_admin_session';
const SESSION_VALUE = 'authenticated';

export async function loginAction(_: unknown, formData: FormData): Promise<{ error?: string }> {
    const password = formData.get('password') as string;

    if (password !== process.env.ADMIN_PASSWORD) {
        return { error: 'Yanlış şifrə.' };
    }

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, SESSION_VALUE, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 8, // 8 hours
        path: '/',
    });

    redirect('/admin/dashboard');
}

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE);
    redirect('/admin');
}

export async function requireAdmin() {
    const cookieStore = await cookies();
    const session = cookieStore.get(SESSION_COOKIE);
    if (session?.value !== SESSION_VALUE) {
        redirect('/admin');
    }
}
