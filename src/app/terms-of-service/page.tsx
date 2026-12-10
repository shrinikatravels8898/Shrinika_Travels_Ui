import type { Metadata } from 'next';
import { LegalPageContent } from '../../components/legal/LegalPageContent';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Read the terms of service for Shrinika Travels tourist taxi operations, outstation cabs, and coastal accommodation bookings.',
  alternates: {
    canonical: '/terms-of-service',
  },
  openGraph: {
    title: 'Terms of Service | Shrinika Travels',
    description:
      'Read the terms of service for Shrinika Travels tourist taxi operations, outstation cabs, and coastal accommodation bookings.',
    url: `${SITE_URL}/terms-of-service`,
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function TermsOfServicePage() {
  return <LegalPageContent title="Terms of Service" />;
}
