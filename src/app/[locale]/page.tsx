import {
  ArrowPathIcon,
  ChevronRightIcon,
  SparklesIcon,
  CloudArrowUpIcon,
  Cog6ToothIcon,
  FingerPrintIcon,
  LockClosedIcon,
  ServerIcon,
  ArrowUturnLeftIcon,
  DocumentChartBarIcon,
  InboxIcon,
  PencilSquareIcon,
  TrashIcon,
} from '@heroicons/react/20/solid'
import { BoltIcon, CalendarDaysIcon, UsersIcon } from '@heroicons/react/24/outline'
import { Metadata } from 'next';
import { getPageMetadata } from '@/lib/metadata';
import { useTranslations, useLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import Hero1 from '@/components/sections/hero/Hero1';
import Features1 from '@/components/sections/feature/Features1';
import Features2 from '@/components/sections/feature/Features2';
import Stats1 from '@/components/sections/stats/Stats1';
import Cta1 from '@/components/sections/cta/Cta1';
import FeaturesWithTitle from '@/components/sections/feature/FeaturesWithTitle';
import AlternatingFeatureSection from '@/components/sections/feature/AlternatingFeatureSection';
import GradientFeatureGrid from '@/components/sections/feature/GradientFeatureGrid';
import GradientFeatureGridNavy from '@/components/sections/feature/GradientFeatureGridNavy';
import AlternatingFeatureSectionMagenta from '@/components/sections/feature/AlternatingFeatureSectionMagenta';
import { DnaCompany } from '@/components/sections/content/DnaCompany';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'home');
}

const getLocalizedPath = (pathname: string, locale: string) => {
  const pathnames = routing.pathnames as Record<string, Record<string, string> | string>;
  const localePathname = pathnames[pathname];
  
  if (typeof localePathname === 'string') {
    return `/${locale}${localePathname}`;
  }
  
  const localizedPath = localePathname?.[locale];
  return `/${locale}${localizedPath || pathname}`;
};

export default function HomePage() {
  const t = useTranslations('home');
  const locale = useLocale();
/*
  const primaryFeatures = (t: ReturnType<typeof useTranslations>) => [
    {
      name: t('features1.items.item1.label'),
      description:
        t('features1.items.item1.description'),
      href: '#',
      icon: BoltIcon,
    },
    {
      name: t('features1.items.item2.label'),
      description:
        t('features1.items.item2.description'),
      href: '#',
      icon: UsersIcon,
    },
    {
      name: t('features1.items.item3.label'),
      description:
        t('features1.items.item3.description'),
      href: '#',
      icon: CalendarDaysIcon,
    },
  ];
  */

  const secondaryFeatures = [
    {
      name: t('features2.items.item1.name'),
      description: t('features2.items.item1.description'),
      icon: CloudArrowUpIcon,
    },
    {
      name: t('features2.items.item2.name'),
      description: t('features2.items.item2.description'),
      icon: LockClosedIcon,
    },
    {
      name: t('features2.items.item3.name'),
      description: t('features2.items.item3.description'),
      icon: ArrowPathIcon,
    },
    {
      name: t('features2.items.item4.name'),
      description: t('features2.items.item4.description'),
      icon: FingerPrintIcon,
    },
    {
      name: t('features2.items.item5.name'),
      description: t('features2.items.item5.description'),
      icon: Cog6ToothIcon,
    },
    {
      name: t('features2.items.item6.name'),
      description: t('features2.items.item6.description'),
      icon: ServerIcon,
    },
  ];
/*
  const stats = (t: ReturnType<typeof useTranslations>) => [
    { id: 1, name: t('stats.uptime'), value: '99.9%' },
    { id: 2, name: t('stats.mttr'), value: '-60%' },
    { id: 3, name: t('stats.response'), value: '15m' },
  ]
  */

/*
  const features = [
    {
      name: 'Push to deploy',
      description:
        'Commodo nec sagittis tortor mauris sed. Turpis tortor quis scelerisque diam id accumsan nullam tempus. Pulvinar etiam lacus volutpat eu.',
      href: '#',
      icon: CloudArrowUpIcon,
    },
    {
      name: 'SSL certificates',
      description:
        'Pellentesque enim a commodo malesuada turpis eleifend risus. Facilisis donec placerat sapien consequat tempor fermentum nibh.',
      href: '#',
      icon: LockClosedIcon,
    },
    {
      name: 'Simple queues',
      description:
        'Pellentesque sit elit congue ante nec amet. Dolor aenean curabitur viverra suspendisse iaculis eget. Nec mollis placerat ultricies euismod.',
      href: '#',
      icon: ArrowPathIcon,
    },
  ]
*/

const featureNavy = [
    {
      name: t('featureNavy.items.item1.title'),
      description: t('featureNavy.items.item1.description'),
      icon: InboxIcon,
    },
    {
      name: t('featureNavy.items.item2.title'),
      description: t('featureNavy.items.item2.description'),
      icon: UsersIcon,
    },
    {
      name: t('featureNavy.items.item3.title'),
      description: t('featureNavy.items.item3.description'),
      icon: TrashIcon,
    },
    {
      name: t('featureNavy.items.item4.title'),
      description: t('featureNavy.items.item4.description'),
      icon: PencilSquareIcon,
    },
    {
      name: t('featureNavy.items.item5.title'),
      description: t('featureNavy.items.item5.description'),
      icon: DocumentChartBarIcon,
    },
    {
      name: t('featureNavy.items.item6.title'),
      description: t('featureNavy.items.item6.description'),
      icon: ArrowUturnLeftIcon,
    },
  ];

  const stats1 = [
    { label: t('dna_company.stats.0.label'), value: t('dna_company.stats.0.value') },
    { label: t('dna_company.stats.1.label'), value: t('dna_company.stats.1.value') },
    { label: t('dna_company.stats.2.label'), value: t('dna_company.stats.2.value') },
  ];

  const people = [
    {
      name: 'Arquitectura',
      role: 'Lo esencial para escalar',
      imageUrl:
        'https://cdn.pixabay.com/photo/2023/05/18/18/45/building-8003029_1280.jpg',
      bio: 'Diseño de arquitecturas robustas, escalables y seguras que sostienen el crecimiento de tus sistemas digitales.',
    },
    {
      name: 'Desarrollo',
      role: 'Código limpio mantenible y escalable',
      imageUrl:
        'https://cdn.pixabay.com/photo/2016/11/19/14/00/code-1839406_1280.jpg',
      bio: 'Hechos para escalar tu negocio con tecnología eficiente y a medida.',
    },
    {
      name: 'DevOps',
      role: 'Poner en marcha sin sudar',
      imageUrl:
        'https://cdn.pixabay.com/photo/2015/02/15/20/03/lens-637558_1280.jpg',
      bio: 'Optimización de infraestructuras y despliegues automatizados para acelerar entregas, mejorar estabilidad y escalar sin fricciones.',
    },
    {
      name: 'Automatización con IA',
      role: 'Mejora procesos y aumenta eficiencia',
      imageUrl:
        'https://cdn.pixabay.com/photo/2023/10/04/09/44/ai-generated-8293344_1280.jpg',
      bio: 'Implementamos automatización inteligente e inteligencia artificial para optimizar procesos, reducir costes y multiplicar la eficiencia.',
    },
  ];

  const featuresSectors = [
    {
      name: 'Retail',
      description: 'Today, Next, and Someday cards allow you to defer your dreams into the future.',
      imageSrc: 'https://cdn.pixabay.com/photo/2015/01/07/10/57/mall-591337_1280.jpg',
      imageAlt: 'Green cardstock box containing white, beige, and brown cards.',
    },
    {
      name: 'Fintech',
      description: 'Each refill pack contains plenty of cards to last you a month of procrastination.',
      imageSrc: 'https://cdn.pixabay.com/photo/2021/08/06/00/37/stock-trading-6525081_1280.jpg',
      imageAlt: 'Green cardstock box open with 50 cards inside.',
    },
    {
      name: 'Energia',
      description: 'Flip a card over to doodle during meetings when you should be listening.',
      imageSrc: 'https://cdn.pixabay.com/photo/2016/05/19/20/00/osorio-wind-farm-1403824_1280.jpg',
      imageAlt: 'Detail of white today card, beige next card, and brown someday card with dot grid.',
    },
    {
      name: 'Hoteles',
      description: 'Subscribe and save on routine refill packs to keep you productive all year long.',
      imageSrc: 'https://cdn.pixabay.com/photo/2013/04/18/14/39/ship-105596_1280.jpg',
      imageAlt: 'Stack of three green cardstock boxes with 3 hole cutouts showing cards inside.',
    },
    {
      name: 'E-commerce',
      description: 'Each refill pack contains plenty of cards to last you a month of procrastination.',
      imageSrc: 'https://cdn.pixabay.com/photo/2024/04/05/05/16/e-commerce-8676517_1280.jpg',
      imageAlt: 'Green cardstock box open with 50 cards inside.',
    },
    {
      name: 'RRHH',
      description: 'Flip a card over to doodle during meetings when you should be listening.',
      imageSrc: 'https://cdn.pixabay.com/photo/2023/06/22/07/59/women-8080878_1280.png',
      imageAlt: 'Stack of three green cardstock boxes with 3 hole cutouts showing cards inside.',
    },
    {
      name: 'Tour Operador',
      description: 'Today, Next, and Someday cards allow you to defer your dreams into the future.',
      imageSrc: 'https://cdn.pixabay.com/photo/2020/02/20/20/27/beach-4865786_1280.jpg',
      imageAlt: 'Stack of three green cardstock boxes with 3 hole cutouts showing cards inside.',
    },
  ]

  return (
    <div className="bg-white">
      <main>
        {/* Hero section */}
        <Hero1 
          title={t('hero.title')}
          subtitle={t('hero.subtitle')}
          cta={t('hero.cta')}
          cta_secondary={t('hero.cta_secondary')}
          cta_section="#feature1"
          //backgroundImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2830&q=80&blend=fff&sat=-100&exp=15&blend-mode=overlay"
          backgroundImage="/img/hero1.webp"
        />

        <div className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
            <h2 className="text-base/7 font-semibold text-vc-magenta-primary">{t('bento.title')}</h2>
            <p className="mt-2 max-w-lg text-4xl font-semibold tracking-tight text-pretty text-gray-950 sm:text-5xl">
              {t('bento.subtitle')}
            </p>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">
              <div className="relative lg:col-span-3">
                <div className="absolute inset-0 rounded-lg bg-white max-lg:rounded-t-4xl lg:rounded-tl-4xl" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)] lg:rounded-tl-[calc(2rem+1px)]">
                  <img
                    alt=""
                    src="https://cdn.pixabay.com/photo/2016/03/27/19/03/rock-climbing-1283693_1280.jpg"
                    className="h-80 object-cover object-left"
                  />
                  <div className="p-10 pt-4">
                    <h3 className="text-sm/4 font-semibold text-vc-magenta-primary">{t('bento.items.item1.subtitle')}</h3>
                    <p className="mt-2 text-lg font-medium tracking-tight text-gray-950">{t('bento.items.item1.title')}</p>
                    <p className="mt-2 max-w-lg text-sm/6 text-gray-600">
                      {t('bento.items.item1.description')}
                    </p>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-lg shadow-sm outline outline-black/5 max-lg:rounded-t-4xl lg:rounded-tl-4xl" />
              </div>
              <div className="relative lg:col-span-3">
                <div className="absolute inset-0 rounded-lg bg-white lg:rounded-tr-4xl" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-tr-[calc(2rem+1px)]">
                  <img
                    alt=""
                    src="https://cdn.pixabay.com/photo/2016/11/27/21/42/stock-1863880_1280.jpg"
                    className="h-80 object-cover object-left lg:object-right"
                  />
                  <div className="p-10 pt-4">
                    <h3 className="text-sm/4 font-semibold text-vc-magenta-primary">{t('bento.items.item2.title')}</h3>
                    <p className="mt-2 text-lg font-medium tracking-tight text-gray-950">{t('bento.items.item2.subtitle')}</p>
                    <p className="mt-2 max-w-lg text-sm/6 text-gray-600">
                      {t('bento.items.item2.description')}
                    </p>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-lg shadow-sm outline outline-black/5 lg:rounded-tr-4xl" />
              </div>
              <div className="relative lg:col-span-2">
                <div className="absolute inset-0 rounded-lg bg-white lg:rounded-bl-4xl" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-bl-[calc(2rem+1px)]">
                  <img
                    alt=""
                    src="https://cdn.pixabay.com/photo/2022/12/22/10/14/mining-7671908_1280.jpg"
                    className="h-80 object-cover object-left"
                  />
                  <div className="p-10 pt-4">
                    <h3 className="text-sm/4 font-semibold text-vc-magenta-primary">{t('bento.items.item3.title')}</h3>
                    <p className="mt-2 text-lg font-medium tracking-tight text-gray-950">{t('bento.items.item3.subtitle')}</p>
                    <p className="mt-2 max-w-lg text-sm/6 text-gray-600">
                      {t('bento.items.item3.description')}
                    </p>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-lg shadow-sm outline outline-black/5 lg:rounded-bl-4xl" />
              </div>
              <div className="relative lg:col-span-2">
                <div className="absolute inset-0 rounded-lg bg-white" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
                  <img
                    alt=""
                    src="https://cdn.pixabay.com/photo/2016/11/23/04/53/firefighters-1851945_1280.jpg"
                    className="h-80 object-cover"
                  />
                  <div className="p-10 pt-4">
                    <h3 className="text-sm/4 font-semibold text-vc-magenta-primary">{t('bento.items.item4.title')}</h3>
                    <p className="mt-2 text-lg font-medium tracking-tight text-gray-950">{t('bento.items.item4.subtitle')}</p>
                    <p className="mt-2 max-w-lg text-sm/6 text-gray-600">
                      {t('bento.items.item4.description')}
                    </p>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-lg shadow-sm outline outline-black/5" />
              </div>
              <div className="relative lg:col-span-2">
                <div className="absolute inset-0 rounded-lg bg-white max-lg:rounded-b-4xl lg:rounded-br-4xl" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-br-[calc(2rem+1px)]">
                  <img
                    alt=""
                    src="https://cdn.pixabay.com/photo/2022/07/07/11/53/purchase-7307064_1280.jpg"
                    className="h-80 object-cover"
                  />
                  <div className="p-10 pt-4">
                    <h3 className="text-sm/4 font-semibold text-vc-magenta-primary">{t('bento.items.item5.title')}</h3>
                    <p className="mt-2 text-lg font-medium tracking-tight text-gray-950">{t('bento.items.item5.subtitle')}</p>
                    <p className="mt-2 max-w-lg text-sm/6 text-gray-600">
                      {t('bento.items.item5.description')}
                    </p>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-lg shadow-sm outline outline-black/5 max-lg:rounded-b-4xl lg:rounded-br-4xl" />
              </div>
            </div>
          </div>
        </div>

        {/*  */}

        <div className="bg-vc-magenta-primary px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">{t('reframe.title')}</h2>
            <p className="mt-8 text-lg font-medium text-pretty text-white sm:text-xl/8">
              {t('reframe.detail')}
            </p>
          </div>
        </div>

        {/* DNACOMPANY */}

        <DnaCompany
                title={t('dna_company.title')}
                paragraphs={[
                  t('dna_company.paragraphs.0'),
                  t('dna_company.paragraphs.1'),
                  t('dna_company.paragraphs.2'),
                ]}
                stats={stats1}
              />

        <GradientFeatureGridNavy
            title={t('featureNavy.title')}
            subtitle={t('featureNavy.subtitle')}
            features={featureNavy}
        />
        
        <div className="bg-white px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl sm:text-center">
            <h2 className="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
              Servicios que marcan la diferencia
            </h2>
            <p className="mt-6 text-lg/8 text-gray-600">
              Desde la arquitectura de software hasta la automatización con inteligencia artificial, nuestro equipo de expertos está listo para brindarte soluciones innovadoras y personalizadas.
            </p>
          </div>
          <ul
            role="list"
            className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-x-6 gap-y-20 sm:grid-cols-2 lg:max-w-4xl lg:gap-x-8 xl:max-w-none"
          >
            {people.map((person) => (
              <li key={person.name} className="flex flex-col gap-6 xl:flex-row">
                <img
                  alt=""
                  src={person.imageUrl}
                  className="aspect-4/5 w-52 flex-none rounded-2xl object-cover outline-1 -outline-offset-1 outline-black/5"
                />
                <div className="flex-auto">
                  <h3 className="text-lg/8 font-semibold tracking-tight text-gray-900">{person.name}</h3>
                  <p className="text-base/7 text-gray-600">{person.role}</p>
                  <p className="mt-6 text-base/7 text-gray-600">{person.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

        <AlternatingFeatureSectionMagenta
          title='Entiende mejor tus necesidades'
          description={t('alternatingFeatures.1.description')}
          cta_text={t('alternatingFeatures.1.cta_text')}
          cta_href="#"
          quote={t('alternatingFeatures.1.quote')}
          image_url="https://cdn.pixabay.com/photo/2020/05/31/19/53/light-bulb-5244001_1280.jpg"
          image_alt="Customer profile user interface"
          icon={SparklesIcon}
          imagePosition="left"
        />

        {/* Feature section */}
        <Features2
          label={t('features2.label')}
          title={t('features2.title')}
          description={t('features2.description')}
          features={secondaryFeatures}
        />


        <div className="bg-vc-navy">
          <div className="mx-auto max-w-2xl px-4 py-24 sm:px-6 sm:py-32 lg:max-w-7xl lg:px-8">
            <div className="max-w-3xl">
              <h2 id="features-heading" className="font-medium text-white">
                Sectores
              </h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Experiencia en los siguientes sectores</p>
              <p className="mt-4 text-gray-300">
                A lo largo de los años, hemos trabajado con empresas de diversos sectores, ayudándolas a superar desafíos tecnológicos y a escalar sus operaciones de manera eficiente.
              </p>
            </div>

            <div className="mt-11 grid grid-cols-1 items-start gap-x-6 gap-y-16 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
              {featuresSectors.map((feature) => (
                <div key={feature.name} className="flex flex-col-reverse">
                  <div className="mt-6">
                    <h3 className="text-sm font-medium text-white">{feature.name}</h3>
                    <p className="mt-2 text-sm text-gray-300">{feature.description}</p>
                  </div>
                  <img
                    alt={feature.imageAlt}
                    src={feature.imageSrc}
                    className="aspect-square w-full rounded-lg bg-gray-100 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        

        {/* Stats */}
        {/*
        <Stats1
          label={t('stats.label')}
          title={t('stats.title')}
          description={t('stats.description')}
          stats={statsData}
        />
        */}

        {/* CTA section */}
        <Cta1
          title={t('cta1.title')}
          description={t('cta1.description')}
          button={t('cta1.button')}
          button_href={getLocalizedPath('/contact-us', locale)}
          secondary={t('cta1.secondary')}
          secondary_href={getLocalizedPath('/problems', locale)}
        />
      </main>

    </div>
  )
}