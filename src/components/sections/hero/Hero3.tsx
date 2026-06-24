interface Hero3Props {
  title: string
  description: string
  cta_button: string
  cta_link: string
  secondary_link: string
  secondary_text: string
  image_url: string
}

export default function Hero3({
  title,
  description,
  cta_button,
  cta_link,
  secondary_link,
  secondary_text,
  image_url,
}: Hero3Props) {
  return (
    <div className="relative bg-white h-screen">
      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8 h-full">
        <div className="px-6 pt-10 pb-24 sm:pb-32 lg:col-span-7 lg:px-0 lg:pt-0 lg:pb-0 xl:col-span-6 flex flex-col justify-center">
          <div className="mx-auto max-w-lg lg:mx-0">
            <h1 className="mt-24 text-5xl font-semibold tracking-tight text-pretty text-gray-900 sm:mt-10 sm:text-7xl">
              {title}
            </h1>
            <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
              {description}
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <a
                href={cta_link}
                className="rounded-md bg-vc-magenta-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-vc-magenta-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vc-magenta-primary"
              >
                {cta_button}
              </a>
              <a href={secondary_link} className="text-sm/6 font-semibold text-gray-900">
                {secondary_text} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
        <div className="relative lg:col-span-5 lg:-mr-8 xl:absolute xl:inset-0 xl:left-1/2 xl:mr-0">
          <img
            alt=""
            src={image_url}
            className="aspect-3/2 w-full bg-gray-50 object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          />
        </div>
      </div>
    </div>
  )
}
