interface Cta2Props {
  title: string
  subtitle: string
  button_text: string
  button_href: string
}

export default function Cta2({
  title,
  subtitle,
  button_text,
  button_href,
}: Cta2Props) {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:justify-between lg:px-8">
        <h4 className="max-w-2xl text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          {title}
        </h4>
        <p>{subtitle}</p>
        <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:shrink-0">
          <a
            href={button_href}
            className="rounded-md bg-vc-magenta-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-vc-magenta-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vc-magenta-deep"
          >
            {button_text}
          </a>
        </div>
      </div>
    </div>
  )
}
