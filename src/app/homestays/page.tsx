import type { Metadata } from 'next';
import { HomestaysClient } from './HomestaysClient';
import { SITE_URL } from '../../lib/siteUrl';
import { STAYS_DATA } from '../../data/staysData';

export const metadata: Metadata = {
  title: 'Homestays in Murudeshwar & Furnished Villas',
  description:
    'Book family-friendly homestays in Murudeshwar and Uttara Kannada near Netrani Island & Beach. Clean AC rooms, home-cooked food, vessels & free station pickup.',
  keywords: [
    'Homestays in Murudeshwar',
    'Best homestays in Uttara Kannada',
    'Homestays near Netrani Island',
    'Coastal Karnataka homestays',
    'Family-friendly homestays in Karnataka',
  ],
  alternates: {
    canonical: '/homestays',
  },
  openGraph: {
    title: 'Homestays in Murudeshwar & Furnished Villas | Shrinika Travels',
    description:
      'Clean AC homestays and private 2–3 BHK rented villas near Murudeshwar beach with free station pickup and self-cooking kitchens.',
    url: `${SITE_URL}/homestays`,
    images: [`${SITE_URL}/images/homestay-1.jpg`],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Homestays in Murudeshwar | Shrinika Travels',
    description:
      'Family homestays & private gated villas near Murudeshwar beach with free station pickup and home-cooked Karavali food.',
    images: [`${SITE_URL}/images/homestay-1.jpg`],
  },
};

const homestaysStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Homestays & Stays', item: `${SITE_URL}/homestays` },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Murudeshwar Homestays & Private Villas',
      itemListElement: STAYS_DATA.map((stay, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}/homestays/${stay.slug}`,
        name: stay.title,
      })),
    },
  ],
};

export default function HomestaysPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homestaysStructuredData) }}
      />
      <HomestaysClient />
    </>
  );
}
