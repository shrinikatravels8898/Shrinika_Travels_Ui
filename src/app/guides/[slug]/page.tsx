import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Clock, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { TRAVEL_GUIDES, getGuideBySlug } from '../../../data/guidesData';
import { SITE_URL } from '../../../lib/siteUrl';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TRAVEL_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return {
      title: 'Guide Not Found',
      description: 'The requested travel guide could not be found.',
    };
  }

  const pageUrl = `${SITE_URL}/guides/${guide.slug}`;

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    keywords: [guide.primaryKeyword, ...guide.secondaryKeywords],
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      type: 'article',
      title: `${guide.metaTitle} | Shrinika Travels`,
      description: guide.metaDescription,
      url: pageUrl,
      images: [guide.heroImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${guide.metaTitle} | Shrinika Travels`,
      description: guide.metaDescription,
      images: [guide.heroImage],
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/guides/${guide.slug}`;
  const imageAbsoluteUrl = guide.heroImage.startsWith('http')
    ? guide.heroImage
    : `${SITE_URL}${guide.heroImage}`;
  const otherGuides = TRAVEL_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const guideStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Travel Guides', item: `${SITE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.title, item: pageUrl },
        ],
      },
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.metaDescription,
        image: imageAbsoluteUrl,
        datePublished: guide.publishedDate,
        dateModified: guide.publishedDate,
        author: {
          '@type': 'Organization',
          name: 'Shrinika Tours & Travels',
          url: SITE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Shrinika Tours & Travels',
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/og-image.png`,
          },
        },
        mainEntityOfPage: pageUrl,
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f2f7f6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideStructuredData) }}
      />

      <div className="bg-[#0b2a35] text-white pt-28 pb-12 border-b border-[#245462]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-[#9fc3c8] mb-6 flex-wrap">
            <Link href="/" className="hover:text-[#f5a300] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#5b6b70]" />
            <Link href="/guides" className="hover:text-[#f5a300] transition-colors">
              Travel Guides
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#5b6b70]" />
            <span className="text-[#f5a300] font-semibold truncate max-w-[220px] sm:max-w-none">
              {guide.category}
            </span>
          </nav>

          <div className="flex items-center gap-3 mb-4 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#f5a300] text-[#2a1c00] font-bold uppercase tracking-wider">
              {guide.category}
            </span>
            <span className="flex items-center gap-1 text-[#cfe3e4]">
              <Clock className="w-3.5 h-3.5 text-[#f5a300]" />
              {guide.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white leading-tight mb-4">
            {guide.title}
          </h1>

          <p className="text-base sm:text-lg text-[#cfe3e4] leading-relaxed">
            {guide.excerpt}
          </p>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="rounded-3xl overflow-hidden bg-[#0b2a35] shadow-xl mb-10 h-64 sm:h-96">
          <img
            src={guide.heroImage}
            alt={guide.heroAlt}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#d5e2e1] shadow-sm space-y-8">
          {guide.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0b2a35]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[#3e5f5e] text-base leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pl-5 list-disc text-sm sm:text-base text-[#3e5f5e]">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="pt-6 border-t border-[#d5e2e1]">
            <h2 className="text-lg font-serif font-bold text-[#0b2a35] mb-3">
              Plan This Route with Shrinika Tours &amp; Travels
            </h2>
            <div className="flex flex-wrap gap-3">
              {guide.relatedLinks.map((rl) => (
                <Link
                  key={rl.href}
                  href={rl.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f2f7f6] border border-[#d5e2e1] hover:border-[#f5a300] text-xs sm:text-sm font-bold text-[#0b2a35] transition-colors"
                >
                  <span>{rl.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#13606b]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#0b2a35] to-[#13606b] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-white mb-1">
                Need a Local Cab or Homestay Quote?
              </h2>
              <p className="text-xs sm:text-sm text-[#cfe3e4]">
                Talk directly with our Murudeshwar dispatch desk for verified cab and stay availability.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href="tel:+917353837847"
                className="btn-ghost rounded-xl px-4 py-2.5 text-xs font-bold flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4 text-[#f5a300]" />
                <span>Call +91 73538 37847</span>
              </a>
              <a
                href={`https://wa.me/917353837847?text=${encodeURIComponent(
                  `Hi Shrinika Travels, I just read "${guide.title}" and would like a cab or tour quote.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-main rounded-xl px-4 py-2.5 text-xs font-extrabold flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 text-[#2a1c00]" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {otherGuides.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-serif font-bold text-[#0b2a35] mb-6">
              More Coastal Karnataka Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherGuides.map((og) => (
                <Link
                  key={og.slug}
                  href={`/guides/${og.slug}`}
                  className="bg-white rounded-2xl p-5 border border-[#d5e2e1] hover:border-[#f5a300] transition-all block"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#13606b] block mb-2">
                    {og.category}
                  </span>
                  <h3 className="font-serif font-bold text-base text-[#0b2a35] mb-2 leading-snug">
                    {og.metaTitle}
                  </h3>
                  <span className="text-xs font-bold text-[#13606b] inline-flex items-center gap-1">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}

