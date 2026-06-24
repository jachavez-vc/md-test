import { Metadata } from 'next';
import { getPageMetadata } from '@/lib/metadata';
import CareersPageClient from './CareersPageClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'talento');
}

export default function CareersPage() {
  return <CareersPageClient />;
}
