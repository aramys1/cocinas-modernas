import { NextResponse, type NextRequest } from 'next/server';

// Amplify's static redirect rules drop query strings, including gallery filters.
export function proxy(request: NextRequest) {
  if (request.headers.get('host')?.split(':')[0].toLowerCase() !== 'www.cocinasmodernaspanama.com') {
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
