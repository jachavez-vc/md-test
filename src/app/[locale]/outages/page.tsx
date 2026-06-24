import { useTranslations } from 'next-intl';
import { Metadata } from 'next';
import { ArrowPathIcon, CloudArrowUpIcon, LockClosedIcon } from '@heroicons/react/20/solid'
import { getPageMetadata } from '@/lib/metadata';
import HeroSimple from '@/components/sections/hero/HeroSimple';
import HeroDarkOverlay from '@/components/sections/hero/HeroDarkOverlay';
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
  return getPageMetadata(locale, 'caidas-produccion');
}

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

const categories = [
  {
    name: 'Handcrafted Collection',
    href: '#',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-01-collection-01.jpg',
    imageAlt: 'Brown leather key ring with brass metal loops and rivets on wood table.',
    description: 'Keep your phone, keys, and wallet together, so you can lose everything at once.',
  },
  {
    name: 'Organized Desk Collection',
    href: '#',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-01-collection-02.jpg',
    imageAlt: 'Natural leather mouse pad on white desk next to porcelain mug and keyboard.',
    description: 'The rest of the house will still be a mess, but your desk will look great.',
  },
  {
    name: 'Focus Collection',
    href: '#',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-01-collection-03.jpg',
    imageAlt: 'Person placing task list card into walnut card holder next to felt carrying case on leather desk pad.',
    description: 'Be more productive than enterprise project managers with a single piece of paper.',
  },
]

export default function Outages() {
  const t = useTranslations('outages');
  return (
  
    <>
      <HeroSimple
        badgeLabel="What's new"
        badgeContent="Just shipped v1.0"
        title="Deploy to the cloud with confidence"
        description="Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat."
        primaryButtonText="Get started"
        primaryButtonHref="#"
        secondaryButtonText="Learn more"
        secondaryButtonHref="#"
        imageSrc="https://tailwindcss.com/plus-assets/img/component-images/project-app-screenshot.png"
        imageAlt="App screenshot"
        imageWidth={2432}
        imageHeight={1442}
      />

      <CategoriesGrid
        title="Posibles causas de las caidas de producción"
        description="La identificación y análisis de las causas específicas permite establecer acciones correctivas y preventivas orientadas a recuperar los niveles de producción y mejorar el desempeño general de la operación."
        items={categories}
      />

      <FeaturesGrid
        tagLabel="Deploy faster"
        title="Everything you need to deploy your app"
        description="Quis tellus eget adipiscing convallis sit sit eget aliquet quis. Suspendisse eget egestas a elementum pulvinar et feugiat blandit at. In mi viverra elit nunc."
        features={features}
      />

      <HeroDarkOverlay
        title="You don't have real visibility of the system."
        description="The new arrivals have, well, newly arrived. Check out the latest options from our summer small-batch release while they're still in stock."
        buttonText="Learn more"
        buttonHref="#"
        imageSrc="https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-01-hero-full-width.jpg"
        imageAlt="Decorative background"
        overlayOpacity="opacity-50"
      />

      <FeaturesWithTitle
        title="Stay on top of customer support"
        features={features}
        iconBgColor="bg-vc-magenta-primary"
      />

      {/* section3 section */}
            <Cta2
              title={t('cta.title')}
              subtitle={t('cta.subtitle')}
              button_text={t('cta.button_text')}
              button_href={t('cta.button_href')}
            />

    </>
    );
}
