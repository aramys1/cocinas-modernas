import { NextResponse, type NextRequest } from 'next/server';

// Amplify's static redirect rules drop query strings, including gallery filters.
export function proxy(request: NextRequest) {
  // The matcher sees the public host before Amplify forwards to its internal server.
  if (request.nextUrl.pathname.startsWith('/_next/data/')) {
    return NextResponse.next();
  }

  const url = new URL(request.url);
  const destination = new URL('https://cocinasmodernaspanama.com');
  destination.pathname = url.pathname;
  destination.search = url.search;
  return NextResponse.redirect(destination, 308);
}

export const config = {
  matcher: [
    { source: '/:path*', has: [{ type: 'host', value: 'www.cocinasmodernaspanama.com' }] },
  ],
};
