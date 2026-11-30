export const SITE = {
  name: 'Vetri Hair Exports',
  tagline: 'Ethically sourced Indian raw hair, exported worldwide',
  founded: 2010,
  url: 'https://www.vetrihairexports.com',
  email: 'export@vetrihairexports.com',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  hours: 'Mon – Sat · 9:00 – 19:00 IST',
  address: {
    street: '12 Export Promotion Park, Guindy',
    city: 'Chennai',
    region: 'Tamil Nadu',
    postalCode: '600032',
    country: 'India',
  },
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    linkedin: 'https://www.linkedin.com/',
  },
} as const;

export const NAV_LINKS = [
  { path: '/', label: 'Home', exact: true },
  { path: '/collection', label: 'Collection', exact: false },
  { path: '/process', label: 'Process & Quality', exact: false },
  { path: '/about', label: 'About', exact: false },
  { path: '/gallery', label: 'Gallery', exact: false },
  { path: '/faq', label: 'FAQ', exact: false },
] as const;
