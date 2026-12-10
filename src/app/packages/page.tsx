import type { Metadata } from 'next';
import { PackagesClient } from './PackagesClient';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'Karnataka & Murudeshwar Tour Packages',
  description:
    'Book customized Karnataka tour packages, Murudeshwar temple circuits, Gokarna beach tours, Netrani scuba diving, and Jog Falls trips by AC cab.',
  keywords: [
    'Murudeshwar tour packages',
    'Gokarna tour packages',
    'Karnataka tour packages',
    'Karnataka holiday packages',
    'Coastal Karnataka tourism',
    'Kollur Udupi temple tour package',
  ],
  alternates: {
    canonical: '/packages',
  },
  openGraph: {
    title: 'Karnataka & Murudeshwar Tour Packages | Shrinika Travels',
    description:
      'Customized temple yatras, Netrani Island scuba diving, Gokarna beach tours, and Jog Falls trips from Murudeshwar.',
    url: `${SITE_URL}/packages`,
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary',
    title: 'Karnataka & Murudeshwar Tour Packages | Shrinika Travels',
    description:
      'Temple circuits, Netrani scuba diving, and Western Ghats tours from Murudeshwar with AC cabs.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const packagesStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Tour Packages', item: `${SITE_URL}/packages` },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Coastal Karnataka & Murudeshwar Tour Packages',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          item: {
            '@type': 'TouristTrip',
            name: 'Coastal Grand Temple Pilgrimage Circuit',
            description:
              'Visit Murudeshwar Shiva Temple, Idagunji Ganapathi, Gokarna Mahabaleshwar, Kollur Mookambika, and Udupi Sri Krishna Mutt.',
            touristType: 'Pilgrimage & Family Travelers',
          },
        },
        {
          '@type': 'ListItem',
          position: 2,
          item: {
            '@type': 'TouristTrip',
            name: 'Netrani Island Scuba Diving & Ocean Adventure',
            description:
              'PADI certified coral reef scuba diving trip to Netrani Island from Murudeshwar Beach with speedboat transfer.',
            touristType: 'Adventure & Marine Travelers',
          },
        },
        {
          '@type': 'ListItem',
          position: 3,
          item: {
            '@type': 'TouristTrip',
            name: 'Gokarna Sacred Trail, Mirjan Fort & Beaches',
            description:
              'Day tour from Murudeshwar covering Mirjan Fort, Om Beach, Kudle Beach, and Gokarna Mahabaleshwar Temple.',
            touristType: 'Coastal & Cultural Travelers',
          },
        },
        {
          '@type': 'ListItem',
          position: 4,
          item: {
            '@type': 'TouristTrip',
            name: 'Western Ghats, Rainforests & Jog Falls Tour',
            description:
              'Full-day trip from Murudeshwar via Honnavar and Sharavathi Valley to Jog Falls and Yana Rocks.',
            touristType: 'Nature & Family Travelers',
          },
        },
      ],
    },
  ],
};

export default function PackagesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(packagesStructuredData) }}
      />
      <PackagesClient />
    </>
  );
}
