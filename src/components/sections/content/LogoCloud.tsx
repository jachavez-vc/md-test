interface Logo {
  alt: string
  src: string
}

interface LogoCloudProps {
  title: string
  logos: Logo[]
}

export default function LogoCloud({ title, logos }: LogoCloudProps) {
  return (
    <div className="bg-gray-100">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <p className="text-center text-base font-semibold text-gray-500">
          {title}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-5">
          {logos.map((logo, index) => (
            <div key={index} className="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <img
                alt={logo.alt}
                src={logo.src}
                className="h-12"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
