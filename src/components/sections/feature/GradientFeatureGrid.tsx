import { ComponentType, SVGProps } from 'react'

interface GradientFeature {
  name: string
  description: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

interface GradientFeatureGridProps {
  title: string
  subtitle: string
  features: GradientFeature[]
}

export default function GradientFeatureGrid({
  title,
  subtitle,
  features,
}: GradientFeatureGridProps) {
  return (
    <div className="bg-linear-to-r from-vc-magenta-deep to-vc-magenta-primary">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:pt-20 sm:pb-24 lg:max-w-7xl lg:px-8 lg:pt-24">
        <h2 className="text-3xl font-bold tracking-tight text-white">{title}</h2>
        <p className="mt-4 max-w-3xl text-lg text-purple-200">
          {subtitle}
        </p>
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16">
          {features.map((feature) => (
            <div key={feature.name}>
              <div>
                <span className="flex size-12 items-center justify-center rounded-md bg-white/10">
                  <feature.icon aria-hidden="true" className="size-6 text-white" />
                </span>
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-medium text-white">{feature.name}</h3>
                <p className="mt-2 text-base text-purple-200">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
