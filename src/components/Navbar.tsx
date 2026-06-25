'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from '@headlessui/react'
import {
  Bars3Icon,
  ChartPieIcon,
  CursorArrowRaysIcon,
  FingerPrintIcon,
  SquaresPlusIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon, PhoneIcon, PlayCircleIcon, RectangleGroupIcon } from '@heroicons/react/20/solid'

const products = [
  {
    name: 'No escala',
    description: 'Añades servidores y la performance sigue igual. Tu monolito acoplado es el cuello de botella, no la infraestructura.',
    href: 'scalability-solutions',
    icon: ChartPieIcon,
  },
  {
    name: 'Caídas en producción',
    description: 'Downtime no planeado. Sobrecargas. Errores en cascada que derriban todo. Tu sistema no tiene resiliencia.',
    href: 'outages',
    icon: CursorArrowRaysIcon,
  },
  { name: 'Rendimiento', 
    description: 'Los usuarios ven lag. La experiencia es frustrante. Abandonan antes de convertir. Tu latencia es una fuga de ingresos.', 
    href: '#', 
    icon: FingerPrintIcon 
  },
  {
    name: 'Legacy',
    description: 'Tu plataforma antigua no puede innovar. Todo toma meses. Los desarrolladores viven frustrados. El negocio espera.',
    href: '#',
    icon: SquaresPlusIcon,
  },
]
const callsToAction = [
  { name: '¿Cómo lo hacemos?', href: 'how-we-help', icon: PlayCircleIcon },
  { name: 'Contactar con ventas', href: 'contact-us', icon: PhoneIcon },
  { name: 'Todos los casos', href: 'all-cases', icon: RectangleGroupIcon },
]

const ideas = [
  {
    name: 'Entrada blog 1',
    description: 'Añades servidores y la performance sigue igual. Tu monolito acoplado es el cuello de botella, no la infraestructura.',
    href: '#',
    icon: ChartPieIcon,
  },
  {
    name: 'Entrada blog 2',
    description: 'Downtime no planeado. Sobrecargas. Errores en cascada que derriban todo. Tu sistema no tiene resiliencia.',
    href: '#',
    icon: CursorArrowRaysIcon,
  },
  { name: 'Entrada blog 3', 
    description: 'Los usuarios ven lag. La experiencia es frustrante. Abandonan antes de convertir. Tu latencia es una fuga de ingresos.', 
    href: '#', 
    icon: FingerPrintIcon 
  },
  {
    name: 'Entrada blog 4',
    description: 'Tu plataforma antigua no puede innovar. Todo toma meses. Los desarrolladores viven frustrados. El negocio espera.',
    href: '#',
    icon: SquaresPlusIcon,
  },
];

const callsToActionIdeas = [
  { name: '¿Cómo lo hacemos?', href: 'how-we-help', icon: PlayCircleIcon },
  { name: 'Contactar con ventas', href: 'contact-us', icon: PhoneIcon },
  { name: 'Ver todas', href: 'blog', icon: RectangleGroupIcon },
]

const problems = [
  {
    name: 'Equipo apagando fuegos',
    description: 'Añades servidores y la performance sigue igual. Tu monolito acoplado es el cuello de botella, no la infraestructura.',
    href: '#',
    icon: ChartPieIcon,
  },
  {
    name: 'Falta de visibilidad',
    description: 'Downtime no planeado. Sobrecargas. Errores en cascada que derriban todo. Tu sistema no tiene resiliencia.',
    href: '#',
    icon: CursorArrowRaysIcon,
  },
  { name: 'Coste de cambios', 
    description: 'Los usuarios ven lag. La experiencia es frustrante. Abandonan antes de convertir. Tu latencia es una fuga de ingresos.', 
    href: '#', 
    icon: FingerPrintIcon 
  },
  {
    name: 'Planificación a largo plazo',
    description: 'Tu plataforma antigua no puede innovar. Todo toma meses. Los desarrolladores viven frustrados. El negocio espera.',
    href: '#',
    icon: SquaresPlusIcon,
  },
]
const callsToActionProblems = [
  { name: '¿Cómo lo hacemos?', href: 'how-we-help', icon: PlayCircleIcon },
  { name: 'Contactar con ventas', href: 'contact-us', icon: PhoneIcon },
  { name: 'Ver todos', href: 'problems', icon: RectangleGroupIcon },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('nav');

  const switchLocale = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`)
    router.push(newPath)
  }

  const isActive = (href: string): boolean => {
    return pathname === href
  }

  return (
    <header className="fixed top-0 left-0 w-full isolate z-50 bg-white shadow-sm h-20">
      <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <a href={`/${locale}`} className="-m-1.5 p-1.5 flex items-center gap-1">
            <span className="sr-only">Virtual Cave</span>
            <img
              alt="Logo"
              src="/icon/favicon.ico"
              className="h-10 w-auto"
            />
            <span className="text-2xl font-medium text-gray-900">Virtual Cave</span>
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>
        
        <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-x-6">
            <PopoverGroup className="flex gap-x-6">
              <a href={`/${locale}/how-we-help`} className={`text-sm/6 font-medium text-gray-900 whitespace-nowrap ${isActive(`/${locale}/how-we-help`) || isActive(`/${locale}/como-ayudamos`) ? 'underline decoration-vc-magenta-deep underline-offset-10 decoration-2 ' : ''}`}>
                {t('how_we_help')}
              </a>
              <Popover>
                <PopoverButton className="flex items-center gap-x-1 text-sm/6 font-medium text-gray-900 whitespace-nowrap cursor-pointer">
                  {t('success_stories')}
                  <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                </PopoverButton>

                <PopoverPanel
                  transition
                  className="absolute inset-x-0 top-16 bg-white transition data-closed:-translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
                >
                  {/* Presentational element used to render the bottom shadow, if we put the shadow on the actual panel it pokes out the top, so we use this shorter element to hide the top of the shadow */}
                  <div aria-hidden="true" className="absolute inset-0 top-1/2 bg-white shadow-lg ring-1 ring-gray-900/5" />
                  <div className="relative bg-white">
                    <div className="mx-auto grid max-w-7xl grid-cols-4 gap-x-4 px-6 py-10 lg:px-8 xl:gap-x-8">
                      {products.map((item) => (
                        <div key={item.name} className="group relative rounded-lg p-6 text-sm/6 hover:bg-gray-50">
                          <div className="flex size-11 items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                            <item.icon aria-hidden="true" className="size-6 text-gray-600 group-hover:text-vc-magenta-primary" />
                          </div>
                          <a href={`/${locale}/${item.href}`} className="mt-6 block font-medium text-black">
                            {item.name}
                            <span className="absolute inset-0" />
                          </a>
                          <p className="mt-1 text-gray-600">{item.description}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gray-50">
                      <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-3 divide-x divide-gray-900/5 border-x border-gray-900/5">
                          {callsToAction.map((item) => (
                            <a
                              key={item.name}
                              href={item.href}
                              className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-medium text-gray-900 hover:bg-gray-100"
                            >
                              <item.icon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                              {item.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </PopoverPanel>
              </Popover>

              <Popover>
                <PopoverButton className="flex items-center gap-x-1 text-sm/6 font-medium text-gray-900 whitespace-nowrap cursor-pointer">
                  {t('ideas')}
                  <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                </PopoverButton>

                <PopoverPanel
                  transition
                  className="absolute inset-x-0 top-16 bg-white transition data-closed:-translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
                >
                  {/* Presentational element used to render the bottom shadow, if we put the shadow on the actual panel it pokes out the top, so we use this shorter element to hide the top of the shadow */}
                  <div aria-hidden="true" className="absolute inset-0 top-1/2 bg-white shadow-lg ring-1 ring-gray-900/5" />
                  <div className="relative bg-white">
                    <div className="mx-auto grid max-w-7xl grid-cols-4 gap-x-4 px-6 py-10 lg:px-8 xl:gap-x-8">
                      {ideas.map((item) => (
                        <div key={item.name} className="group relative rounded-lg p-6 text-sm/6 hover:bg-gray-50">
                          <div className="flex size-11 items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                            <item.icon aria-hidden="true" className="size-6 text-gray-600 group-hover:text-vc-magenta-primary" />
                          </div>
                          <a href={item.href} className="mt-6 block font-medium text-gray-900">
                            {item.name}
                            <span className="absolute inset-0" />
                          </a>
                          <p className="mt-1 text-gray-600">{item.description}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gray-50">
                      <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-3 divide-x divide-gray-900/5 border-x border-gray-900/5">
                          {callsToActionIdeas.map((item) => (
                            <a
                              key={item.name}
                              href={item.href}
                              className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-medium text-gray-900 hover:bg-gray-100"
                            >
                              <item.icon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                              {item.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </PopoverPanel>
              </Popover>

              <Popover>
                <PopoverButton className="flex items-center gap-x-1 text-sm/6 font-medium text-gray-900 whitespace-nowrap cursor-pointer">
                  {t('problems')}
                  <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                </PopoverButton>

                <PopoverPanel
                  transition
                  className="absolute inset-x-0 top-16 bg-white transition data-closed:-translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
                >
                  {/* Presentational element used to render the bottom shadow, if we put the shadow on the actual panel it pokes out the top, so we use this shorter element to hide the top of the shadow */}
                  <div aria-hidden="true" className="absolute inset-0 top-1/2 bg-white shadow-lg ring-1 ring-gray-900/5" />
                  <div className="relative bg-white">
                    <div className="mx-auto grid max-w-7xl grid-cols-4 gap-x-4 px-6 py-10 lg:px-8 xl:gap-x-8">
                      {problems.map((item) => (
                        <div key={item.name} className="group relative rounded-lg p-6 text-sm/6 hover:bg-gray-50">
                          <div className="flex size-11 items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                            <item.icon aria-hidden="true" className="size-6 text-gray-600 group-hover:text-vc-magenta-primary" />
                          </div>
                          <a href={item.href} className="mt-6 block font-medium text-gray-900">
                            {item.name}
                            <span className="absolute inset-0" />
                          </a>
                          <p className="mt-1 text-gray-600">{item.description}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gray-50">
                      <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-3 divide-x divide-gray-900/5 border-x border-gray-900/5">
                          {callsToActionProblems.map((item) => (
                            <a
                              key={item.name}
                              href={item.href}
                              className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-medium text-gray-900 hover:bg-gray-100"
                            >
                              <item.icon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                              {item.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </PopoverPanel>
              </Popover>
              
          <a href={`/${locale}/business-assessment`} className={`text-sm/6 font-medium text-gray-900 whitespace-nowrap ${isActive(`/${locale}/business-assessment`) || isActive(`/${locale}/diagnosis`) ? 'underline decoration-vc-magenta-deep underline-offset-10 decoration-2' : ''}`}>
            {t('diagnosis')}
          </a>
          <a href={`/${locale}/careers`} className={`text-sm/6 font-medium text-gray-900 whitespace-nowrap ${isActive(`/${locale}/careers`) || isActive(`/${locale}/carreras`) ? 'underline decoration-vc-magenta-deep underline-offset-10 decoration-2' : ''}`}>
            {t('talent')}
          </a>
          <a href={`/${locale}/contact-us`} className={`text-sm/6 font-medium text-gray-900 whitespace-nowrap ${isActive(`/${locale}/contact-us`) || isActive(`/${locale}/contacto`) ? 'underline decoration-vc-magenta-deep underline-offset-10 decoration-2' : ''}`}>
            {t('contact')}
          </a>
            </PopoverGroup>
            <span className="text-gray-300">|</span>
              <div className="flex gap-x-4 items-center">
                <button
                  onClick={() => switchLocale('es')}
                  className={`text-sm/6 font-medium whitespace-nowrap cursor-pointer ${
                    locale === 'es'
                      ? 'text-gray-900 underline decoration-vc-magenta-deep underline-offset-10 decoration-2'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  ES
                </button>
                <button
                  onClick={() => switchLocale('en')}
                  className={`text-sm/6 font-medium whitespace-nowrap cursor-pointer ${
                    locale === 'en'
                      ? 'text-gray-900 underline decoration-vc-magenta-deep underline-offset-10 decoration-2'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  EN
                </button>
              </div>
        </div>
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <a href={`/${locale}`} className="-m-1.5 p-1.5 flex items-center gap-1">
              <span className="sr-only">Virtual Cave</span>
              <img
                alt="Logo"
                src="/icon/favicon.ico"
                className="h-10 w-auto"
              />
              <span className="text-2xl font-medium text-gray-900">Virtual Cave</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <a href={`/${locale}/how-we-help`} className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-medium text-gray-900 hover:bg-gray-50 ${isActive(`/${locale}/how-we-help`) || isActive(`/${locale}/como-ayudamos`) ? 'underline decoration-vc-magenta-deep  underline-offset-10 decoration-2' : ''}`}>
                    {t('how_we_help')}
                </a>

                <Disclosure as="div" className="-mx-3">
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pr-3.5 pl-3 text-base/7 font-medium text-gray-900 hover:bg-gray-50">
                    {t('success_stories')}
                    <ChevronDownIcon aria-hidden="true" className="size-5 flex-none group-data-open:rotate-180" />
                  </DisclosureButton>
                  <DisclosurePanel className="mt-2 space-y-2">
                    {callsToAction.map((item) => (
                      <DisclosureButton
                        key={item.name}
                        as="a"
                        href={item.href}
                        className="block rounded-lg py-2 pr-3 pl-6 text-sm/7 font-medium text-gray-900 hover:bg-gray-50"
                      >
                        {item.name}
                      </DisclosureButton>
                    ))}
                  </DisclosurePanel>
                </Disclosure>

                <Disclosure as="div" className="-mx-3">
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pr-3.5 pl-3 text-base/7 font-medium text-gray-900 hover:bg-gray-50">
                    {t('ideas')}
                    <ChevronDownIcon aria-hidden="true" className="size-5 flex-none group-data-open:rotate-180" />
                  </DisclosureButton>
                  <DisclosurePanel className="mt-2 space-y-2">
                    {callsToActionIdeas.map((item) => (
                      <DisclosureButton
                        key={item.name}
                        as="a"
                        href={item.href}
                        className="block rounded-lg py-2 pr-3 pl-6 text-sm/7 font-medium text-gray-900 hover:bg-gray-50"
                      >
                        {item.name}
                      </DisclosureButton>
                    ))}
                  </DisclosurePanel>
                </Disclosure>

                <Disclosure as="div" className="-mx-3">
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pr-3.5 pl-3 text-base/7 font-medium text-gray-900 hover:bg-gray-50">
                    {t('problems')}
                    <ChevronDownIcon aria-hidden="true" className="size-5 flex-none group-data-open:rotate-180" />
                  </DisclosureButton>
                  <DisclosurePanel className="mt-2 space-y-2">
                    {callsToActionProblems.map((item) => (
                      <DisclosureButton
                        key={item.name}
                        as="a"
                        href={item.href}
                        className="block rounded-lg py-2 pr-3 pl-6 text-sm/7 font-medium text-gray-900 hover:bg-gray-50"
                      >
                        {item.name}
                      </DisclosureButton>
                    ))}
                  </DisclosurePanel>
                </Disclosure>
                <a href={`/${locale}/business-assessment`} className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-medium text-gray-900 hover:bg-gray-50 ${isActive(`/${locale}/business-assessment`) || isActive(`/${locale}/diagnosis`) ? 'underline decoration-vc-magenta-deep underline-offset-10 decoration-2' : ''}`}>
                    {t('diagnosis')}
                </a>
                <a href={`/${locale}/careers`} className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-medium text-gray-900 hover:bg-gray-50 ${isActive(`/${locale}/careers`) || isActive(`/${locale}/carreras`) ? 'underline decoration-vc-magenta-deep  underline-offset-10 decoration-2' : ''}`}>
                    {t('talent')}
                </a>
                <a href={`/${locale}/contact-us`} className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-medium text-gray-900 hover:bg-gray-50 ${isActive(`/${locale}/contact-us`) || isActive(`/${locale}/contacto`) ? 'underline decoration-vc-magenta-deep  underline-offset-10 decoration-2' : ''}`}>
                    {t('contact')}
                </a>

              </div>
              <div className="py-6 flex gap-x-4 items-center">
                <button
                  onClick={() => switchLocale('es')}
                  className={`text-base/7 font-medium whitespace-nowrap cursor-pointer ${
                    locale === 'es'
                      ? 'text-gray-900 underline decoration-vc-magenta-deep underline-offset-10 decoration-2'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  ES
                </button>
                <span className="text-gray-300 cursor-pointer">|</span>
                <button
                  onClick={() => switchLocale('en')}
                  className={`text-base/7 font-medium whitespace-nowrap cursor-pointer ${
                    locale === 'en'
                      ? 'text-gray-900 underline decoration-vc-magenta-deep underline-offset-10 decoration-2'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
