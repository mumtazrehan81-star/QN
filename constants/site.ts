/**
 * Global site configuration. Every piece of contact information, branding copy
 * and social handle used across the app resolves from here, so rebranding is a
 * single-file change.
 */
export const siteConfig = {
  name: 'Noor Quran Academy',
  shortName: 'Noor Academy',
  tagline: 'Learn the Quran with certified teachers — from anywhere in the world.',
  description:
    'Noor Quran Academy offers one-to-one online Quran classes for children and adults. Study Noorani Qaida, Tajweed, Hifz, and Islamic Studies with certified male and female tutors. Book a free trial lesson today.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.noorquranacademy.com',
  locale: 'en_US',
  founded: 2013,

  contact: {
    email: 'admissions@noorquranacademy.com',
    supportEmail: 'support@noorquranacademy.com',
    phone: '+1 (302) 555-0142',
    phoneHref: '+13025550142',
    whatsapp: '13025550142',
    whatsappMessage:
      "As-salamu alaykum! I'd like to book a free Quran trial class.",
    address: {
      street: '2093 Philadelphia Pike, Suite 3417',
      city: 'Claymont',
      region: 'DE',
      postalCode: '19703',
      country: 'United States',
      countryCode: 'US',
    },
  },

  officeHours: [
    { days: 'Monday – Friday', hours: '6:00 AM – 11:00 PM (GMT)' },
    { days: 'Saturday', hours: '8:00 AM – 9:00 PM (GMT)' },
    { days: 'Sunday', hours: '10:00 AM – 6:00 PM (GMT)' },
  ],

  social: {
    facebook: 'https://facebook.com/noorquranacademy',
    instagram: 'https://instagram.com/noorquranacademy',
    youtube: 'https://youtube.com/@noorquranacademy',
    linkedin: 'https://linkedin.com/company/noorquranacademy',
    x: 'https://x.com/noorquranacad',
  },

  /** Used by the sticky CTA bar, hero buttons and every "book now" surface. */
  cta: {
    primary: { label: 'Book a Free Trial', href: '/free-trial' },
    secondary: { label: 'Explore Courses', href: '/courses' },
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Pre-built WhatsApp deep link with the greeting pre-filled. */
export const whatsappLink = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  siteConfig.contact.whatsappMessage,
)}`;
