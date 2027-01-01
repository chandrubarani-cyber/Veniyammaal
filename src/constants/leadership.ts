export interface Leader {
  name: string;
  role: string;
  portrait: string;
  portraitAlt: string;
  bio: string;
  readMoreHref?: string;
}

export const LEADERSHIP_INTRO = {
  heading: 'The Visionaries Behind the Career-oriented School',
  subheading: 'Meet the Founders and Leaders Who Shape Our Future',
};

export const LEADERS: Leader[] = [
  {
    name: 'Dr. Rajesh Kumar',
    role: 'Chairman & Founder',
    portrait:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    portraitAlt: 'Portrait of Dr. Rajesh Kumar, Chairman & Founder',
    bio: 'A visionary leader with over three decades in educational administration, Dr. Kumar founded the school with a mission to blend academic rigour with strong moral values.',
    readMoreHref: '#',
  },
  {
    name: 'Mrs. Priya Venkatesh',
    role: 'Principal',
    portrait:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    portraitAlt: 'Portrait of Mrs. Priya Venkatesh, Principal',
    bio: 'A compassionate educator committed to fostering a nurturing learning environment where every student develops confidence, character, and academic excellence.',
    readMoreHref: '#',
  },
  {
    name: 'Prof. Anand Krishnan',
    role: 'Academic Director',
    portrait:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    portraitAlt: 'Portrait of Prof. Anand Krishnan, Academic Director',
    bio: 'A distinguished academic with expertise in curriculum development and student assessment. Prof. Krishnan ensures our academic programs meet the highest standards of excellence.',
    readMoreHref: '#',
  },
];

export const COLLECTIVE_VISION = {
  heading: 'Our Collective Vision',
  description:
    'Together, our leadership team is committed to creating an educational environment that nurtures not just academic excellence, but also character, creativity, and critical thinking.',
};

export const COLLECTIVE_VISION_POPUP = {
  title: 'Our Achievements',
  video: {
    src: 'https://cdn.pixabay.com/video/2020/11/09/54974-479525234_large.mp4',
    poster:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=960&q=80',
    ariaLabel: 'Student achievements and success stories',
    
    // 👇👇👇 CHANGE THE YOUTUBE VIDEO LINK HERE 👇👇👇
    youtubeLink: 'https://www.youtube.com/watch?v=t9r4cHJF9ho&list=RDt9r4cHJF9ho&start_radio=1',
    // 👆👆👆 ========================================== 👆👆👆
  },
  highlightsHeading: 'Student Success Stories',
  highlights: [
    '100% Pass Rate in Board Exams',
    'Top University Placements',
    'National & International Awards',
  ],
  storageKey: 'collective-vision-popup-dismissed',
};

export const PRINCIPAL = {
  name: 'Dr. Rajesh Kumar',
  role: 'Principal & Academic Director',
  portrait:
    'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=600&q=80',
  portraitAlt: 'Portrait of Dr. Rajesh Kumar, Principal',
  qualifications: 'Ph.D. in Education, M.Ed., B.Ed.',
  experience: '25+ years in Education Leadership',
  awards: 'National Teacher Award 2018, Best Principal Award 2020',
};

export const MISSION_VISION = {
  mission: {
    title: 'Our Mission',
    text: 'To provide quality education that empowers students with knowledge, skills, and values necessary for their holistic development. We aim to create responsible citizens who contribute meaningfully to society while preserving our rich cultural heritage.',
  },
  vision: {
    title: 'Our Vision',
    text: 'To be a leading educational institution that inspires excellence, fosters innovation, and nurtures compassionate global citizens. We envision a future where our students become change-makers and leaders in their chosen fields.',
  },
};
