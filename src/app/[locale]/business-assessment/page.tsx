import { useTranslations } from 'next-intl';
import { Metadata } from 'next';
import { getPageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'diagnostico');
}

export default function DiagnosisPage() {
  const t = useTranslations('diagnosis');
  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </div>
  );
}
