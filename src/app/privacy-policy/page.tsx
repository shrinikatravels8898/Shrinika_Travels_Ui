import type { Metadata } from 'next';
import { LegalPageContent } from '../../components/legal/LegalPageContent';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read the privacy policy for Shrinika Travels covering cab bookings, homestay reservations, and WhatsApp communication.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Shrinika Travels',
    description:
      'Read the privacy policy for Shrinika Travels covering cab bookings, homestay reservations, and WhatsApp communication.',
    url: `${SITE_URL}/privacy-policy`,
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function PrivacyPolicyPage() {
  return <LegalPageContent title="Privacy Policy" />;
}
