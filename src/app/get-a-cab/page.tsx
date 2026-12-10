import type { Metadata } from 'next';
import { BookingClient } from './BookingClient';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'Book a Cab in Murudeshwar – Airport & Outstation',
  description:
    'Book doorstep cabs in Murudeshwar, Bhatkal, Honnavar, and Gokarna with instant WhatsApp fare confirmation. Mangaluru/Goa airport transfers and temple taxis.',
  keywords: [
    'Murudeshwar cab booking',
    'Taxi services in Murudeshwar',
    'Mangaluru airport to Murudeshwar taxi',
    'Murudeshwar to Gokarna cab',
    'Goa to Murudeshwar cab',
  ],
  alternates: {
    canonical: '/get-a-cab',
  },
  openGraph: {
    title: 'Book a Cab Online | Shrinika Tours & Travels Murudeshwar',
    description:
      'Instant WhatsApp cab booking for airport drops, temple tours, and outstation routes from Murudeshwar with zero advance fee.',
    url: `${SITE_URL}/get-a-cab`,
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary',
    title: 'Book a Cab Online | Shrinika Travels',
    description:
      'Reserve a sanitized AC sedan, Ertiga, Innova Crysta, or Tempo Traveller in Murudeshwar.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const bookingBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Book a Cab', item: `${SITE_URL}/get-a-cab` },
  ],
};

export default function BookingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookingBreadcrumb) }}
      />
      <BookingClient />
    </>
  );
}
