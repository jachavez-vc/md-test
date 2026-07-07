import { Metadata } from 'next';

const pageMetadata: Record<string, Record<string, Metadata>> = {
  es: {
    'home': {
      title: 'Virtual Cave - Inicio',
      description: 'Bienvenido a Virtual Cave - Soluciones innovadoras',
    },
    'como-ayudamos': {
      title: 'Cómo Ayudamos - Virtual Cave',
      description: 'Descubre cómo podemos ayudarte a lograr tus objetivos',
    },
    'casos-de-exito': {
      title: 'Casos de Éxito - Virtual Cave',
      description: 'Conoce los casos de éxito de nuestros clientes',
    },
    'diagnostico': {
      title: 'Diagnóstico - Virtual Cave',
      description: 'Realiza un diagnóstico de tu situación actual',
    },
    'ideas': {
      title: 'Ideas - Virtual Cave',
      description: 'Explora nuevas ideas y soluciones innovadoras',
    },
    'problemas': {
      title: 'Problemas - Virtual Cave',
      description: 'Identifica y resuelve los principales problemas',
    },
    'talento': {
      title: 'Talento - Virtual Cave',
      description: 'Conoce a nuestro equipo de profesionales',
    },
    'contacto': {
      title: 'Contacto - Virtual Cave',
      description: 'Ponte en contacto con nosotros',
    },
    'landing': {
      title: 'Landing - Virtual Cave',
      description: 'Bienvenido a nuestra página de aterrizaje',
    },
    'nosotros': {
      title: 'Nosotros - Virtual Cave',
      description: 'Conoce más sobre nuestro equipo y valores',
    },
    'sectores': {
      title: 'Sectores - Virtual Cave',
      description: 'Conoce más sobre los sectores que atendemos y nuestra experiencia',
    },
  },
  en: {
    'home': {
      title: 'Virtual Cave - Home',
      description: 'Welcome to Virtual Cave - Innovative Solutions',
    },
    'como-ayudamos': {
      title: 'How We Help - Virtual Cave',
      description: 'Discover how we can help you achieve your goals',
    },
    'casos-de-exito': {
      title: 'Success Stories - Virtual Cave',
      description: 'Learn about our customer success stories',
    },
    'diagnostico': {
      title: 'Diagnosis - Virtual Cave',
      description: 'Perform a diagnosis of your current situation',
    },
    'ideas': {
      title: 'Ideas - Virtual Cave',
      description: 'Explore new ideas and innovative solutions',
    },
    'problemas': {
      title: 'Problems - Virtual Cave',
      description: 'Identify and solve key problems',
    },
    'talento': {
      title: 'Talent - Virtual Cave',
      description: 'Meet our team of professionals',
    },
    'contacto': {
      title: 'Contact - Virtual Cave',
      description: 'Get in touch with us',
    },
    'landing': {
      title: 'Landing - Virtual Cave',
      description: 'Welcome to our landing page',
    },
    'nosotros': {
      title: 'About Us - Virtual Cave',
      description: 'Learn more about our team and values',
    },
    'sectores': {
      title: 'Sectors - Virtual Cave',
      description: 'Learn more about the sectors we serve and our expertise',
    },
  },
};

export function getPageMetadata(locale: string, page: string): Metadata {
  return pageMetadata[locale]?.[page] || {
    title: 'Virtual Cave',
  };
}
