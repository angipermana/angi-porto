export const languages = {
  en: 'English',
  id: 'Indonesia',
};

export const defaultLang = 'en';

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.portfolio': 'Portfolio',
    'nav.services': 'Services',
    'nav.blog': 'Blog',
    'nav.plugins': 'Plugins',
    'nav.contact': 'Contact',
    'hero.title': 'Digital Marketing Specialist, Web Developer & Odoo Implementor',
    'hero.subtitle': 'I build high-performance websites, optimize digital presence, and streamline business operations.',
    'hero.hireMe': 'Hire Me',
    'hero.viewWork': 'View My Work',
    'theme.toggle': 'Toggle theme',
    'footer.rights': 'All rights reserved.',
  },
  id: {
    'nav.home': 'Beranda',
    'nav.about': 'Tentang',
    'nav.portfolio': 'Portofolio',
    'nav.services': 'Layanan',
    'nav.blog': 'Blog',
    'nav.plugins': 'Plugin',
    'nav.contact': 'Kontak',
    'hero.title': 'Spesialis Digital Marketing, Web Developer & Implementor Odoo',
    'hero.subtitle': 'Saya membangun website berkinerja tinggi, mengoptimalkan kehadiran digital, dan merampingkan operasional bisnis.',
    'hero.hireMe': 'Pekerjakan Saya',
    'hero.viewWork': 'Lihat Karya',
    'theme.toggle': 'Ubah tema',
    'footer.rights': 'Hak cipta dilindungi.',
  },
} as const;

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  }
}
