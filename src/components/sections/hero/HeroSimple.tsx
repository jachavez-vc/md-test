import { ReactNode } from 'react';
import { ChevronRightIcon } from '@heroicons/react/20/solid';

interface HeroSimpleProps {
  badgeLabel?: string;
  badgeContent?: string;
  title: string;
  description: string;
  primaryButtonText: string;
  primaryButtonHref?: string;
  secondaryButtonText: string;
  secondaryButtonHref?: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  badgeIcon?: ReactNode;
}

export default function HeroSimple({
  badgeLabel = "What's new",
  badgeContent = "Just shipped v1.0",
  title,
  description,
  primaryButtonText,
  primaryButtonHref = "#",
  secondaryButtonText,
  secondaryButtonHref = "#",
  imageSrc,
  imageAlt,
  imageWidth = 2432,
  imageHeight = 1442,
  badgeIcon,
}: HeroSimpleProps) {
  return (
    <div className="relative isolate overflow-hidden bg-white">
      <svg
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full mask-[radial-gradient(100%_100%_at_top_right,white,transparent)] stroke-gray-200"
      >
        <defs>
          <pattern
            x="50%"
            y={-1}
            id="hero-pattern"
            width={200}
            height={200}
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <rect fill="url(#hero-pattern)" width="100%" height="100%" strokeWidth={0} />
      </svg>
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-24 sm:pb-32 lg:flex lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:shrink-0 lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <a href="#" className="inline-flex space-x-6">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm/6 font-semibold text-vc-magenta-deep ring-1 ring-indigo-600/20 ring-inset">
                {badgeLabel}
              </span>
              <span className="inline-flex items-center space-x-2 text-sm/6 font-medium text-gray-600">
                <span>{badgeContent}</span>
                {badgeIcon ? badgeIcon : <ChevronRightIcon aria-hidden="true" className="size-5 text-gray-400" />}
              </span>
            </a>
          </div>
          <h1 className="mt-10 text-5xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-7xl">
            {title}
          </h1>
          <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
            {description}
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <a
              href={primaryButtonHref}
              className="rounded-md bg-vc-magenta-deep px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-vc-magenta-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              {primaryButtonText}
            </a>
            <a href={secondaryButtonHref} className="text-sm/6 font-semibold text-gray-900">
              {secondaryButtonText} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:mt-0 lg:mr-0 lg:ml-10 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-gray-900/10 ring-inset lg:-m-4 lg:rounded-2xl lg:p-4">
              <img
                alt={imageAlt}
                src={imageSrc}
                width={imageWidth}
                height={imageHeight}
                className="w-304 rounded-md bg-gray-50 shadow-xl ring-1 ring-gray-900/10"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
