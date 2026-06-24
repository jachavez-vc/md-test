interface JournalFeature {
  name: string
  description: string
}

interface JournalFeaturesProps {
  label: string
  title: string
  description: string
  image_url: string
  features: JournalFeature[]
}

export default function JournalFeatures({
  label,
  title,
  description,
  image_url,
  features,
}: JournalFeaturesProps) {
  return (
    <div className="bg-white">
      <section aria-labelledby="features-heading" className="relative">
        <img
          alt=""
          src={image_url}
          className="aspect-3/2 w-full object-cover sm:aspect-5/2 lg:absolute lg:aspect-auto lg:h-full lg:w-1/2 lg:pr-4 xl:pr-16"
        />

        <div className="mx-auto max-w-2xl px-4 pt-16 pb-24 sm:px-6 sm:pb-32 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8 lg:pt-32">
          <div className="lg:col-start-2">
            <h2 id="features-heading" className="font-medium text-gray-500">
              {label}
            </h2>
            <p className="mt-4 text-4xl font-bold tracking-tight text-gray-900">{title}</p>
            <p className="mt-4 text-gray-500">
              {description}
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 text-sm sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.name}>
                  <dt className="font-medium text-gray-900">{feature.name}</dt>
                  <dd className="mt-2 text-gray-500">{feature.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  )
}
