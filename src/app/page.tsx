import type { Metadata } from 'next';
import { HomeClient } from './HomeClient';
import { HOME_FAQS } from '../data/homeFaqs';
import { SITE_URL } from '../lib/siteUrl';

export const metadata: Metadata = {
  title: {
    absolute: 'Shrinika Travels – Premier Cabs, Temple Tours & Homestays in Murudeshwar',
  },
  description:
    'Book doorstep cabs, outstation taxi, temple-coast tours, Netrani Island scuba trips, airport transfers (Mangaluru/Goa/Bengaluru), and cozy homestays in Murudeshwar.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Shrinika Travels – Cabs, Temple Tours & Stays in Murudeshwar',
    description:
      'Reliable doorstep cabs, outstation tour packages, Netrani scuba diving, and furnished homestays across coastal Karnataka. Zero surge pricing, 24/7 dispatch.',
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        secureUrl: `${SITE_URL}/og-image.png`,
        width: 512,
        height: 512,
        type: 'image/png',
        alt: 'Shrinika Travels – Cabs, Temple Tours & Stays in Murudeshwar',
      },
    ],
  },
};

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <HomeClient />
    </>
  );
}
