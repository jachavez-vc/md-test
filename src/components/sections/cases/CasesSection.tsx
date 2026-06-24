import { ReactNode, ComponentType } from 'react';
import { ChevronRightIcon } from '@heroicons/react/20/solid';

interface Case {
  id: string;
  name: string;
  detail: string;
  cta: string;
  href: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

interface CasesSectionProps {
  title: ReactNode;
  description: ReactNode;
  cases: Case[];
  locale: string;
}

export function CasesSection({ title, description, cases, locale }: CasesSectionProps) {
  return (
    <div className="px-6 sm:px-10 lg:px-16 pt-16 pb-16">
      <div className="mx-auto max-w-2xl lg:max-w-none mb-8">
        <div className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-lg/8 text-gray-600">{description}</p>
        </div>
      </div>
      <ul role="list" className="divide-y divide-gray-100">
        {cases.map((caseItem) => (
          <li key={caseItem.id} className="relative py-5 hover:bg-gray-50">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="mx-auto flex max-w-4xl justify-between gap-x-6">
                <div className="flex min-w-0 gap-x-4">
                  <caseItem.icon aria-hidden={true} className="size-6 text-gray-600 group-hover:text-vc-magenta-primary" />
                  <div className="min-w-0 flex-auto">
                    <p className="text-sm/6 font-semibold text-gray-900">
                      <a href={`/${locale}/${caseItem.href}`}>
                        <span className="absolute inset-x-0 -top-px bottom-0" />
                        {caseItem.name}
                      </a>
                    </p>
                    <p className="mt-1 flex text-xs/5 text-gray-500">
                      <a href={`/${locale}/${caseItem.href}`} className="relative truncate">
                        {caseItem.detail}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-x-4">
                  <div className="hidden sm:flex sm:flex-col sm:items-end">
                    <p className="text-sm/6 text-gray-900">{caseItem.cta}</p>
                  </div>
                  <ChevronRightIcon aria-hidden={true} className="size-5 flex-none text-gray-400" />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
