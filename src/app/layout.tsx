import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Bricolage_Grotesque } from 'next/font/google';
import './globals.css';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ScrollToTop } from '../components/layout/ScrollToTop';
import { RouteLoadingOverlay } from '../components/common/RouteLoadingOverlay';
import { FloatingQuickContact } from '../components/common/FloatingQuickContact';
import { MotionConfigProvider } from '../components/common/MotionConfigProvider';
import { SITE_URL } from '../lib/siteUrl';

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hanken',
  display: 'swap',
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0b2a35',
  width: 'device-width',
  initialScale: 1,
};

const gaMeasurementId =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || 'G-R052Z8LP1J';
const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim() || 'GTM-P4V9TF76';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Shrinika Tours & Travels – Cabs, Tour Packages & Homestays in Murudeshwar',
    template: '%s | Shrinika Travels',
  },
  description:
    'Shrinika Tours & Travels in Murudeshwar offers doorstep cabs, Karnataka tour packages, Gokarna & temple tours, Netrani scuba diving, airport transfers, and coastal homestays.',
  keywords: [
    'Shrinika Tours and Travels',
    'Shrinika Travels',
    'Shrinika Tourism',
    'Tours and travels in Murudeshwar',
    'Travel agency in Uttara Kannada',
    'Taxi services in Murudeshwar',
    'Murudeshwar tour packages',
    'Gokarna tour packages',
    'Karnataka tour packages',
    'Coastal Karnataka tourism',
    'Homestays in Murudeshwar',
    'Best homestays in Uttara Kannada',
    'Homestays near Netrani Island',
    'Coastal Karnataka homestays',
    'Mangaluru airport to Murudeshwar taxi',
  ],
  authors: [{ name: 'Shrinika Tours & Travels' }],
  creator: 'Shrinika Tours & Travels',
  publisher: 'Shrinika Tours & Travels',

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'Shrinika Tours & Travels – Cabs, Tour Packages & Stays in Murudeshwar',
    description:
      'Reliable doorstep cabs, Karnataka tour packages, Netrani scuba diving, and family homestays across Murudeshwar, Gokarna, Bhatkal, Honnavar & coastal Karnataka.',
    url: SITE_URL,
    siteName: 'Shrinika Tours & Travels',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        secureUrl: `${SITE_URL}/og-image.png`,
        width: 512,
        height: 512,
        type: 'image/png',
        alt: 'Shrinika Tours & Travels – Murudeshwar Cabs, Tour Packages & Homestays',
      },
      {
        url: `${SITE_URL}/og-image.jpg`,
        secureUrl: `${SITE_URL}/og-image.jpg`,
        width: 512,
        height: 512,
        type: 'image/jpeg',
        alt: 'Shrinika Tours & Travels – Murudeshwar Cabs, Tour Packages & Homestays',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Shrinika Tours & Travels – Cabs, Tour Packages & Stays in Murudeshwar',
    description:
      'Reliable doorstep cabs, Karnataka tour packages, Netrani scuba diving, and family homestays across coastal Karnataka.',
    images: [`${SITE_URL}/og-image.png`],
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
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Shrinika Tours & Travels',
      alternateName: 'Shrinika Travels',
      inLanguage: 'en-IN',
      publisher: {
        '@id': `${SITE_URL}/#agency`,
      },
    },
    {
      '@type': ['TravelAgency', 'LocalBusiness'],
      '@id': `${SITE_URL}/#agency`,
      name: 'Shrinika Travels',
      alternateName: ['Shrinika Tours & Travels', 'Shrinika Holidays'],
      url: SITE_URL,
      logo: `${SITE_URL}/og-image.png`,
      image: `${SITE_URL}/og-image.png`,
      description:
        'Local tour operator and taxi service in Murudeshwar, Uttara Kannada providing doorstep cabs, airport transfers, coastal Karnataka tour packages, Netrani scuba diving, and family homestays.',
      telephone: '+917353837847',
      email: 'shrinikatravels8898@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Bastimakki, Doddbalse, Murdesawar',
        addressLocality: 'Bailur, Murudeshwar',
        addressRegion: 'Karnataka',
        postalCode: '581350',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '14.0940',
        longitude: '74.4849',
      },
      hasMap: 'https://maps.app.goo.gl/jMgWvxBj5hL8N4yT8',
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
        'Bhatkal',
        'Honnavar',
        'Kumta',
        'Gokarna',
        'Uttara Kannada',
        'Udupi',
        'Kollur',
        'Mangaluru',
        'Jog Falls',
        'Goa',
        'Bengaluru',
        'Coastal Karnataka',
      ],
    },
    {
      '@type': 'TaxiService',
      '@id': `${SITE_URL}/#taxiservice`,
      name: 'Shrinika Tours & Travels Cab Service',
      provider: {
        '@id': `${SITE_URL}/#agency`,
      },
      areaServed: 'Murudeshwar, Bhatkal, Honnavar, Gokarna, Kumta, Uttara Kannada & Coastal Karnataka',
      serviceType: [
        'Airport Transfers',
        'Outstation Taxi',
        'Temple Pilgrimage Circuits',
        'Local Sightseeing',
        'Karnataka Tour Packages',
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
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${bricolageGrotesque.variable}`}
    >
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaMeasurementId}');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-white font-sans antialiased text-dark-800">
        <MotionConfigProvider>
          <RouteLoadingOverlay />
          <ScrollToTop />
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <FloatingQuickContact />
          <Footer />
        </MotionConfigProvider>
      </body>
    </html>
  );
}
