import ClassicHome from '@/components/ClassicHome';
import { CONTACTS, EMAIL } from '@/constants/contact';
import { ARTIST } from '@/constants/music';
import { MAIN_URL, HOUSE_URL } from '@/constants/sites';

export const metadata = {
  title: { absolute: 'Benny Hinn Mathew | Software Engineer in Nairobi' },
  description:
    'Benny Hinn Mathew, full-stack and AI engineer in Nairobi: projects, stack, experience and contact, on one page.',
  alternates: { canonical: '/' },
};

// Who the site is about, for search engines.
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Benny Hinn Mathew',
  url: MAIN_URL,
  jobTitle: 'Software Engineer',
  email: `mailto:${EMAIL}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
  sameAs: [...CONTACTS.filter((c) => c.href.startsWith('https://')).map((c) => c.href), ARTIST.url, HOUSE_URL].filter(Boolean),
};

// The home page is the portfolio. The 3D house has its own subdomain.
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <ClassicHome />
    </>
  );
}
