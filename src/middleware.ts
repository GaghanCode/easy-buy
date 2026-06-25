import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const PUBLIC_PATHS = ['/', '/shop', '/product', '/login', '/register', '/forgot-password', '/reset-password', '/api/auth', '/api/products', '/_next', '/uploads'];
const ADMIN_PATHS = ['/admin'];
const AUTH_PATHS = ['/login', '/register', '/forgot-password', '/reset-password'];
const USER_PATHS = ['/dashboard'];

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some((p) => {
    if (p === '/product') return pathname.startsWith('/product');
    if (p === '/api/auth') return pathname.startsWith('/api/auth');
    if (p === '/api/products') return pathname.startsWith('/api/products');
    if (p === '/_next') return pathname.startsWith('/_next');
    if (p === '/uploads') return pathname.startsWith('/uploads');
    return pathname === p;
  });
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public paths
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  // Get token from cookies
  const token = request.cookies.get('access_token')?.value;

  // If no token, redirect to login for protected routes
  if (!token) {
    const isProtected =
      USER_PATHS.some((p) => pathname.startsWith(p)) ||
      ADMIN_PATHS.some((p) => pathname.startsWith(p));

    if (isProtected) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  // Verify token
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'your-secret-key');
    const { payload } = await jwtVerify(token, secret);
    const role = payload.role as string;

    // Redirect authenticated users away from auth pages
    if (AUTH_PATHS.some((p) => pathname === p)) {
      return NextResponse.redirect(new URL(role === 'admin' ? '/admin' : '/', request.url));
    }

    // Check admin access
    if (ADMIN_PATHS.some((p) => pathname.startsWith(p))) {
      if (role !== 'admin') {
        return NextResponse.redirect(new URL('/', request.url));
      }
    }

    return NextResponse.next();
  } catch {
    // Token is invalid, try refresh token
    const refreshToken = request.cookies.get('refresh_token')?.value;

    if (!refreshToken) {
      const isProtected =
        USER_PATHS.some((p) => pathname.startsWith(p)) ||
        ADMIN_PATHS.some((p) => pathname.startsWith(p));

      if (isProtected) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
      }

      return NextResponse.next();
    }

    // If we have a refresh token, let the API handle token refresh
    // and allow the request through (client-side auth check will redirect if needed)
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - static files (fonts, images, etc.)
     * - favicon.ico
     */
    '/((?!api/auth/refresh|favicon.ico|.*\\..*).*)',
  ],
};
