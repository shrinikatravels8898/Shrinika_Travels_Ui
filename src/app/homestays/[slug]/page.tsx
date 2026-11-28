import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { STAYS_DATA, getStayBySlug } from '../../../data/staysData';
import { StayDetailClient } from './StayDetailClient';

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
      title: 'Stay Not Found | Shrinika Travels',
      description: 'The requested accommodation could not be found.',
    };
  }

  return {
    title: `${stay.title} | Shrinika Travels Murudeshwar`,
    description: stay.summary,
    openGraph: {
      title: `${stay.title} | Shrinika Travels`,
      description: stay.summary,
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

  return <StayDetailClient stay={stay} otherStays={otherStays} />;
}

