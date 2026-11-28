import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ScrollToTop } from '../components/layout/ScrollToTop';
import { RouteLoadingOverlay } from '../components/common/RouteLoadingOverlay';
import { FloatingQuickContact } from '../components/common/FloatingQuickContact';

export const viewport: Viewport = {
  themeColor: '#0b2a35',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://shrinikatravels.com'),
  title: {
    default: 'Shrinika Travels – Premier Cabs, Temple Tours & Homestays in Murudeshwar',
    template: '%s | Shrinika Travels',
  },
  description:
    'Book doorstep cabs, outstation taxi, temple-coast tours, Netrani Island scuba trips, airport transfers (Mangaluru/Goa/Bengaluru), and cozy homestays in Murudeshwar with 24/7 service.',
  keywords: [
    'Shrinika Travels',
    'Murudeshwar taxi service',
    'Murudeshwar cab booking',
    'Murudeshwar to Gokarna cab',
    'Mangaluru airport to Murudeshwar taxi',
    'Goa to Murudeshwar cab',
    'Netrani Island scuba diving booking',
    'Murudeshwar temple tour package',
    'Murudeshwar homestay booking',
    'outstation cab coastal Karnataka',
  ],
  authors: [{ name: 'Shrinika Travels' }],
  creator: 'Shrinika Travels',
  publisher: 'Shrinika Travels',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'android-chrome-192x192', url: '/android-chrome-192x192.png' },
      { rel: 'android-chrome-512x512', url: '/android-chrome-512x512.png' },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: 'https://shrinikatravels.com',
  },
  openGraph: {
    title: 'Shrinika Travels – Cabs, Temple Tours & Stays in Murudeshwar',
    description:
      'Reliable doorstep cabs, outstation tour packages, Netrani scuba diving, and furnished homestays across coastal Karnataka. Zero surge pricing, 24/7 dispatch.',
    url: 'https://shrinikatravels.com',
    siteName: 'Shrinika Travels',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Shrinika Travels Logo',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shrinika Travels – Murudeshwar Cabs & Coastal Tours',
    description:
      '24/7 doorstep pickup for outstation cabs, airport drops, temple circuits, and homestays across Karnataka & Goa.',
    images: ['/android-chrome-512x512.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TravelAgency',
      '@id': 'https://shrinikatravels.com/#agency',
      name: 'Shrinika Travels',
      url: 'https://shrinikatravels.com',
      logo: 'https://shrinikatravels.com/android-chrome-512x512.png',
      image: 'https://shrinikatravels.com/android-chrome-512x512.png',
      description:
        'Premier taxi and tour operator in Murudeshwar providing doorstep cabs, airport transfers, temple pilgrimage tours, scuba diving, and coastal homestays.',
      telephone: '+917353837847',
      email: 'shrinikatravels8898@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Murudeshwar Temple & Beach Road',
        addressLocality: 'Murudeshwar, Bhatkal',
        addressRegion: 'Karnataka',
        postalCode: '581350',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '14.0940',
        longitude: '74.4849',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
      priceRange: '₹₹',
      areaServed: [
        'Murudeshwar',
        'Gokarna',
        'Udupi',
        'Kollur',
        'Mangaluru',
        'Goa',
        'Bengaluru',
        'Jog Falls',
        'Coastal Karnataka',
      ],
    },
    {
      '@type': 'TaxiService',
      '@id': 'https://shrinikatravels.com/#taxiservice',
      name: 'Shrinika Travels Cab Service',
      provider: {
        '@id': 'https://shrinikatravels.com/#agency',
      },
      areaServed: 'Coastal Karnataka, Goa & Interstate Corridors',
      serviceType: [
        'Airport Transfers',
        'Outstation Taxi',
        'Temple Pilgrimage Circuits',
        'Local Sightseeing',
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-white font-sans antialiased text-dark-800">
        <RouteLoadingOverlay />
        <ScrollToTop />
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <FloatingQuickContact />
        <Footer />
      </body>
    </html>
  );
}
