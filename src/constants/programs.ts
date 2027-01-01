import type { IconName } from '../lib/icons';

export interface Program {
  icon: IconName;
  title: string;
  description: string;
}

export const PROGRAMS_INTRO = {
  heading: 'Our Programs',
  subheading:
    "Our programs are designed to develop your children's full potential, preparing them for success in academics and life",
};

export const PROGRAMS: Program[] = [
  {
    icon: 'Lightbulb',
    title: 'Creative Thinking',
    description: 'Foster innovation and problem-solving skills through hands-on activities and creative workshops',
  },
  {
    icon: 'Mic',
    title: 'Public Speaking',
    description: 'Build confidence and communication skills with regular presentations, debates, and elocution',
  },
  {
    icon: 'TrendingUp',
    title: 'Career Planning',
    description: 'Comprehensive career guidance and counselling to help students make informed decisions',
  },
  {
    icon: 'Monitor',
    title: 'Academic Excellence',
    description: 'Rigorous curriculum designed to achieve outstanding results in board examinations',
  },
  {
    icon: 'Palette',
    title: 'Arts & Crafts',
    description: 'Nurture artistic talents through painting, music, dance, and performing arts programs',
  },
  {
    icon: 'Globe',
    title: 'Global Perspective',
    description: 'Develop cultural awareness and international outlook through exchange programs',
  },
  {
    icon: 'FlaskConical',
    title: 'Innovation Lab',
    description: 'State-of-the-art facilities for robotics, coding, and STEM learning',
  },
  {
    icon: 'Dumbbell',
    title: 'Sports & Fitness',
    description: 'Comprehensive physical education with professional coaching in various sports',
  },
];

export const WHY_CHOOSE = {
  heading: 'Why Choose Our Programs?',
  pillars: [
    {
      title: 'Expert Faculty',
      description: 'Highly qualified and experienced teachers dedicated to student success',
    },
    {
      title: 'Modern Infrastructure',
      description: 'State-of-the-art facilities equipped with the latest technology',
    },
    {
      title: 'Holistic Development',
      description: 'Focus on academic, physical, emotional, and social growth',
    },
  ],
};
