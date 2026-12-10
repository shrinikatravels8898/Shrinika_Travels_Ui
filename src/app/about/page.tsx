import type { Metadata } from 'next';
import { AboutClient } from './AboutClient';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'About Shrinika Tours & Travels – Uttara Kannada',
  description:
    'Learn about Shrinika Tours & Travels in Murudeshwar, Uttara Kannada: local tour operators, verified drivers, transparent rates, and peaceful coastal homestays.',
  keywords: [
    'Shrinika Tours and Travels',
    'Shrinika Tourism',
    'Travel agency in Uttara Kannada',
    'Local tour operators in Karnataka',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Shrinika Tours & Travels | Murudeshwar & Uttara Kannada',
    description:
      'Headquartered in Murudeshwar, Shrinika Travels provides sanitized AC cabs, temple circuits, airport drops, and family homestays across Karnataka.',
    url: `${SITE_URL}/about`,
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary',
    title: 'About Shrinika Tours & Travels | Murudeshwar',
    description:
      'Dependable cab rentals, temple pilgrimage tours, and homestays in Murudeshwar, coastal Karnataka.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const aboutBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutBreadcrumb) }}
      />
      <AboutClient />
    </>
  );
}
