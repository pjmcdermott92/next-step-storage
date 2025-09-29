import { NextRequest, NextResponse } from 'next/server';
import { env } from './data/env/server';

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const token = await req.cookies.get(env.AUTH_TOKEN_NAME)?.value;

    if (!token) {
        if (pathname.startsWith('/admin') || pathname.startsWith('/portal')) {
            return NextResponse.redirect(new URL('/login', req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/portal/:path*', '/admin/:path*'],
};
