'use client'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'

export default function Footer() {

  const t = useTranslations('footer')
  const locale = useLocale()
  const [copiedItem, setCopiedItem] = useState<string | null>(null)

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {
      // Fallback para navegadores antiguos
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    })
    
    // Mostrar feedback de "copiado"
    setCopiedItem(text)
    setTimeout(() => setCopiedItem(null), 500)
  }

  type FooterLink = {
    name: string;
    href: string;
  };

  const socialIcons = [
    {
    name: 'LinkedIn',
    href: 'https://es.linkedin.com/company/virtualcave',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.345V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.369-1.85 3.601 0 4.27 2.37 4.27 5.455v6.286zM5.337 7.433a2.063 2.063 0 110-4.126 2.063 2.063 0 010 4.126zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
    {
      name: 'X',
      href: 'https://x.com/',
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5685 21H20.8131L13.6819 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31391 4.16971H7.70053L12.1742 10.5689L12.8709 11.5655L18.6861 19.8835H16.2995L11.5541 13.096V13.0956Z" />
        </svg>
      ),
    },
    {
      name: 'GitHub',
      href: 'https://github.com/VirtualCave',
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com',
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ];

  const directCanalLinks: FooterLink[] = [
    { name: t('direct_canal.phone'), href: '#' },
    { name: t('direct_canal.email'), href: '#' },
    { name: t('direct_canal.address'), href: '#' },
  ];

  const navigationLinks: FooterLink[] = [
    { name: t('solutions.how_we_help'), href: `/${locale}/how-we-help` },
    { name: t('solutions.success_stories'), href: `/${locale}/all-cases` },
    { name: t('solutions.ideas'), href: `/${locale}/blog` },
    { name: t('solutions.problems'), href: `/${locale}/problems` },
    { name: t('solutions.diagnosis'), href: `/${locale}/business-assessment` },
    { name: t('solutions.talent'), href: `/${locale}/careers` },
    { name: t('solutions.contact'), href: `/${locale}/contact-us` },
  ];

  const serviceLinks: FooterLink[] = [
    { name: t('services.architecture'), href: `/${locale}/services/architecture` },
    { name: t('services.development'), href: `/${locale}/services/development` },
    { name: t('services.devops'), href: `/${locale}/services/devops` },
    { name: t('services.architecture_cloud'), href: `/${locale}/services/architecture-cloud` },
    { name: t('services.ia_automation'), href: `/${locale}/services/ia-automation` },
    { name: t('services.observability'), href: `/${locale}/services/observability` },
  ];
  const legalLinks: FooterLink[] = [
    { name: t('legal.legal_information'), href: `/${locale}/legal-information` },
    { name: t('legal.privacy_policy'), href: `/${locale}/privacy-policy` },
    { name: t('legal.cookie_policy'), href: `/${locale}/cookie-policy` },
    { name: t('legal.whistleblowing_channel'), href: `https://compliance.legalsending.com/canal/?C=48602469019022386` },
  ];

  return (
    <footer className="w-full text-white bg-vc-navy">
      <div className="w-full px-6 pt-16 pb-8 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <img
                alt="Logo"
                src="/icon/favicon_w.png"
                className="h-12 w-auto"
              />
              <span className="text-2xl font-semibold text-white">Virtual Cave</span>
            </div>
            <p className="text-sm/6 text-balance text-white">
              {t('description')}
            </p>
            <div className="flex gap-x-6">
              {socialIcons.map((item) => (
                <a key={item.name} href={item.href} className="text-white hover:text-vc-magenta-deep transition-colors">
                  <span className="sr-only">{item.name}</span>
                  <item.icon aria-hidden="true" className="size-6" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              
              <div>
                 <h3 className="text-sm/6 font-semibold text-white">{t('direct_canal.title')}</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {directCanalLinks.map((item) => (
                    <li key={item.name}>
                      <a 
                        onClick={() => handleCopyToClipboard(item.name)}
                        className="text-sm/6 text-white hover:cursor-pointer hover:text-vc-magenta-deep transition-colors"
                      >
                        {copiedItem === item.name ? '✓ Copiado!' : item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 md:mt-0">
                <h3 className="text-sm/6 font-semibold text-white">{t('solutions.Navigation')}</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigationLinks.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm/6 text-white hover:text-vc-magenta-deep transition-colors">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
            <div>
                 <h3 className="text-sm/6 font-semibold text-white">{t('services.title')}</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {serviceLinks.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm/6 text-white hover:text-vc-magenta-deep transition-colors">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>        
              <div >
                <h3 className="text-sm/6 font-semibold text-white">{t('sections.legal')}</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {legalLinks.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm/6 text-white hover:text-vc-magenta-deep transition-colors">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
          </div>
        </div>
        <div className="mt-16 border-t border-gray-700 pt-8 sm:mt-20 lg:mt-24 text-right">
          <p className="text-sm/6 text-white">{t('copyright')}</p>
        </div>
      </div>
    </footer>
  )
}
