'use client';

import { useTranslations } from 'next-intl';
import { ChevronRightIcon } from '@heroicons/react/20/solid'
import { useParams } from 'next/navigation';
import {
  Bars3Icon,
  ChartPieIcon,
  CursorArrowRaysIcon,
  FingerPrintIcon,
  SquaresPlusIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'

export function ProblemsPageClient() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('problems');
  
  const caseHrefs: { [key: string]: string } = {
    scalability: 'scalability-solutions',
    downtime: 'scalability-solutions',
    performance: 'scalability-solutions',
    legacy: 'scalability-solutions',
  };

  const caseIcons: { [key: string]: any } = {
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
    <div className="px-6 sm:px-10 lg:px-16 pt-16 pb-16">
        <div className="mx-auto max-w-2xl lg:max-w-none mb-8">
          <div className="text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
              {t('title')}
            </h1>
            <p className="mt-4 text-lg/8 text-gray-600">{t('description')}</p>
          </div>
        </div>
      <ul role="list" className="divide-y divide-gray-100">
      {allCases.map((cases) => (
        <li key={cases.id} className="relative py-5 hover:bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-4xl justify-between gap-x-6">
              <div className="flex min-w-0 gap-x-4">
                <cases.icon aria-hidden="true" className="size-6 text-gray-600 group-hover:text-vc-magenta-primary" />
                <div className="min-w-0 flex-auto">
                  <p className="text-sm/6 font-semibold text-gray-900">
                    <a href={`/${locale}/${cases.href}`}>
                      <span className="absolute inset-x-0 -top-px bottom-0" />
                      {cases.name}
                    </a>
                  </p>
                  <p className="mt-1 flex text-xs/5 text-gray-500">
                    <a href={`/${locale}/${cases.href}`} className="relative truncate">
                      {cases.detail}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-x-4">
                <div className="hidden sm:flex sm:flex-col sm:items-end">
                  <p className="text-sm/6 text-gray-900">{cases.cta}</p>
                </div>
                <ChevronRightIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
    </div>
  );
}
