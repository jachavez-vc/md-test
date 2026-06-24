interface Stat {
  id: number
  name: string
  value: string
}

interface Stats1Props {
  label: string
  title: string
  description: string
  stats: Stat[]
}

export default function Stats1({
  label,
  title,
  description,
  stats,
}: Stats1Props) {
  return (
    <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8">
      <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
        <h2 className="text-base/8 font-semibold text-vc-magenta-deep">{label}</h2>
        <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
          {title}
        </p>
        <p className="mt-6 text-lg/8 text-gray-700">
          {description}
        </p>
      </div>
      <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 text-gray-900 sm:mt-20 sm:grid-cols-2 sm:gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.id} className="flex flex-col gap-y-3 border-l border-gray-900/15 pl-6">
            <dt className="text-sm/6">{stat.name}</dt>
            <dd className="order-first text-3xl font-semibold tracking-tight">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
