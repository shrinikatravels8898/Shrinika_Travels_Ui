import type { Metadata } from 'next';
import { ServicesClient } from './ServicesClient';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'Tours, Taxi Services & Scuba in Murudeshwar',
  description:
    'Tours and travels in Murudeshwar: 24/7 airport pickups, temple tours, Netrani Island scuba diving, beach watersports, scooter rentals, and coastal cabs.',
  keywords: [
    'Tours and travels in Murudeshwar',
    'Travel agency in Uttara Kannada',
    'Taxi services in Murudeshwar',
    'Local tour operators in Karnataka',
    'Netrani Island scuba diving',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Tours, Taxi Services & Scuba in Murudeshwar | Shrinika Travels',
    description:
      'Explore 24/7 airport pickups, temple tours, Netrani scuba diving, beach watersports, and self-drive scooter rentals in Murudeshwar.',
    url: `${SITE_URL}/services`,
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary',
    title: 'Tours & Taxi Services in Murudeshwar | Shrinika Travels',
    description:
      'Airport transfers, Netrani scuba diving, temple tours, and coastal cab rentals from Murudeshwar.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const servicesStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      ],
    },
    {
      '@type': 'Service',
      serviceType: 'Taxi Services, Tour Packages & Coastal Adventures',
      provider: {
        '@id': `${SITE_URL}/#agency`,
      },
      areaServed: ['Murudeshwar', 'Bhatkal', 'Honnavar', 'Kumta', 'Gokarna', 'Uttara Kannada'],
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesStructuredData) }}
      />
      <ServicesClient />
    </>
  );
}
