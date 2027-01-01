import type { IconName } from '../lib/icons';

export interface ContactBlock {
  icon: IconName;
  title: string;
  lines: string[];
}

export const CONTACT_INTRO = {
  heading: 'Contact & Location',
  subheading: "Visit us or get in touch. We're here to answer your questions",
};

export const CONTACT_BLOCKS: ContactBlock[] = [
  {
    icon: 'MapPin',
    title: 'Address',
    lines: ['Krishnaveni Street, Thirumalai Nagar', 'Thiru Nagar, Ramapuram', 'Chennai, Tamil Nadu', 'India'],
  },
  {
    icon: 'Phone',
    title: 'Phone Numbers',
    lines: [
      'Main Office: +91 44 2345 6789',
      'Admissions: +91 44 2345 6790',
      'Principal: +91 44 2345 6791',
    ],
  },
  {
    icon: 'Mail',
    title: 'Email',
    lines: [
      'General: info@sriveniyammaal.edu.in',
      'Admissions: admissions@sriveniyammaal.edu.in',
      'Principal: principal@sriveniyammaal.edu.in',
    ],
  },
  {
    icon: 'Clock',
    title: 'Office Hours',
    lines: [
      'Monday - Friday: 8:00 AM - 4:00 PM',
      'Saturday: 8:00 AM - 1:00 PM',
      'Sunday: Closed',
    ],
  },
];

export const CONTACT_DETAILS = {
  telephone: '+91 44 2345 6789',
  whatsappNumber: '914423456789',
  email: 'info@sriveniyammaal.edu.in',
  address: {
    street: 'Krishnaveni Street, Thirumalai Nagar, Thiru Nagar, Ramapuram',
    locality: 'Chennai',
    region: 'Tamil Nadu',
    postalCode: '600089',
    country: 'IN',
  },
  geo: {
    latitude: 13.0331757,
    longitude: 80.1818902,
  },
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.0!2d80.1818902!3d13.0331757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5260d5ffe3fbfd%3A0xe5db785c719a53ba!2sSri%20Veniyammaal%20Matric%20Higher%20secondary%20School!5e0!3m2!1sen!2sin!4v1700000000000',
};
