import { Metadata } from 'next';
import { getPageMetadata } from '@/lib/metadata';
import { AllCasesPageClient } from './AllCasesPageClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'allCases');
}

export default function AllCasesPage() {
  return <AllCasesPageClient />;
}