export interface HeroSlide {
  src: string;
  alt: string;
  title: string;
}

export const HERO = {
  heading: 'Welcome to Sri Veniyammaal Matric Hr. Sec. School',
  subheading: 'Nurturing Excellence, Building Character',
  affiliation: 'Affiliated to Matriculation Board | Established 1995 | A+ Grade by NAAC',
  backgroundImages: [
    {
      src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1920&q=80',
      alt: 'Sri Veniyammaal School campus panoramic view',
      title: 'Our Campus',
    },
    {
      src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1920&q=80',
      alt: 'Students in a classroom raising their hands to answer',
      title: 'Vibrant Classrooms',
    },
    {
      src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1920&q=80',
      alt: 'Students collaborating during a science lab session',
      title: 'Hands-on Learning',
    },
    {
      src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80',
      alt: 'Graduates celebrating at a commencement ceremony',
      title: 'Proud Graduates',
    },
  ] satisfies HeroSlide[],
  slideIntervalMs: 5500,
  ctaPrimary: { label: 'Apply Now', href: '/admissions#application-form' },
  ctaSecondary: { label: 'Learn More', href: '/about' },
} as const;
