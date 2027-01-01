import { SITE } from './site';
import type { SEODefaults } from '../lib/seo';

export const SEO_DEFAULTS: SEODefaults = {
  siteName: SITE.shortName,
  titleTemplate: `%s | ${SITE.shortName}`,
  defaultTitle: SITE.name,
  defaultDescription:
    `${SITE.tagline}. ${SITE.name} is a Matriculation Higher Secondary School providing quality education, modern infrastructure, and holistic development in Chennai.`,
  siteUrl: SITE.url,
  ogImage: SITE.ogImage,
  twitterHandle: SITE.twitterHandle,
};

export const PAGE_SEO = {
  gallery: {
    title: 'Gallery',
    description:
      'Explore our campus, classrooms, laboratories, sports grounds, and memorable moments from school life.',
  },
  admissions: {
    title: 'Admissions',
    description:
      'Apply for admission to Sri Veniyammaal School. View required documents, age criteria, and submit your application online.',
  },
  contact: {
    title: 'Contact Us',
    description:
      'Get in touch with Sri Veniyammaal School. Address, phone, email, office hours, and location map.',
  },
} as const;
