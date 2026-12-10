import type { Metadata } from 'next';
import { ContactClient } from './ContactClient';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'Contact Shrinika Travels – 24/7 Murudeshwar Desk',
  description:
    'Contact Shrinika Tours & Travels in Murudeshwar via WhatsApp (+91 7353837847), phone, or email for cab bookings, tour packages, and homestay reservations.',
  keywords: [
    'Contact Shrinika Tours and Travels',
    'Murudeshwar taxi phone number',
    'Murudeshwar homestay booking contact',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | Shrinika Tours & Travels Murudeshwar',
    description:
      'Reach our 24/7 cab dispatch desk (+91 7353837847) and homestay caretaker desk (+91 7204948389) near Murudeshwar Temple Road.',
    url: `${SITE_URL}/contact`,
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary',
    title: 'Contact Us | Shrinika Travels',
    description:
      '24/7 Murudeshwar cab dispatch hotline, homestay caretaker desk, and WhatsApp booking support.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const contactBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${SITE_URL}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumb) }}
      />
      <ContactClient />
    </>
  );
}
