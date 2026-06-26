import { ComponentType, SVGProps } from 'react'

interface Feature {
  name: string
  description: string
  href: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

interface Features1Props {
  label: string
  title: string
  description: string
  learn_more: string
  features: Feature[]
  idLearnMore?: string
}

export default function Features1({
  label,
  title,
  description,
  learn_more,
  features,
  idLearnMore
}: Features1Props) {
  return (
    <div id={idLearnMore} className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8 scroll-mt-20">
      <div className="mx-auto max-w-2xl lg:text-center">
        <h2 className="text-base/7 font-semibold text-vc-magenta-deep">{label}</h2>
        <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl lg:text-balance">
          {title}
        </p>
        <p className="mt-6 text-lg/8 text-gray-600">
          {description}
        </p>
      </div>
      <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.name} className="flex flex-col">
              <dt className="text-base/7 font-semibold text-gray-900">
                <div className="mb-6 flex size-10 items-center justify-center rounded-lg bg-vc-magenta-deep">
                  <feature.icon aria-hidden="true" className="size-6 text-white" />
                </div>
                {feature.name}
              </dt>
              <dd className="mt-1 flex flex-auto flex-col text-base/7 text-black">
                <p className="flex-auto">{feature.description}</p>
                <p className="mt-6">
                  <a
                    href={feature.href}
                    className="text-sm/6 font-semibold text-vc-magenta-deep hover:text-vc-magenta-primary"
                  >
                    {learn_more} <span aria-hidden="true">→</span>
                  </a>
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
