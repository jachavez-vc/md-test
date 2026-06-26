import { ComponentType, SVGProps } from 'react'

interface AlternatingFeatureSectionProps {
  title: string
  description: string
  cta_text: string
  cta_href: string
  quote: string
  image_url: string
  image_alt: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  imagePosition?: 'left' | 'right' // default 'right'
}

export default function AlternatingFeatureSection({
  title,
  description,
  cta_text,
  cta_href,
  quote,
  image_url,
  image_alt,
  icon: Icon,
  imagePosition = 'right',
}: AlternatingFeatureSectionProps) {
  const isImageRight = imagePosition === 'right'
  
  return (
    <div className="relative overflow-hidden pt-16 pb-32 bg-vc-magenta-primary">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-vc-magenta-primary" />
      <div className="relative">
        <div
          className={`lg:mx-auto lg:grid lg:max-w-7xl lg:grid-flow-col-dense lg:grid-cols-2 lg:gap-24 lg:px-8 ${
            !isImageRight ? 'flex-row-reverse' : ''
          }`}
        >
          <div
            className={`mx-auto max-w-xl px-6 lg:mx-0 lg:max-w-none lg:px-0 lg:py-16  ${
              !isImageRight ? 'lg:col-start-2' : ''
            }`}
          >
            <div>
              <div>
                <span className="flex size-12 items-center justify-center rounded-md bg-linear-to-r from-vc-magenta-deep to-vc-magenta-deep">
                  <Icon aria-hidden="true" className="size-6 text-white" />
                </span>
              </div>
              <div className="mt-6 bg-vc-magenta-primary">
                <h2 className="text-3xl font-bold tracking-tight text-white">{title}</h2>
                <p className="mt-4 text-lg text-white">
                  {description}
                </p>
              </div>
            </div>
            <div className="mt-8 border-t bg-vc-magenta-primary border-gray-200 pt-6">
              <blockquote>
                <div>
                  <p className="text-base text-white">
                    &ldquo;{quote}&rdquo;
                  </p>
                </div>
              </blockquote>
            </div>
          </div>
          <div className={`mt-12 sm:mt-16 ${isImageRight ? 'lg:mt-0' : 'lg:col-start-1 lg:mt-0'}`}>
            <div
              className={`${
                isImageRight
                  ? '-mr-48 pl-6 md:-mr-16 lg:relative lg:m-0 lg:h-full lg:px-0'
                  : '-ml-48 pr-6 md:-ml-16 lg:relative lg:m-0 lg:h-full lg:px-0'
              }`}
            >
              <img
                alt={image_alt}
                src={image_url}
                className={`w-full rounded-xl shadow-xl ring-1 ring-black/5 ${
                  isImageRight
                    ? 'lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none'
                    : 'lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
