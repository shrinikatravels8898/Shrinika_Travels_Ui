import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { STAYS_DATA, getStayBySlug } from '../../../data/staysData';
import { StayDetailClient } from './StayDetailClient';
import { SITE_URL } from '../../../lib/siteUrl';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return STAYS_DATA.map((stay) => ({
    slug: stay.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const stay = getStayBySlug(slug);

  if (!stay) {
    return {
      title: 'Stay Not Found',
      description: 'The requested accommodation could not be found.',
    };
  }

  const pageUrl = `${SITE_URL}/homestays/${stay.slug}`;
  const seoDescription =
    stay.summary.length > 160 ? `${stay.summary.slice(0, 157).trimEnd()}...` : stay.summary;

  return {
    title: stay.title,
    description: seoDescription,
    alternates: {
      canonical: `/homestays/${stay.slug}`,
    },
    openGraph: {
      title: `${stay.title} | Shrinika Travels`,
      description: seoDescription,
      url: pageUrl,
      images: [stay.heroImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${stay.title} | Shrinika Travels`,
      description: seoDescription,
      images: [stay.heroImage],
    },
  };
}

export default async function StayDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const stay = getStayBySlug(slug);

  if (!stay) {
    notFound();
  }

  const otherStays = STAYS_DATA.filter((s) => s.slug !== stay.slug);
  const pageUrl = `${SITE_URL}/homestays/${stay.slug}`;

  const stayStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Homestays & Stays', item: `${SITE_URL}/homestays` },
          { '@type': 'ListItem', position: 3, name: stay.title, item: pageUrl },
        ],
      },
      {
        '@type': 'LodgingBusiness',
        name: stay.title,
        description: stay.summary,
        url: pageUrl,
        image: `${SITE_URL}${stay.heroImage}`,
        telephone: stay.contactPhone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: stay.address,
          addressLocality: 'Murudeshwar',
          addressRegion: 'Karnataka',
          postalCode: '581350',
          addressCountry: 'IN',
        },
        checkinTime: stay.checkInTime,
        checkoutTime: stay.checkOutTime,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(stayStructuredData) }}
      />
      <StayDetailClient stay={stay} otherStays={otherStays} />
    </>
  );
}
