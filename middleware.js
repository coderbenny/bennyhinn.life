import { NextResponse } from 'next/server';
import { MAIN_URL, HOUSE_URL } from '@/constants/sites';

// www.bennyhinn.life serves the portfolio page at /. 3d.bennyhinn.life serves
// the 3D house, which is the page at /the-house, and nothing else: every other
// page address there goes to the same page on the main domain.
// In development, 3d.localhost:3000 is the house.
const HOUSE_PAGE = '/the-house';

const is3dHost = (host) => host.split(':')[0].startsWith('3d.');

export function middleware(req) {
  const { pathname, search, searchParams } = req.nextUrl;

  if (is3dHost(req.headers.get('host') || '')) {
    if (pathname === '/') return NextResponse.rewrite(new URL(`${HOUSE_PAGE}${search}`, req.url));
    if (pathname === HOUSE_PAGE) return NextResponse.redirect(new URL(`/${search}`, req.url), 308);
    return NextResponse.redirect(`${MAIN_URL}${pathname}${search}`, 308);
  }

  // The house used to be the main home page: send its old addresses there.
  // Snake invites (/?party=…) and room links (/?room=…) were shared that way.
  if (pathname === HOUSE_PAGE || (pathname === '/' && (searchParams.has('party') || searchParams.has('room')))) {
    return NextResponse.redirect(`${HOUSE_URL}/${search}`, 308);
  }
  // The portfolio page used to live at /classic.
  if (pathname === '/classic') return NextResponse.redirect(new URL(`/${search}`, req.url), 308);

  return NextResponse.next();
}

// Pages only: not the API, Next's own files or anything with a file extension
// (the house's models, images, robots.txt, sitemap).
export const config = {
  matcher: ['/((?!api/|_next/|.*\\.).*)'],
};
