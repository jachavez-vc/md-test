interface Button {
  text: string
  href: string
  variant?: 'primary' | 'secondary' // primary = gradient magenta, secondary = indigo-50
}

interface FinalCTAProps {
  title_line1: string
  title_line2: string
  buttons: Button[]
}

export default function FinalCTA({
  title_line1,
  title_line2,
  buttons,
}: FinalCTAProps) {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24 lg:flex lg:max-w-7xl lg:items-center lg:justify-between lg:px-8">
        <h2 className="text-4xl font-bold tracking-tight text-gray-900">
          <span className="block">{title_line1}</span>
          <span className="-mb-1 block bg-linear-to-r from-vc-magenta-deep to-vc-magenta-primary bg-clip-text pb-1 text-transparent">
            {title_line2}
          </span>
        </h2>
        <div className="mt-6 space-y-4 sm:flex sm:space-y-0 sm:space-x-5">
          {buttons.map((button, index) => (
            <a
              key={index}
              href={button.href}
              className={`flex items-center justify-center rounded-md border border-transparent px-4 py-3 text-base font-medium shadow-xs ${
                button.variant === 'secondary'
                  ? 'bg-indigo-50 text-vc-magenta-deep hover:bg-indigo-100'
                  : 'bg-linear-to-r from-vc-magenta-deep to-vc-magenta-deep bg-origin-border text-white hover:from-vc-magenta-primary hover:to-vc-magenta-primary'
              }`}
            >
              {button.text}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
