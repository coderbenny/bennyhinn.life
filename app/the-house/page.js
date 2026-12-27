import HomeContent from '@/components/house/HomeContent';
import HouseLoader from '@/components/house/HouseLoader';
import { HOUSE_URL } from '@/constants/sites';

// Served at the root of 3d.bennyhinn.life (see middleware.js).
export const metadata = {
  title: { absolute: 'Benny Hinn Mathew | Walk through the 3D house' },
  description:
    'Walk through Benny Hinn Mathew’s house: projects in the gallery, skills on the bookshelf, music in the studio and experience at the desk. Full-stack and AI engineer in Nairobi, Kenya.',
  alternates: { canonical: HOUSE_URL },
  openGraph: { url: HOUSE_URL },
};

// The house. Underneath it, the same content as plain HTML, for search
// engines, screen readers and devices without WebGL.
export default function House() {
  return (
    <>
      <HomeContent />
      <HouseLoader />
      <noscript>
        <style>{'#house{display:none!important}'}</style>
      </noscript>
    </>
  );
}
