export type Lang = 'en' | 'es';

export const LANGUAGES: Record<Lang, string> = {
  en: 'EN',
  es: 'ES',
};

export const DEFAULT_LANG: Lang = 'en';

export const UI = {
  en: {
    siteDescription:
      'Custom AI assistants across web chat, SMS, messaging, and phone wired directly to your calendar and CRM.',
    skipToContent: 'Skip to content',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    menuButton: 'Menu',
    menuCloseButton: 'Close',
    nav: {
      home: 'Home',
      services: 'Services',
      work: 'Work',
      industries: 'Industries',
      pricing: 'Pricing',
      contact: 'Contact',
    },
    contact: {
      kicker: 'Contact',
      title: 'Book a 15-minute workflow audit',
      lead: 'Tell us where inquiries slip through today — web chat, SMS, email, or phone — and we will map a 10-day deployment plan.',
      emailLabel: 'Email',
      copyEmail: 'Copy email',
      copied: 'Copied',
    },
    footer: {
      services: 'Services',
      work: 'Work',
      industries: 'Industries',
      pricing: 'Pricing',
    },
    notFound: {
      kicker: 'Error 404',
      title: 'Page not found',
      lead: "The page you are looking for doesn't exist or has been moved.",
      backHome: '← Back home',
    },
  },
  es: {
    siteDescription:
      'Asistentes de IA a medida para web, mensajería, correo y llamadas conectados directo a tu calendario y CRM.',
    skipToContent: 'Saltar al contenido',
    menuOpen: 'Abrir menú de navegación',
    menuClose: 'Cerrar menú de navegación',
    menuButton: 'Menú',
    menuCloseButton: 'Cerrar',
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      work: 'Trabajos',
      industries: 'Industrias',
      pricing: 'Precios',
      contact: 'Contacto',
    },
    contact: {
      kicker: 'Contacto',
      title: 'Agendá una auditoría de 15 minutos',
      lead: 'Contanos dónde se pierden consultas hoy — web, mensajería, correo o llamadas — y te armamos un plan de implementación en 10 días.',
      emailLabel: 'Email',
      copyEmail: 'Copiar email',
      copied: 'Copiado',
    },
    footer: {
      services: 'Servicios',
      work: 'Trabajos',
      industries: 'Industrias',
      pricing: 'Precios',
    },
    notFound: {
      kicker: 'Error 404',
      title: 'Página no encontrada',
      lead: 'La página que buscás no existe o fue movida.',
      backHome: '← Volver al inicio',
    },
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split('/');
  if (firstSegment === 'es') return 'es';
  return 'en';
}

export function useTranslations(lang: Lang) {
  return UI[lang];
}

export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return clean;
  return clean === '/' ? '/es' : `/es${clean}`;
}

export function switchLangPath(pathname: string, targetLang: Lang): string {
  const stripped = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  return localizePath(stripped, targetLang);
}
