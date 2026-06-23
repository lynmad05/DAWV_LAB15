import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
    const token = req.cookies.get('token')?.value;
    const user  = req.cookies.get('user')?.value;
    const { pathname } = req.nextUrl;

    const protectedAll  = ['/products'];
    const protectedAdmin = ['/admin'];

    const needsAuth  = protectedAll.some(p  => pathname.startsWith(p));
    const needsAdmin = protectedAdmin.some(p => pathname.startsWith(p));

    if ((needsAuth || needsAdmin) && !token) {
        return NextResponse.redirect(new URL('/login', req.url));
    }

    if (needsAdmin && user) {
        try {
            const parsed = JSON.parse(user);
            if (parsed.rol !== 'ADMIN') {
                return NextResponse.redirect(new URL('/', req.url));
            }
        } catch {
            return NextResponse.redirect(new URL('/login', req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/products/:path*'],
};