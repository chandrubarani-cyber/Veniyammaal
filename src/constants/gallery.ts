export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface GalleryEvent {
  id: string;
  title: string;
  date?: string;
  description?: string;
  coverImage: string;
  images: GalleryImage[];
}

export interface GalleryTab {
  id: string;
  label: string;
  pageHeading: string;
  pageSubheading: string;
  images: GalleryImage[];
  events?: GalleryEvent[];
}

export const GALLERY_INTRO = {
  heading: 'Gallery',
  subheading: 'Explore our vibrant campus, state-of-the-art facilities, and memorable moments',
};

const placeholderImage = {
  src: 'https://images.unsplash.com/photo-1595054366683-05ec3dbfba10?auto=format&fit=crop&w=800&q=80',
  alt: 'Placeholder',
  caption: 'Placeholder',
};

export const GALLERY_PREVIEW_TABS: GalleryTab[] = [
  {
    id: 'campus',
    label: 'Campus',
    pageHeading: 'Our Campus',
    pageSubheading: 'Explore our state-of-the-art campus facilities, from our expansive grounds to modern classrooms and specialized rooms.',
    images: [
      {
        src: 'public/images/gallery/2.jpg',
        alt: 'Main school building exterior',
        caption: 'School Building',
      },
      {
        src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80',
        alt: 'Library reading area with bookshelves',
        caption: 'Library',
      },
      {
        src: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
        alt: 'Science laboratory with equipment',
        caption: 'Science Laboratory',
      },
      {
        src: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=800&q=80',
        alt: 'Sports ground with football field',
        caption: 'Sports Ground',
      },
    ],
  },
  {
    id: 'activities',
    label: 'Activities',
    pageHeading: 'Activities',
    pageSubheading: '',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
        alt: 'Students in classroom activity',
        caption: 'Classroom Activities',
      },
      {
        src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
        alt: 'Students painting in art class',
        caption: 'Art Workshops',
      },
      {
        src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
        alt: 'Science experiment in progress',
        caption: 'Science Experiments',
      },
      {
        src: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
        alt: 'Group of students collaborating',
        caption: 'Group Projects',
      },
    ],
  },
  {
    id: 'events',
    label: 'Events',
    pageHeading: 'Events',
    pageSubheading: '',
    images: [
      {
        src: './images/gallery/logo.jpeg',
        alt: 'Graduation ceremony',
        caption: 'Graduation Day',
      },
      {
        src: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=800&q=80',
        alt: 'Sports day event',
        caption: 'Annual Sports Day',
      },
      {
        src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
        alt: 'Cultural programme on stage',
        caption: 'Cultural Fest',
      },
      {
        src: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=80',
        alt: 'Science exhibition display',
        caption: 'Science Exhibition',
      },
    ],
  },
];

export const GALLERY_FULL_TABS: GalleryTab[] = [
  {
    id: 'campus',
    label: 'Campus',
    pageHeading: 'Our Campus',
    pageSubheading: 'Explore our state-of-the-art campus facilities, from our expansive grounds to modern classrooms and specialized rooms.',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
        alt: 'Main school building exterior',
        caption: 'School Building',
      },
      {
        src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80',
        alt: 'Library reading area with bookshelves',
        caption: 'Library',
      },
      {
        src: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
        alt: 'Science laboratory with equipment',
        caption: 'Science Laboratory',
      },
      {
        src: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=800&q=80',
        alt: 'Sports ground with football field',
        caption: 'Sports Ground',
      },
      // Duplicates to fill the 9 spots for the grid
      {
        src: 'https://images.unsplash.com/photo-1544928147-79a2dbc1f389?auto=format&fit=crop&w=800&q=80',
        alt: 'Campus grounds',
        caption: 'Campus Grounds',
      },
      {
        src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80',
        alt: 'Classroom',
        caption: 'Classrooms',
      },
      {
        src: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=800&q=80',
        alt: 'Auditorium',
        caption: 'School Auditorium',
      },
      placeholderImage,
      {
        src: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?auto=format&fit=crop&w=800&q=80',
        alt: 'Hallways',
        caption: 'Hallways',
      },
    ],
  },
  {
    id: 'academics-labs',
    label: 'Academics & Labs',
    pageHeading: 'Academics & Labs',
    pageSubheading: 'A glimpse into our world-class laboratories, interactive classrooms, and vibrant academic culture.',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
        alt: 'Students in classroom activity',
        caption: 'Classroom Activities',
      },
      {
        src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
        alt: 'Students painting in art class',
        caption: 'Art Workshops',
      },
      {
        src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
        alt: 'Science experiment in progress',
        caption: 'Science Experiments',
      },
      {
        src: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
        alt: 'Group of students collaborating',
        caption: 'Group Projects',
      },
      {
        src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
        alt: 'Computer Lab',
        caption: 'Computer Lab',
      },
      placeholderImage,
      {
        src: 'https://images.unsplash.com/photo-1427504494785-319ce515cd69?auto=format&fit=crop&w=800&q=80',
        alt: 'Library Study',
        caption: 'Library Study',
      },
      {
        src: 'https://images.unsplash.com/photo-1510531704581-5b2870902049?auto=format&fit=crop&w=800&q=80',
        alt: 'Physics Lab',
        caption: 'Physics Lab',
      },
      {
        src: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=800&q=80',
        alt: 'Chemistry Lab',
        caption: 'Chemistry Lab',
      },
    ],
  },
  {
    id: 'creativity-events',
    label: 'Creativity & Events',
    pageHeading: 'Creativity & Events',
    pageSubheading: 'Experience our vibrant cultural events, arts, and creative expressions.',
    images: [
      {
        src: './images/gallery/logo.jpeg',
        alt: 'Graduation ceremony',
        caption: 'Graduation Day',
      },
      {
        src: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=800&q=80',
        alt: 'Sports day event',
        caption: 'Annual Sports Day',
      },
      {
        src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
        alt: 'Cultural programme on stage',
        caption: 'Cultural Fest',
      },
      {
        src: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=80',
        alt: 'Science exhibition display',
        caption: 'Science Exhibition',
      },
      {
        src: 'https://images.unsplash.com/photo-1460518451285-97b6aa326961?auto=format&fit=crop&w=800&q=80',
        alt: 'Art Exhibition',
        caption: 'Art Exhibition',
      },
      {
        src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
        alt: 'Music Concert',
        caption: 'Music Concert',
      },
      placeholderImage,
      {
        src: 'https://images.unsplash.com/photo-1560439514-4e9645039924?auto=format&fit=crop&w=800&q=80',
        alt: 'Drama Performance',
        caption: 'Drama Performance',
      },
      {
        src: 'https://images.unsplash.com/photo-1509824227185-9c5a01ceba0d?auto=format&fit=crop&w=800&q=80',
        alt: 'Award Ceremony',
        caption: 'Award Ceremony',
      },
    ],
    events: [
      {
        id: 'graduation-day',
        title: 'Graduation Day',
        date: 'March 2026',
        description: 'Celebrating the academic achievements of our graduating class.',
        coverImage: './images/gallery/logo.jpeg',
        images: [
          { src: './images/gallery/logo.jpeg', alt: 'Graduation ceremony', caption: 'Graduation Ceremony' },
          { src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80', alt: 'Students throwing caps', caption: 'Throwing Caps' },
          { src: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80', alt: 'Valedictorian speech', caption: 'Valedictorian Speech' }
        ]
      },
      {
        id: 'annual-sports-day',
        title: 'Annual Sports Day',
        date: 'February 2026',
        description: 'A day of athletic excellence and teamwork.',
        coverImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
        images: [
          { src: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80', alt: 'Track race start', caption: '100m Sprint' },
          { src: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=800&q=80', alt: 'Relay race', caption: 'Relay Race' },
          { src: 'https://images.unsplash.com/photo-1569074187119-c87815b476da?auto=format&fit=crop&w=800&q=80', alt: 'Medal ceremony', caption: 'Medal Distribution' }
        ]
      },
      {
        id: 'pongal-celebration',
        title: 'Pongal Celebration',
        date: 'January 2026',
        description: 'Traditional harvest festival celebrations.',
        coverImage: 'https://images.unsplash.com/photo-1582046594248-024220b22a0d?auto=format&fit=crop&w=800&q=80',
        images: [
          { src: 'https://images.unsplash.com/photo-1582046594248-024220b22a0d?auto=format&fit=crop&w=800&q=80', alt: 'Pongal pot', caption: 'Traditional Pongal' },
          { src: 'https://images.unsplash.com/photo-1610398000003-11b332b694b2?auto=format&fit=crop&w=800&q=80', alt: 'Kolam design', caption: 'Rangoli/Kolam' },
          { src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80', alt: 'Folk dance', caption: 'Traditional Dance' }
        ]
      },
      {
        id: 'christmas-celebration',
        title: 'Christmas Celebration',
        date: 'December 2025',
        description: 'Joyous holiday festivities with students and staff.',
        coverImage: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=800&q=80',
        images: [
          { src: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=800&q=80', alt: 'Christmas tree', caption: 'Decorated Tree' },
          { src: 'https://images.unsplash.com/photo-1514068574489-503a8eb91592?auto=format&fit=crop&w=800&q=80', alt: 'Carol singing', caption: 'Carol Singing' },
          { src: 'https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=800&q=80', alt: 'Gift exchange', caption: 'Gift Distribution' }
        ]
      },
      {
        id: 'independence-day',
        title: 'Independence Day',
        date: 'August 2025',
        description: 'Flag hoisting and patriotic performances.',
        coverImage: 'https://images.unsplash.com/photo-1532375810565-ffa15cd8b0b8?auto=format&fit=crop&w=800&q=80',
        images: [
          { src: 'https://images.unsplash.com/photo-1532375810565-ffa15cd8b0b8?auto=format&fit=crop&w=800&q=80', alt: 'Flag hoisting', caption: 'Flag Hoisting' },
          { src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80', alt: 'Parade', caption: 'Student Parade' },
          { src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80', alt: 'Cultural performance', caption: 'Patriotic Dance' }
        ]
      }
    ]
  },
];
