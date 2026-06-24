import { useTranslations } from 'next-intl';
import { Metadata } from 'next';
import { getPageMetadata } from '@/lib/metadata';
import {
  ArrowUturnLeftIcon,
  DocumentChartBarIcon,
  InboxIcon,
  PencilSquareIcon,
  SparklesIcon,
  TrashIcon,
  UsersIcon,
} from '@heroicons/react/24/outline'
import ScalabilityHero2 from '@/components/sections/hero/ScalabilityHero2'
import MetricsSection from '@/components/sections/stats/MetricsSection'
import AlternatingFeatureSection from '@/components/sections/feature/AlternatingFeatureSection'
import TechnicalSpecifications from '@/components/sections/content/TechnicalSpecifications'
import LogoCloud from '@/components/sections/content/LogoCloud'
import JournalFeatures from '@/components/sections/content/JournalFeatures'
import GradientFeatureGrid from '@/components/sections/feature/GradientFeatureGrid'
import FinalCTA from '@/components/sections/cta/FinalCTA'

const featuresIcon = [
  {
    id: 1,
    icon: InboxIcon,
  },
  {
    id: 2,
    icon: UsersIcon,
  },
  {
    id: 3,
    icon: TrashIcon,
  },
  {
    id: 4,
    icon: PencilSquareIcon,
  },
  {
    id: 5,
    icon: DocumentChartBarIcon,
  },
  {
    id: 6,
    icon: ArrowUturnLeftIcon,
  }
]

// Stats will be populated from translations
const buildStats = (t: (key: string) => string) => [
  {
    id: 0,
    stat: t('metrics.items.0.stat'),
    emphasis: t('metrics.items.0.emphasis'),
    rest: t('metrics.items.0.rest'),
  },
  {
    id: 1,
    stat: t('metrics.items.1.stat'),
    emphasis: t('metrics.items.1.emphasis'),
    rest: t('metrics.items.1.rest'),
  },
  {
    id: 2,
    stat: t('metrics.items.2.stat'),
    emphasis: t('metrics.items.2.emphasis'),
    rest: t('metrics.items.2.rest'),
  },
  {
    id: 3,
    stat: t('metrics.items.3.stat'),
    emphasis: t('metrics.items.3.emphasis'),
    rest: t('metrics.items.3.rest'),
  },
]

// Feature items will be populated from translations
const buildFeatures = (t: (key: string) => string) => [
  {
    id: 0,
    name: t('features.items.0.name'),
    description: t('features.items.0.description'),
    icon: featuresIcon[0]?.icon,
  },
  {
    id: 1,
    name: t('features.items.1.name'),
    description: t('features.items.1.description'),
    icon: featuresIcon[1]?.icon,
  },
  {
    id: 2,
    name: t('features.items.2.name'),
    description: t('features.items.2.description'),
    icon: featuresIcon[2]?.icon,
  },
  {
    id: 3,
    name: t('features.items.3.name'),
    description: t('features.items.3.description'),
    icon: featuresIcon[3]?.icon,
  },
  {
    id: 4,
    name: t('features.items.4.name'),
    description: t('features.items.4.description'),
    icon: featuresIcon[4]?.icon,
  },
  {
    id: 5,
    name: t('features.items.5.name'),
    description: t('features.items.5.description'),
    icon: featuresIcon[5]?.icon,
  },
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'soluciones-de-escalabilidad');
}

export default function ScalabilitySolutionsPage() {
  const t = useTranslations('scalabilitySolutions');
  
  const metricsData = buildStats(t)
  
  const featureGridData = buildFeatures(t)
  
  const technicalSpecs = [
    {
      name: t('technicalSpecs.items.0.name'),
      description: t('technicalSpecs.items.0.description'),
    },
    {
      name: t('technicalSpecs.items.1.name'),
      description: t('technicalSpecs.items.1.description'),
    },
    {
      name: t('technicalSpecs.items.2.name'),
      description: t('technicalSpecs.items.2.description'),
    },
    {
      name: t('technicalSpecs.items.3.name'),
      description: t('technicalSpecs.items.3.description'),
    },
    {
      name: t('technicalSpecs.items.4.name'),
      description: t('technicalSpecs.items.4.description'),
    },
    {
      name: t('technicalSpecs.items.5.name'),
      description: t('technicalSpecs.items.5.description'),
    },
  ]
  
  const journalFeaturesData = [
    {
      name: t('journalFeatures.items.0.name'),
      description: t('journalFeatures.items.0.description'),
    },
    {
      name: t('journalFeatures.items.1.name'),
      description: t('journalFeatures.items.1.description'),
    },
    {
      name: t('journalFeatures.items.2.name'),
      description: t('journalFeatures.items.2.description'),
    },
    {
      name: t('journalFeatures.items.3.name'),
      description: t('journalFeatures.items.3.description'),
    },
  ]
  
  const altFeature1Quote = t('alternatingFeatures.0.quote')
  const altFeature2Quote = t('alternatingFeatures.1.quote')
  
  const logoCloudData = [
    {
      alt: 'Tuple',
      src: 'https://tailwindcss.com/plus-assets/img/logos/tuple-logo-gray-400.svg',
    },
    {
      alt: 'Mirage',
      src: 'https://tailwindcss.com/plus-assets/img/logos/mirage-logo-gray-400.svg',
    },
    {
      alt: 'StaticKit',
      src: 'https://tailwindcss.com/plus-assets/img/logos/statickit-logo-gray-400.svg',
    },
    {
      alt: 'Transistor',
      src: 'https://tailwindcss.com/plus-assets/img/logos/transistor-logo-gray-400.svg',
    },
    {
      alt: 'Workcation',
      src: 'https://tailwindcss.com/plus-assets/img/logos/workcation-logo-gray-400.svg',
    },
  ]
  
  const ctaButtons = [
    {
      text: t('buttons.learn_more'),
      href: '#',
      variant: 'primary' as const,
    }
  ]

  // Hero stats
  const heroStats = [
    { name: t('heroStats.0.name'), value: t('heroStats.0.value') },
    { name: t('heroStats.1.name'), value: t('heroStats.1.value') },
    { name: t('heroStats.2.name'), value: t('heroStats.2.value') },
    { name: t('heroStats.3.name'), value: t('heroStats.3.value') },
  ]

  // Hero links
  const heroLinks = [
    { name: t('heroLinks.0.name'), href: '#' },
    { name: t('heroLinks.1.name'), href: '#' },
    { name: t('heroLinks.2.name'), href: '#' },
    { name: t('heroLinks.3.name'), href: '#' },
  ]

  return (
    <div>
      <div className="bg-white">
        <main>
          <ScalabilityHero2
            title={t('hero.title')}
            description={t('hero.description')}
            image_url="https://imgs.search.brave.com/8PtlJP-tRwG-M-YbzqZRYTfambDxJtyIoY72ZHDcfbk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9mb25k/by12aW50YWdlLWRl/LWxhLXNhbGEtc2Vy/dmlkb3Jlcy1jb21w/dXRhZG9yYXMtaWx1/c3RyYWNpJUMzJUIz/bi1hcnQlQzMlQURz/dGljYS11bmEtdGVj/bm9sb2clQzMlQURh/LWluZm9ybSVDMyVB/MXRpY2EtbG9zLXJh/Y2tzLXktY29uLXNp/c3RlbWFzLTIwNTky/NDgyNy5qcGc"
            links={heroLinks}
            stats={heroStats}
          />

          <MetricsSection
            title={t('metrics.title')}
            subtitle={t('metrics.subtitle')}
            description={t('metrics.description')}
            metrics={metricsData}
            image_url="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=2830&q=80&sat=-100"
          />

          <AlternatingFeatureSection
            title={t('alternatingFeatures.0.title')}
            description={t('alternatingFeatures.0.description')}
            cta_text={t('alternatingFeatures.0.cta_text')}
            cta_href="#"
            quote={altFeature1Quote}
            image_url="https://tailwindcss.com/plus-assets/img/component-images/inbox-app-screenshot-1.jpg"
            image_alt="Inbox user interface"
            icon={InboxIcon}
            imagePosition="right"
          />

          <AlternatingFeatureSection
            title={t('alternatingFeatures.1.title')}
            description={t('alternatingFeatures.1.description')}
            cta_text={t('alternatingFeatures.1.cta_text')}
            cta_href="#"
            quote={altFeature2Quote}
            image_url="https://tailwindcss.com/plus-assets/img/component-images/inbox-app-screenshot-2.jpg"
            image_alt="Customer profile user interface"
            icon={SparklesIcon}
            imagePosition="left"
          />

          <TechnicalSpecifications
            title={t('technicalSpecs.title')}
            description={t('technicalSpecs.description')}
            image_url="https://tailwindcss.com/plus-assets/img/ecommerce-images/product-feature-02-full-width.jpg"
            specs={technicalSpecs}
          />

          <LogoCloud
            title={t('logoCloud.title')}
            logos={logoCloudData}
          />

          <JournalFeatures
            label={t('journalFeatures.label')}
            title={t('journalFeatures.title')}
            description={t('journalFeatures.description')}
            image_url="https://tailwindcss.com/plus-assets/img/ecommerce-images/confirmation-page-01-hero.jpg"
            features={journalFeaturesData}
          />

          <GradientFeatureGrid
            title={t('features.title')}
            subtitle={t('features.subtitle')}
            features={featureGridData}
          />

          <FinalCTA
            title_line1={t('cta.title_line1')}
            title_line2={t('cta.title_line2')}
            buttons={ctaButtons}
          />
        </main>
      </div>

    </div>
  );
}