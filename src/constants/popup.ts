export const ADMISSION_POPUP = {
  title: 'Admissions Open!',
  subtitle: 'Academic Year 2026-27',
  lastDate: {
    label: 'Last Date',
    value: 'May 28, 2026',
  },
  seats: {
    label: 'Limited Seats',
    value: 'Apply Now',
  },
  highlights: [
    'Matriculation Board Affiliated & A+ Grade by NAAC',
    '98% Board Results with Top Ranks',
    'Modern Infrastructure & Expert Faculty',
    'Holistic Development Programs',
  ],
  primaryCta: { label: 'Apply Now' },
  secondaryCta: { label: 'Learn More', href: '/admissions' },
  footerNote: "Limited seats available. Don't miss this opportunity!",
  delayMs: 3500,
  storageKey: 'admissions-popup-dismissed',
} as const;
