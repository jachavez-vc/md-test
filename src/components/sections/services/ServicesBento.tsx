import { ComponentType, SVGProps } from 'react'

interface ServiceItem {
  id: string
  tag: string
  title: string
  description: string
  image_url: string
  colSpan: number
  isLarge: boolean
}

interface ServicesBentoProps {
  label: string
  title: string
  items: ServiceItem[]
}

export default function ServicesBento({
  label,
  title,
  items,
}: ServicesBentoProps) {
  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
        <h2 className="text-base/7 font-semibold text-vc-magenta-primary">{label}</h2>
        <p className="mt-2 max-w-lg text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
          {title}
        </p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">
          {items.map((item, index) => {
            const isFirstLarge = index === 0
            const isLastLarge = index === items.length - 1
            
            return (
              <div 
                key={item.id} 
                className={`flex p-px ${
                  item.colSpan === 4 
                    ? 'lg:col-span-4' 
                    : item.colSpan === 2 
                    ? 'lg:col-span-2' 
                    : 'lg:col-span-2'
                }`}
              >
                <div 
                  className={`w-full overflow-hidden rounded-lg bg-white shadow-sm outline outline-black/5 ${
                    isFirstLarge 
                      ? 'max-lg:rounded-t-4xl lg:rounded-tl-4xl' 
                      : isLastLarge 
                      ? 'max-lg:rounded-b-4xl lg:rounded-br-4xl'
                      : index === 1
                      ? 'lg:rounded-tr-4xl'
                      : index === 2
                      ? 'lg:rounded-bl-4xl'
                      : ''
                  }`}
                >
                  <img
                    alt=""
                    src={item.image_url}
                    className={`${item.isLarge ? 'h-80 object-cover object-left' : 'h-80 object-cover'}`}
                  />
                  <div className="p-10">
                    <h3 className="text-sm/4 font-semibold text-vc-magenta-primary">{item.tag}</h3>
                    <p className="mt-2 text-lg font-medium tracking-tight text-gray-900">{item.title}</p>
                    <p className="mt-2 max-w-lg text-sm/6 text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
