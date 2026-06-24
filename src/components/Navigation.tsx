'use client';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();

  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#f0f0f0' }}>
      <Link href={`/${locale}`}>{t('home')}</Link>
      <Link href={`/${locale}/contacto`}>{t('contact')}</Link>
      <Link href={`/${locale}/nosotros`}>{t('about')}</Link>
      <Link href={`/${locale}/landing`}>{t('landing')}</Link>
    </nav>
  );
}