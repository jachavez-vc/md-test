interface CallToActionGradientProps {
  title: string
  description: string
  cta_text: string
  cta_href: string
}

export default function CallToActionGradient({
  title,
  description,
  cta_text,
  cta_href,
}: CallToActionGradientProps) {
  return (
    <div id="posible_positions" className="bg-vc-navy py-16 sm:py-24">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mx-auto max-w-3xl text-center text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-center text-lg text-white">
          {description}
        </p>
        <form className="mx-auto mt-10 flex justify-center items-center max-w-md gap-x-4">
          <a
            href={cta_href}
            className="flex-none rounded-md bg-vc-magenta-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-vc-magenta-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vc-magenta-primary"
          >
            {cta_text}
          </a>
        </form>
        <svg
          viewBox="0 0 1024 1024"
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -z-10 size-256 -translate-x-1/2"
        >
          <circle r={512} cx={512} cy={512} fill="url(#759c1415-0410-454c-8f7c-9a820de03641)" fillOpacity="0.7" />
          <defs>
            <radialGradient
              r={1}
              cx={0}
              cy={0}
              id="759c1415-0410-454c-8f7c-9a820de03641"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(512 512) rotate(90) scale(512)"
            >
              <stop stopColor="#7775D6" />
              <stop offset={1} stopColor="#E935C1" stopOpacity={0} />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}
