import type { IconName } from '../lib/icons';

export interface Stat {
  icon: IconName;
  value: string;
  label: string;
}

export const HERO_STATS: Stat[] = [
  { icon: 'Users', value: '2500+', label: 'Students' },
  { icon: 'BookOpen', value: '150+', label: 'Faculty Members' },
  { icon: 'Trophy', value: '98%', label: 'Board Results' },
  { icon: 'Gem', value: '5000+', label: 'Alumni' },
];

export const COLLECTIVE_VISION_STATS: Omit<Stat, 'icon'>[] = [
  { value: '30+', label: 'Years of Excellence' },
  { value: '5000+', label: 'Students Transformed' },
  { value: '100+', label: 'Expert Faculty' },
];
