export interface NavItem {
  label: string;
  href: string;
}

export const HEADER_NAV: NavItem[] = [
  { label: 'About', href: '/#about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Leadership', href: '/#leadership' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_NAV = {
  quickLinks: [
    { label: 'About Us', href: '/#about' },
    { label: 'Admissions', href: '/admissions' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Leadership', href: '/#leadership' },
    { label: 'Careers', href: '/contact' },
  ] satisfies NavItem[],
  academics: [
    { label: 'Curriculum', href: '/#programs' },
    { label: 'Examination', href: '/#about' },
    { label: 'Results', href: '/#about' },
    { label: 'Syllabus', href: '/#about' },
  ] satisfies NavItem[],
};
