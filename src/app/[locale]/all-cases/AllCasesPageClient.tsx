'use client';

import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { ComponentType } from 'react';
import {
  ChartPieIcon,
  CursorArrowRaysIcon,
  FingerPrintIcon,
  SquaresPlusIcon,
} from '@heroicons/react/24/outline';
import { CasesSection } from '@/components/sections/cases/CasesSection';

export function AllCasesPageClient() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('allCases');
  
  const caseHrefs: { [key: string]: string } = {
    scalability: 'scalability-solutions',
    downtime: 'outages',
    performance: 'scalability-solutions',
    legacy: 'scalability-solutions',
  };

  const caseIcons: { [key: string]: ComponentType<{ className?: string; 'aria-hidden'?: boolean }> } = {
    scalability: ChartPieIcon,
    downtime: CursorArrowRaysIcon,
    performance: FingerPrintIcon,
    legacy: SquaresPlusIcon,
  };

  const allCases = Object.entries(caseIcons).map(([key, icon]) => ({
    id: key,
    name: t(`cases.${key}.name`),
    detail: t(`cases.${key}.detail`),
    cta: t(`cases.${key}.cta`),
    imageUrl: '/img/pet.png',
    href: caseHrefs[key],
    lastSeen: null,
    icon: icon,
  }));
  
  
  return (
    <CasesSection
      title={t('title')}
      description={t('description')}
      cases={allCases}
      locale={locale}
    />
  );
}
