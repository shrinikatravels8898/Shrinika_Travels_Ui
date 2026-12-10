import type { Metadata } from 'next';
import { FleetClient } from './FleetClient';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'Car Rental in Karnataka – Sanitized AC Taxi Fleet',
  description:
    'Browse our verified, sanitized AC cab fleet in Murudeshwar & coastal Karnataka: Maruti Dzire, Toyota Etios, Ertiga MPV, Innova Crysta, XUV700 & Tempo Traveller.',
  keywords: [
    'Car rental in Karnataka',
    'Taxi services in Murudeshwar',
    'Innova Crysta rental Murudeshwar',
    'Ertiga cab booking coastal Karnataka',
  ],
  alternates: {
    canonical: '/fleet',
  },
  openGraph: {
    title: 'Car Rental in Karnataka – Sanitized AC Taxi Fleet | Shrinika Travels',
    description:
      'Verified, sanitized AC vehicle fleet in Murudeshwar: Sedans, Ertiga MPVs, Toyota Innova Crysta, and Tempo Travellers.',
    url: `${SITE_URL}/fleet`,
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary',
    title: 'Car Rental & Taxi Fleet | Shrinika Travels',
    description:
      'Verified, sanitized air-conditioned taxi fleet in Murudeshwar for airport drops, pilgrimage tours, and outstation travel.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const fleetBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Taxi Fleet', item: `${SITE_URL}/fleet` },
  ],
};

export default function FleetPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fleetBreadcrumb) }}
      />
      <FleetClient />
    </>
  );
}
