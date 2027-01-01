import type { IconName } from '../lib/icons';

export interface InfoCard {
  icon: IconName;
  title: string;
  text: string;
}

export const ADMISSIONS_INTRO = {
  heading: 'Admissions',
  subheading: 'Join our family of learners and begin your journey towards excellence',
};

export const ADMISSION_INFO_CARDS: InfoCard[] = [
  {
    icon: 'Calendar',
    title: 'Admission',
    text: 'November - February',
  },
  {
    icon: 'FileText',
    title: 'Required Documents',
    text: 'Birth Certificate, Previous Report Cards, Photos',
  },
  {
    icon: 'CheckCircle2',
    title: 'Age Criteria',
    text: 'As per Matriculation Board guidelines',
  },
];

export const ADMISSION_INFO_PANEL = {
  heading: 'Admission Information',
  description:
    'We offer quality education with affordable fee structure. Our comprehensive programs ensure holistic development of every student.',
  whatsIncludedTitle: "What's Included:",
  whatsIncluded: [
    'Complete curriculum materials',
    'Access to library and laboratories',
    'Sports and extracurricular activities',
    'Regular parent-teacher meetings',
    'Academic counselling support',
  ],
  brochure: { label: 'Download Brochure', href: '#' },
  assistance: {
    heading: 'Need Assistance?',
    description:
      'Our admission team is here to help you. Contact us for detailed fee structure and admission queries.',
    phone: '+91 44 2345 6789',
    email: 'admissions@sriveniyammaal.edu.in',
  },
};

export interface GradeOption {
  value: string;
  label: string;
}

export const GRADE_OPTIONS: GradeOption[] = [
  { value: '', label: 'Select grade' },
  { value: 'LKG', label: 'LKG' },
  { value: 'UKG', label: 'UKG' },
  ...Array.from({ length: 12 }, (_, i) => {
    const grade = String(i + 1);
    return { value: grade, label: `Grade ${grade}` };
  }),
];

export const FORM_CONFIG = {
  heading: 'Application Form',
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
  submitLabel: 'Submit Application',
  successMessage: "Thank you! We've received your application and will be in touch soon.",
  errorMessage: 'Something went wrong. Please try again or email us directly.',
};
