import type { Metadata } from 'next';
import { LegalPageContent } from '../../components/legal/LegalPageContent';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description:
    'Read the cancellation and refund policy for Shrinika Travels cab rentals, airport transfers, scuba trips, and homestays.',
  alternates: {
    canonical: '/refund-policy',
  },
  openGraph: {
    title: 'Refund Policy | Shrinika Travels',
    description:
      'Read the cancellation and refund policy for Shrinika Travels cab rentals, airport transfers, scuba trips, and homestays.',
    url: `${SITE_URL}/refund-policy`,
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function RefundPolicyPage() {
  return <LegalPageContent title="Refund Policy" />;
}
