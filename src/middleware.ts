import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Static assets, Next internal files, favicon and auth API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api/auth') ||
    pathname === '/favicon.ico' ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // 2. PUBLIC ROUTES: Standalone Public Resume (/curriculo and /cv) are completely open to recruiters without password
  if (pathname === '/curriculo' || pathname === '/cv') {
    return NextResponse.next();
  }

  const appPassword = process.env.APP_PASSWORD;

  // 3. If no password is set on the server, allow all access
  if (!appPassword) {
    return NextResponse.next();
  }

  const authCookie = request.cookies.get('app_access_token')?.value;
  const isAuthenticated = authCookie === 'authenticated_session_token_valid';

  // 4. If already authenticated and visiting /login, redirect to home
  if (isAuthenticated && pathname === '/login') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // 5. If not authenticated and trying to access private dashboard or API, redirect to /login
  if (!isAuthenticated && pathname !== '/login') {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
