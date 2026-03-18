import { getPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'Inicio', href: getPermalink('/') },
    { text: 'Servicios', href: getPermalink('/services') },
    { text: 'Nosotros', href: getPermalink('/about') },
    { text: 'Portafolio', href: getPermalink('/portafolio') },
    { text: 'Contacto', href: getPermalink('/contact') },
  ],
  actions: [],
};

export const footerData = {
  links: [
    {
      title: 'Servicios',
      links: [
        { text: 'Estructuras', href: getPermalink('/services') },
        { text: 'Proyectos Arquitectónicos', href: getPermalink('/services') },
        { text: 'Sistemas de Agua', href: getPermalink('/services') },
        { text: 'Ventilación y Enfriamiento', href: getPermalink('/services') },
        { text: 'Tabla Roca y Durock', href: getPermalink('/services') },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { text: 'Nosotros', href: getPermalink('/about') },
        { text: 'Portafolio', href: getPermalink('/portafolio') },
        { text: 'Contacto', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Aviso de privacidad', href: getPermalink('/privacy') },
    { text: 'Términos y condiciones', href: getPermalink('/terms') },
  ],
  socialLinks: [
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' },
    { ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: '#' },
  ],
  footNote: `© ${new Date().getFullYear()} Servicios GB · Todos los derechos reservados.`,
};
