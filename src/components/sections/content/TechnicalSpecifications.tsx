interface SpecItem {
  name: string
  description: string
}

interface TechnicalSpecificationsProps {
  title: string
  description: string
  image_url: string
  specs: SpecItem[]
}

export default function TechnicalSpecifications({
  title,
  description,
  image_url,
  specs,
}: TechnicalSpecificationsProps) {
  return (
    <div className="bg-white">
      <div aria-hidden="true" className="relative">
        <img
          alt=""
          src={image_url}
          className="h-96 w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-white" />
      </div>

      <div className="relative mx-auto -mt-12 max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-4xl">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{title}</h2>
          <p className="mt-4 text-gray-500">
            {description}
          </p>
        </div>

        <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-y-16 lg:max-w-none lg:grid-cols-3 lg:gap-x-8">
          {specs.map((spec) => (
            <div key={spec.name} className="border-t border-gray-200 pt-4">
              <dt className="font-medium text-gray-900">{spec.name}</dt>
              <dd className="mt-2 text-sm text-gray-500">{spec.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
