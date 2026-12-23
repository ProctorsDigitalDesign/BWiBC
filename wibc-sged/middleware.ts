import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const COOKIE_NAME = 'wibc_tool_auth';

// Routes that skip the tool password gate
const PUBLIC_PATHS = [
  '/login',
  '/waitlist',
  '/api/auth',
  '/api/stripe',
  '/_next',
  '/favicon.ico',
  '/LOGO.webp',
  '/background-waitlist.png',
  '/waitlist-background.png',
];

function isPublic(pathname: string): boolean {
  return PUBLIC_PATHS.some((prefix) => pathname.startsWith(prefix));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip the tool password gate in local development
  if (process.env.NODE_ENV === 'development') {
    return NextResponse.next();
  }

  if (isPublic(pathname)) {
    return NextResponse.next();
  }

  const authCookie = request.cookies.get(COOKIE_NAME);

  if (!authCookie || authCookie.value !== 'authenticated') {
    // Preserve destination for post-login redirect
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
