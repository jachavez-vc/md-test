export const NAVIGATION_ROUTES = {
  HOME: (locale: string) => `/${locale}`,
  HOW_WE_HELP: (locale: string) => `/${locale}/como-ayudamos`,
  SUCCESS_STORIES: (locale: string) => `/${locale}/casos-de-exito`,
  IDEAS: (locale: string) => `/${locale}/ideas`,
  PROBLEMS: (locale: string) => `/${locale}/problemas`,
  DIAGNOSIS: (locale: string) => `/${locale}/diagnostico`,
  TALENT: (locale: string) => `/${locale}/talento`,
  CONTACT: (locale: string) => `/${locale}/contacto`,
  ABOUT: (locale: string) => `/${locale}/about-us`,
  LEGAL: (locale: string) => `/${locale}/legal`,
} as const;

export const NAVBAR_LINKS = {
  main: [
    {
      id: 'how_we_help',
      href: 'HOW_WE_HELP',
      isDropdown: false,
      translationKey: 'how_we_help',
    },
    {
      id: 'success_stories',
      href: 'SUCCESS_STORIES',
      isDropdown: false,
      translationKey: 'success_stories',
    },
    {
      id: 'ideas',
      href: 'IDEAS',
      isDropdown: false,
      translationKey: 'ideas',
    },
    {
      id: 'problems',
      href: 'PROBLEMS',
      isDropdown: false,
      translationKey: 'problems',
    },
    {
      id: 'diagnosis',
      href: 'DIAGNOSIS',
      isDropdown: false,
      translationKey: 'diagnosis',
    },
    {
      id: 'talent',
      href: 'TALENT',
      isDropdown: false,
      translationKey: 'talent',
    },
    {
      id: 'contact',
      href: 'CONTACT',
      isDropdown: false,
      translationKey: 'contact',
    },
  ],
} as const;

export const DROPDOWN_ITEMS = {
  products: [
    {
      name: 'No escala',
      description: 'Añades servidores y la performance sigue igual. Tu monolito acoplado es el cuello de botella, no la infraestructura.',
      href: '#',
    },
    {
      name: 'Caídas en producción',
      description: 'Downtime no planeado. Sobrecargas. Errores en cascada que derriban todo. Tu sistema no tiene resiliencia.',
      href: '#',
    },
    {
      name: 'Rendimiento',
      description: 'Los usuarios ven lag. La experiencia es frustrante. Abandonan antes de convertir. Tu latencia es una fuga de ingresos.',
      href: '#',
    },
    {
      name: 'Legacy',
      description: 'Tu plataforma antigua no puede innovar. Todo toma meses. Los desarrolladores viven frustrados. El negocio espera.',
      href: '#',
    },
  ],
  callsToAction: [
    { name: '¿Cómo lo hacemos?', href: '#' },
    { name: 'Contactar con ventas', href: '#' },
    { name: 'Sectores', href: '#' },
  ],
} as const;
