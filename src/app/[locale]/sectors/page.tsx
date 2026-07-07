import { useTranslations } from 'next-intl';
import { Metadata } from 'next';
import { getPageMetadata } from '@/lib/metadata';
import Hero3 from '@/components/sections/hero/Hero3';
import Timeline from '@/components/sections/timeline/Timeline';
import CategoriesGrid from '@/components/sections/content/CategoriesGrid';
import FeaturesGrid from '@/components/sections/feature/FeaturesGrid';
import FeaturesWithTitle from '@/components/sections/feature/FeaturesWithTitle';
import Cta2 from '@/components/sections/cta/Cta2';



export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'sectores');
}


export default function SectorsPage() {
  const t = useTranslations('sectors');

  const products = [
  {
    id: 1,
    name: "Ecommerce y Retail",
    href: 'md',
    price: '$13',
    description: "Plataformas capaces de soportar millones de compras sin sacrificar velocidad y experiencia de usuario.",
    imageSrc: '/blog/entry1.png',
    imageAlt: 'Person using a pen to cross a task off a productivity paper card.',
  },
  {
    id: 2,
    name: "Recursos Humanos",
    href: 'md-url',
    price: '$64',
    description: "Descripción de Recursos Humanos",
    imageSrc: '/blog/entry1.png',
    imageAlt: 'Paper card sitting upright in walnut card holder on desk.',
  },
  {
    id: 3,
    name: "Sector 3",
    href: 'md',
    price: '$32',
    description: "Descripción de Sector 3",
    imageSrc: '/blog/entry1.png',
    imageAlt: 'Textured gray felt pouch for paper cards with snap button flap and elastic pen holder loop.',
  },
  {
    id: 4,
    name: "Sector 4",
    href: 'md-url',
    price: '$39',
    description: "Descripción de Sector 4",
    imageSrc: '/blog/entry5.png',
    imageAlt: 'Stack of 3 small drab green cardboard paper card refill boxes with white text.',
  },
  {
    id: 5,
    name: t(`entry.scalability.name`),
    href: 'md',
    price: '$35',
    description: t(`entry.scalability.detail`),
    imageSrc: '/blog/entry5.png',
    imageAlt: 'Hand holding black machined steel mechanical pencil with brass tip and top.',
  },
  {
    id: 6,
    name: "Sector 6",
    href: 'md-url',
    price: '$50',
    description: "Descripción de Sector 6",
    imageSrc: '/blog/entry6.png',
    imageAlt: 'Brass scissors with geometric design, black steel finger holes, and included upright brass stand.',
  },
]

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
]


  const posts = [
  {
    id: 1,
    title: t(`entry.scalability.name`),
    href: 'md',
    description:
      t(`entry.scalability.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Mar 16, 2026',
    datetime: '2026-03-16',
    category: { title: 'Java', href: 'md' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 2,
    title: t(`entry.downtime.name`),
    href: 'md-url',
    description: t(`entry.downtime.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Mar 10, 2026',
    datetime: '2026-03-10',
    category: { title: 'Architecture', href: 'md-url' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md-url',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 3,
    title: t(`entry.performance.name`),
    href: 'md',
    description:
      t(`entry.performance.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Feb 12, 2026', 
    datetime: '2026-02-12',
    category: { title: 'Github Actions', href: 'md' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 4,
    title: t(`entry.legacy.name`),
    href: '#',
    description:
      t(`entry.legacy.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Feb 12, 2026',
    datetime: '2026-02-12',
    category: { title: 'Devops', href: 'md-url' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md-url',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 5,
    title: t(`entry.scalability.name`),
    href: 'md',
    description:
      t(`entry.scalability.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Mar 16, 2026',
    datetime: '2026-03-16',
    category: { title: 'Java', href: 'md' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 6,
    title: t(`entry.downtime.name`),
    href: 'md-url',
    description: t(`entry.downtime.detail`),
    imageUrl:
      '/blog/entry6.png',
    date: 'Mar 10, 2026',
    datetime: '2026-03-10',
    category: { title: 'Architecture', href: 'md-url' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md-url',
      imageUrl:
        '/blog/user.png',
    },
  },
]

  return (
  
    <>
      <Hero3
        title="Tecnología diseñada para resolver los retos de cada sector."
        description=""
        cta_button="Contáctanos"
        cta_link='#'
        secondary_text="Ver casos de exito  "
        secondary_link='#'
        image_url="https://cdn.pixabay.com/photo/2016/03/04/19/36/gears-1236578_1280.jpg"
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

      {/* section3 section */}
      <Cta2
        title="Hola"
        subtitle="Como estás?"
        button_text="Contactanos"
        button_href="Ver casos de exito"
      />

    </>
    );
}
