import { Metadata } from 'next';
import { getPageMetadata } from '@/lib/metadata';
import { BlogPageClient } from './BlogPageClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'blog');
}

export default function BlogPage() {
  return <BlogPageClient />;
}