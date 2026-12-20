import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Clock, ArrowRight, Compass, Car, Home } from 'lucide-react';
import { TRAVEL_GUIDES } from '../../data/guidesData';
import { SITE_URL } from '../../lib/siteUrl';

export const metadata: Metadata = {
  title: 'Coastal Karnataka & Murudeshwar Travel Guides',
  description:
    'Read practical Murudeshwar travel guides, Netrani scuba diving tips, Gokarna itineraries, coastal beaches, and homestay planning guides by Shrinika Tours & Travels.',
  keywords: [
    'Coastal Karnataka travel guide',
    'Murudeshwar travel guide',
    'Netrani Island travel guide',
    'Gokarna and Murudeshwar travel itinerary',
    'Best beaches in Uttara Kannada',
    'Best places to stay near Murudeshwar',
  ],
  alternates: {
    canonical: '/guides',
  },
  openGraph: {
    title: 'Coastal Karnataka & Murudeshwar Travel Guides | Shrinika Travels',
    description:
      'Practical local guides covering Murudeshwar temple darshans, Netrani scuba trips, Gokarna itineraries, and Uttara Kannada beaches.',
    url: `${SITE_URL}/guides`,
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary',
    title: 'Coastal Karnataka Travel Guides | Shrinika Travels',
    description:
      'Local guides for Murudeshwar, Gokarna, Netrani Island, Jog Falls, and Uttara Kannada coastal trips.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const guidesStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Travel Guides', item: `${SITE_URL}/guides` },
      ],
    },
    {
      '@type': 'CollectionPage',
      name: 'Coastal Karnataka & Murudeshwar Travel Guides',
      url: `${SITE_URL}/guides`,
      description:
        'Travel planning guides for Murudeshwar, Netrani Island, Gokarna, Honnavar, Bhatkal, Kumta, and Uttara Kannada.',
      hasPart: TRAVEL_GUIDES.map((g) => ({
        '@type': 'Article',
        headline: g.title,
        url: `${SITE_URL}/guides/${g.slug}`,
      })),
    },
  ],
};

export default function GuidesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f2f7f6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guidesStructuredData) }}
      />

      <section className="relative pt-32 pb-16 md:pt-36 md:pb-20 bg-gradient-to-b from-[#0b2a35] via-[#0f4552] to-[#13606b] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(245,163,0,0.12)_0,transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#f2f7f6] rounded-t-[2.5rem] z-10" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0b2a35]/80 border border-[#f5a300]/40 text-[#cfe3e4] text-xs font-bold tracking-widest uppercase mb-4">
            <BookOpen className="w-3.5 h-3.5 text-[#f5a300]" />
            <span>COASTAL KARNATAKA TRAVEL DESK · UTTARA KANNADA</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-black text-white tracking-tight leading-tight max-w-4xl mx-auto mb-4">
            Murudeshwar &amp; Coastal Karnataka Travel Guides
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#cfe3e4] max-w-3xl mx-auto leading-relaxed mb-6">
            Local insights, route itineraries, seasonal planning, and accommodation advice for Murudeshwar, Bhatkal, Honnavar, Kumta, Gokarna, and Netrani Island.
          </p>
        </div>
      </section>

      <section className="relative z-20 pt-8 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRAVEL_GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="bg-white rounded-3xl border border-[#d5e2e1] hover:border-[#f5a300] shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <Link href={`/guides/${guide.slug}`} className="block relative h-52 overflow-hidden bg-[#0b2a35]">
                  <img
                    src={guide.heroImage}
                    alt={guide.heroAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a35]/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider bg-[#f5a300] text-[#2a1c00] px-3 py-1 rounded-full">
                    {guide.category}
                  </span>
                  <span className="absolute bottom-3 left-4 text-xs font-medium text-[#cfe3e4] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#f5a300]" />
                    <span>{guide.readTime}</span>
                  </span>
                </Link>

                <div className="p-6">
                  <h2 className="font-serif font-bold text-xl text-[#0b2a35] leading-snug mb-3 group-hover:text-[#13606b] transition-colors">
                    <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                  </h2>
                  <p className="text-sm text-[#5b6b70] leading-relaxed mb-4">
                    {guide.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#f2f7f6] flex items-center justify-between">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#13606b] hover:text-[#f5a300] transition-colors"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full mb-20">
        <div className="rounded-3xl bg-white border border-[#d5e2e1] p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/packages" className="p-5 rounded-2xl bg-[#f2f7f6] border border-[#d5e2e1] hover:border-[#f5a300] transition-all flex items-start gap-3">
            <Compass className="w-6 h-6 text-[#f5a300] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif font-bold text-base text-[#0b2a35] mb-1">Tour Packages</h2>
              <p className="text-xs text-[#5b6b70]">Temple circuits, Gokarna beaches, Jog Falls &amp; Netrani Island trips.</p>
            </div>
          </Link>
          <Link href="/homestays" className="p-5 rounded-2xl bg-[#f2f7f6] border border-[#d5e2e1] hover:border-[#f5a300] transition-all flex items-start gap-3">
            <Home className="w-6 h-6 text-[#f5a300] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif font-bold text-base text-[#0b2a35] mb-1">Coastal Homestays</h2>
              <p className="text-xs text-[#5b6b70]">AC family homestays &amp; private villas with self-cooking kitchens.</p>
            </div>
          </Link>
          <Link href="/get-a-cab" className="p-5 rounded-2xl bg-[#f2f7f6] border border-[#d5e2e1] hover:border-[#f5a300] transition-all flex items-start gap-3">
            <Car className="w-6 h-6 text-[#f5a300] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif font-bold text-base text-[#0b2a35] mb-1">Book a Cab Online</h2>
              <p className="text-xs text-[#5b6b70]">24/7 Murudeshwar station pickups, airport drops &amp; outstation cabs.</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

