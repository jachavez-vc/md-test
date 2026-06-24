import {
  ArrowPathIcon,
  ChevronRightIcon,
  CloudArrowUpIcon,
  Cog6ToothIcon,
  FingerPrintIcon,
  LockClosedIcon,
  ServerIcon,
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'home');
}

const primaryFeatures = (t: ReturnType<typeof useTranslations>) => [
  {
    name: t('home.features1.label'),
    description:
      t('home.features1.description'),
    href: '#',
    icon: BoltIcon,
  },
  {
    name: 'Collaborate',
    description:
      'Trabajamos de la mano con tu equipo mediante una colaboración cercana y mentoría especializada, aportando conocimiento, acompañamiento estratégico y soporte continuo para potenciar el desarrollo y crecimiento de tus proyectos.',
    href: '#',
    icon: UsersIcon,
  },
  {
    name: 'Task scheduling',
    description:
      'Automatizamos y programamos tareas clave para optimizar el tiempo, reducir errores operativos y mejorar la eficiencia de tu negocio. Creamos soluciones inteligentes que permiten a tu equipo enfocarse en lo realmente importante.',
    href: '#',
    icon: CalendarDaysIcon,
  },
]
const secondaryFeatures = (t: ReturnType<typeof useTranslations>) => [
  {
    name: 'Escalabilidad.',
    description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit aute id magna.',
    icon: CloudArrowUpIcon,
  },
  {
    name: 'Evitar bloqueos.',
    description: 'Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.',
    icon: LockClosedIcon,
  },
  {
    name: 'Mentorias.',
    description: 'Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.',
    icon: ArrowPathIcon,
  },
  {
    name: 'Trazabilidad.',
    description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit aute id magna.',
    icon: FingerPrintIcon,
  },
  {
    name: 'Alta disponibilidad.',
    description: 'Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.',
    icon: Cog6ToothIcon,
  },
  {
    name: 'Resiliencia.',
    description: 'Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.',
    icon: ServerIcon,
  },
]
const stats = (t: ReturnType<typeof useTranslations>) => [
  { id: 1, name: t('home.stats.uptime'), value: '99.9%' },
  { id: 2, name: t('home.stats.mttr'), value: '-60%' },
  { id: 3, name: t('home.stats.response'), value: '15m' },
]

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
  const t = useTranslations();
  const locale = useLocale();
  const primaryFeaturesData = primaryFeatures(t);
  const secondaryFeaturesData = secondaryFeatures(t);
  const statsData = stats(t);
  return (
    <div className="bg-white">
      <main>
        {/* Hero section */}
        <Hero1 
          title={t('home.hero.title')}
          subtitle={t('home.hero.subtitle')}
          cta={t('home.hero.cta')}
          cta_secondary={t('home.hero.cta_secondary')}
          backgroundImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2830&q=80&blend=fff&sat=-100&exp=15&blend-mode=overlay"
        />
        

        {/* Feature section */}
        <Features1
          label={t('home.features1.label')}
          title={t('home.features1.title')}
          description={t('home.features1.description')}
          learn_more={t('home.features1.learn_more')}
          features={primaryFeaturesData}
        />

        {/* Feature section */}
        <Features2
          label={t('home.features2.label')}
          title={t('home.features2.title')}
          description={t('home.features2.description')}
          features={secondaryFeaturesData}
        />

        {/* Stats */}
        <Stats1
          label={t('home.stats.label')}
          title={t('home.stats.title')}
          description={t('home.stats.description')}
          stats={statsData}
        />

        {/* CTA section */}
        <Cta1
          title={t('home.cta.title')}
          description={t('home.cta.description')}
          button={t('home.cta.button')}
          button_href={getLocalizedPath('/contact-us', locale)}
          secondary={t('home.cta.secondary')}
          secondary_href="#"
        />
      </main>

    </div>
  )
}