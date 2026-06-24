import { Metadata } from 'next';
import { getPageMetadata } from '@/lib/metadata';
import { ProblemsPageClient } from './ProblemsPageClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'problems');
}

export default function ProblemsPage() {
  return <ProblemsPageClient />;
}