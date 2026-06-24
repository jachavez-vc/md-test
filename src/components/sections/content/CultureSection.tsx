interface CultureSectionProps {
  title: string
  description: string
}

export default function CultureSection({ title, description }: CultureSectionProps) {
  return (
    <div className="bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="mt-2 text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
          {title}
        </h2>
        <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
          {description}
        </p>
      </div>
    </div>
  )
}
