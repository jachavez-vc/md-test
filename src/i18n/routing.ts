import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localeDetection: true,   // detecta el idioma del navegador
  pathnames: {
    '/': '/',
    '/about': {
      es: '/acerca-de',
      en: '/about'
    },
    '/careers': {
      es: '/carreras',
      en: '/careers'
    },
    '/contact-us': {
      es: '/contacto',
      en: '/contact-us'
    },
    '/insights': {
      es: '/perspectivas',
      en: '/insights'
    },
    '/how-we-help': {
      es: '/como-ayudamos',
      en: '/how-we-help'
    },
    '/all-cases': {
      es: '/todos-los-casos',
      en: '/all-cases'
    },
    '/ideas': {
      es: '/ideas',
      en: '/ideas'
    },
    '/ideas/[id]': {
      es: '/ideas/[id]',
      en: '/ideas/[id]'
    },
    '/landing': {
      es: '/inicio',
      en: '/landing'
    },
    '/scalability-solutions': {
      es: '/soluciones-de-escalabilidad',
      en: '/scalability-solutions'
    },
    '/business-assessment': {
      es: '/diagnosis',
      en: '/business-assessment'
    },
    '/blog': {
      es: '/blog',
      en: '/blog'
    },
    '/blog/[id]': {
      es: '/blog/[id]',
      en: '/blog/[id]'
    },
    '/problems': {
      es: '/problemas',
      en: '/problems'
    },
    '/outages': {
      es: '/caidas-produccion',
      en: '/outages'
    },
    '/sectors': {
      es: '/sectores',
      en: '/sectors'
    },
    '/sectors2': {
      es: '/sectores2',
      en: '/sectors2'
    },
    '/terms-of-service': {
      es: '/terminos-de-servicio',
      en: '/terms-of-service'
    },
    '/privacy-policy': {
      es: '/politica-de-privacidad',
      en: '/privacy-policy'
    },
    '/license': {
      es: '/licencia',
      en: '/license'
    },
    '/swiper': {
      es: '/swiper',
      en: '/swiper'
    }
  }
});

export const defaultLocale = routing.defaultLocale;