interface Metric {
  id: number
  stat: string
  emphasis: string
  rest: string
}

interface MetricsSectionProps {
  title: string
  subtitle: string
  description: string
  metrics: Metric[]
  image_url: string
}

export default function MetricsSection({
  title,
  subtitle,
  description,
  metrics,
  image_url,
}: MetricsSectionProps) {
  return (
    <div className="relative bg-gray-900">
      <div className="absolute inset-x-0 bottom-0 h-80 xl:top-0 xl:h-full">
        <div className="size-full xl:grid xl:grid-cols-2">
          <div className="h-full xl:relative xl:col-start-2">
            <img
              alt=""
              src={image_url}
              className="size-full object-cover opacity-25 xl:absolute xl:inset-0"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-gray-900 xl:inset-y-0 xl:left-0 xl:h-full xl:w-32 xl:bg-linear-to-r"
            />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-6 lg:max-w-7xl lg:px-8 xl:grid xl:grid-flow-col-dense xl:grid-cols-2 xl:gap-x-8">
        <div className="relative pt-12 pb-64 sm:pt-24 sm:pb-64 xl:col-start-1 xl:pb-24">
          <h2 className="text-base font-semibold">
            <span className="bg-linear-to-r from-vc-magenta-deep to-vc-magenta-primary bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-white">
            {subtitle}
          </p>
          <p className="mt-5 text-lg text-gray-300">
            {description}
          </p>
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
            {metrics.map((item) => (
              <p key={item.id}>
                <span className="block text-2xl font-bold text-white">{item.stat}</span>
                <span className="mt-1 block text-base text-gray-300">
                  <span className="font-medium text-white">{item.emphasis}</span> {item.rest}
                </span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
