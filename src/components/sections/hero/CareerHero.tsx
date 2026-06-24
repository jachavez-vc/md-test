import { ComponentType, SVGProps } from 'react'

interface CareerHeroProps {
  heading: string
  subtitle: string
  cta_primary: string
  cta_primary_href: string
  cta_secondary: string
  cta_secondary_href: string
  image_url: string
}

export default function CareerHero({
  heading,
  subtitle,
  cta_primary,
  cta_primary_href,
  cta_secondary,
  cta_secondary_href,
  image_url,
}: CareerHeroProps) {
  return (
    <div className="relative">
      <div className="mx-auto max-w-7xl">
        <div className="relative z-10 pt-14 lg:w-full lg:max-w-2xl">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 right-8 hidden h-full w-80 translate-x-1/2 transform fill-white lg:block"
          >
            <polygon points="0,0 90,0 50,100 0,100" />
          </svg>

          <div className="relative px-6 py-32 sm:py-40 lg:px-8 lg:py-56 lg:pr-0">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
              <h1 className="text-5xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-7xl">
                {heading}
              </h1>
              <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
                {subtitle}
              </p>
              <div className="mt-10 flex items-center gap-x-6">
                <a
                  href={cta_primary_href}
                  className="rounded-md bg-vc-magenta-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-vc-magenta-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vc-magenta-primary"
                >
                  {cta_primary}
                </a>
                <a href={cta_secondary_href} className="text-sm/6 font-semibold text-gray-900">
                  {cta_secondary} <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          alt=""
          src={image_url}
          className="aspect-3/2 object-cover lg:aspect-auto lg:size-full"
        />
      </div>
    </div>
  )
}
