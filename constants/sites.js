// The two front doors. The portfolio page is the main domain; the 3D house has
// its own subdomain. middleware.js sends each host to its own home page.
// Override both in development (for example NEXT_PUBLIC_HOUSE_URL=http://3d.localhost:3000).
export const MAIN_URL = process.env.NEXT_PUBLIC_MAIN_URL || 'https://bennyhinn.life';
export const HOUSE_URL = process.env.NEXT_PUBLIC_HOUSE_URL || 'https://3d.bennyhinn.life';
