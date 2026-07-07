'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { ChatBubbleOvalLeftEllipsisIcon, HeartIcon, PencilSquareIcon, BriefcaseIcon } from '@heroicons/react/24/outline'
import CareerHero from '@/components/sections/hero/CareerHero'
import CultureSection from '@/components/sections/content/CultureSection'
import BenefitsWithStats from '@/components/sections/stats/BenefitsWithStats'
import SelectionProcess from '@/components/sections/feature/SelectionProcess'
import CallToActionGradient from '@/components/sections/cta/CallToActionGradient'

export default function CareersPageClient() {
  const t = useTranslations('talent')

  const stats = [
    { id: 1, name: t('benefits.remote_work'), value: t('benefits.remote_value') },
    { id: 2, name: t('benefits.competitive_salary'), value: t('benefits.salary_value') },
    { id: 3, name: t('benefits.training_budget'), value: t('benefits.training_value') },
    { id: 4, name: t('benefits.collaborators'), value: t('benefits.collaborators_value') },
  ]

  const features = [
    {
      name: t('process.application'),
      description: t('process.application_desc'),
      icon: BriefcaseIcon,
    },
    {
      name: t('process.initial_interview'),
      description: t('process.initial_interview_desc'),
      icon: PencilSquareIcon,
    },
    {
      name: t('process.technical_interview'),
      description: t('process.technical_interview_desc'),
      icon: ChatBubbleOvalLeftEllipsisIcon,
    },
    {
      name: t('process.offer'),
      description: t('process.offer_desc'),
      icon: HeartIcon,
    },
  ]
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  return (
    <div className="bg-white">
      <CareerHero
        heading={t('hero.heading')}
        subtitle={t('hero.subtitle')}
        cta_primary={t('hero.open_positions')}
        cta_primary_href="#open-positions"
        cta_secondary={t('hero.selection_process')}
        cta_secondary_href="#selection-process"
        image_url="https://images.unsplash.com/photo-1483389127117-b6a2102724ae?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1587&q=80"
      />

      <CultureSection
        title={t('culture.title')}
        description={t('culture.description')}
      />

      <BenefitsWithStats
        title={t('benefits.title')}
        description={t('benefits.description')}
        image_url="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2850&q=80"
        stats={stats}
      />

      <SelectionProcess
        title={t('process.title')}
        features={features}
      />

      <div id="open-positions">
      </div>

      <CallToActionGradient
        title={t('no_ideal.title')}
        description={t('no_ideal.description')}
        cta_text={t('no_ideal.submit')}
        cta_href="#contact-talent"
      />

      <div id="contact-talent" className="relative isolate bg-white px-6 py-24 sm:py-32 lg:px-8">
        <svg
          aria-hidden="true"
          className="absolute inset-0 -z-10 size-full mask-[radial-gradient(100%_100%_at_top_right,white,transparent)] stroke-gray-200"
        >
          <defs>
            <pattern
              x="50%"
              y={-64}
              id="83fd4e5a-9d52-42fc-97b6-718e5d7ee527"
              width={200}
              height={200}
              patternUnits="userSpaceOnUse"
            >
              <path d="M100 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <svg x="50%" y={-64} className="overflow-visible fill-gray-50">
            <path
              d="M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z M499.5 400h201v201h-201Z M299.5 800h201v201h-201Z"
              strokeWidth={0}
            />
          </svg>
          <rect fill="url(#83fd4e5a-9d52-42fc-97b6-718e5d7ee527)" width="100%" height="100%" strokeWidth={0} />
        </svg>
        <div className="mx-auto max-w-xl lg:max-w-4xl">
          <h2 className="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
            {t('form.title')}
          </h2>
          <p className="mt-2 text-lg/8 text-gray-600">
            {t('form.description')}
          </p>
          <div className="mt-16 flex flex-col gap-16 sm:gap-y-20 lg:flex-row">
            <form action="#" method="POST" className="lg:flex-auto">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="first-name" className="block text-sm/6 font-semibold text-gray-900">
                    {t('form.first_name')}
                  </label>
                  <div className="mt-2.5">
                    <input
                      id="first-name"
                      name="first-name"
                      type="text"
                      autoComplete="given-name"
                      className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 backdrop-blur-sm placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                    />
                  </div>
                </div>
                <div className="mt-2.5">
                  <label htmlFor="file-upload" className="block text-sm/6 font-semibold text-gray-900">
                    {t('form.upload_cv')}
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    className="block w-full text-sm text-gray-500
                  file:mr-4 file:px-4 file:py-2
                  file:rounded-md file:border-0
                  file:bg-black file:text-white
                  hover:file:bg-gray-800"
                  />
                </div>
                <div>
                  <label htmlFor="last-name" className="block text-sm/6 font-semibold text-gray-900">
                    {t('form.stack')}
                  </label>
                  <div className="mt-2.5">
                    <input
                      id="last-name"
                      name="last-name"
                      type="text"
                      autoComplete="family-name"
                      className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 backdrop-blur-sm placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="website" className="block text-sm/6 font-semibold text-gray-900">
                    {t('form.email')}
                  </label>
                  <div className="mt-2.5">
                    <input
                      id="website"
                      name="website"
                      type="url"
                      className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 backdrop-blur-sm placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-sm/6 font-semibold text-gray-900">
                    {t('form.message')}
                  </label>
                  <div className="mt-2.5">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 backdrop-blur-sm placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                      defaultValue={''}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <button
                  type="submit"
                  className="block w-full rounded-md bg-vc-magenta-primary px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-vc-magenta-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vc-magenta-primary"
                >
                  {t('form.submit')}
                </button>
              </div>
              <p className="mt-4 text-sm/6 text-gray-500">
                {t('form.privacy_note')}{' '}
                <a href="privacy-policy" className="font-semibold whitespace-nowrap text-vc-magenta-primary">
                  {t('form.privacy_link')}
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
