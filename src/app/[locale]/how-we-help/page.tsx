import { useTranslations } from 'next-intl';
import { Metadata } from 'next';
import { getPageMetadata } from '@/lib/metadata';
import Hero3 from '@/components/sections/hero/Hero3';
import ServicesBento from '@/components/sections/services/ServicesBento';
import Cta2 from '@/components/sections/cta/Cta2';
import Timeline from '@/components/sections/timeline/Timeline';
import { DnaCompany } from '@/components/sections/content/DnaCompany';
import { CaseCardsGrid } from '@/components/sections/content/CaseCardsGrid';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, 'como-ayudamos');
}

export default function HowWeHelpPage() {
  const t = useTranslations('howWeHelp');

  const getTimeline = (t: (key: string) => string) => [
    {
      name: t('timeline.item1.name'),
      description: t('timeline.item1.description'),
      date: t('timeline.item1.step'),
      dateTime: '2021-08',
    },
    {
      name: t('timeline.item2.name'),
      description: t('timeline.item2.description'),
      date: t('timeline.item2.step'),
      dateTime: '2021-12',
    },
    {
      name: t('timeline.item3.name'),
      description: t('timeline.item3.description'),
      date: t('timeline.item3.step'),
      dateTime: '2022-02',
    },
    {
      name: t('timeline.item4.name'),
      description: t('timeline.item4.description'),
      date: t('timeline.item4.step'),
      dateTime: '2022-12',
    },
  ]

  const timeline = getTimeline(t);
  
  const stats1 = [
    { label: t('dna_company.stats.0.label'), value: t('dna_company.stats.0.value') },
    { label: t('dna_company.stats.1.label'), value: t('dna_company.stats.1.value') },
    { label: t('dna_company.stats.2.label'), value: t('dna_company.stats.2.value') },
  ];
  
  const caseCards = [
  {
    image: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-02-edition-01.jpg',
    label: t('case_cards.0.label'),
    title: t('case_cards.0.title'),
    buttonText: t('case_cards.0.buttonText'),
    buttonHref: '#',
    titleColor: 'text-white',
  },
  {
    image: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-02-edition-02.jpg',
    label: t('case_cards.1.label'),
    title: t('case_cards.1.title'),
    buttonText: t('case_cards.1.buttonText'),
    buttonHref: '#',
    titleColor: 'text-vc-white',
  },
]

  const servicesData = [
    {
      id: '1',
      tag: t('servicesBento.cards.0.label'),
      title: t('servicesBento.cards.0.title'),
      description: t('servicesBento.cards.0.description'),
      image_url: 'https://tailwindcss.com/plus-assets/img/component-images/bento-02-releases.png',
      colSpan: 4,
      isLarge: true,
    },
    {
      id: '2',
      tag: t('servicesBento.cards.1.label'),
      title: t('servicesBento.cards.1.title'),
      description: t('servicesBento.cards.1.description'),
      image_url: 'https://tailwindcss.com/plus-assets/img/component-images/bento-02-integrations.png',
      colSpan: 2,
      isLarge: false,
    },
    {
      id: '3',
      tag: t('servicesBento.cards.2.label'),
      title: t('servicesBento.cards.2.title'),
      description: t('servicesBento.cards.2.description'),
      image_url: 'https://tailwindcss.com/plus-assets/img/component-images/bento-02-security.png',
      colSpan: 2,
      isLarge: false,
    },
    {
      id: '4',
      tag: t('servicesBento.cards.3.label'),
      title: t('servicesBento.cards.3.title'),
      description: t('servicesBento.cards.3.description'),
      image_url: 'https://tailwindcss.com/plus-assets/img/component-images/bento-02-performance.png',
      colSpan: 4,
      isLarge: true,
    },
  ];

  return (
    <div>
      {/* Hero3 section */}
      <Hero3
        title={t('hero.title')}
        description={t('hero.description')}
        cta_button={t('hero.cta_button')}
        cta_link='#'
        secondary_text={t('hero.secondary_text')}
        secondary_link='#'
        image_url="https://cdn.pixabay.com/photo/2018/10/27/21/45/cranes-3777513_1280.jpg"
      />

      {/* Section4 section */}
      <Timeline
        title={t('timeline.approach')}
        items={timeline}
        backgroundImage="https://cdn.pixabay.com/photo/2015/01/08/18/27/startup-593341_1280.jpg"
      />

      {/* section2 */}
      <ServicesBento
        label={t('servicesBento.no_tasks_label')}
        title={t('servicesBento.intervention_protocol')}
        items={servicesData}
      />
      

      <DnaCompany
        title={t('dna_company.title')}
        paragraphs={[
          t('dna_company.paragraphs.0'),
          t('dna_company.paragraphs.1'),
          t('dna_company.paragraphs.2'),
        ]}
        stats={stats1}
      />

      <CaseCardsGrid cards={caseCards} />

      {/* section3 section */}
      <Cta2
        title={t('cta.title')}
        subtitle={t('cta.subtitle')}
        button_text={t('cta.button_text')}
        button_href={t('cta.button_href')}
      />

    </div>
  );
}
