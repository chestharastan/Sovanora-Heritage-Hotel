export interface HotelLocation3D {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  /** Real high-resolution frame captured directly from the Sovanora master video */
  focusImage: string;
  /** Pin position (%) on the overview still (ESTATE_FRAMES.overview) */
  hotspot: { x: number; y: number };
  /** Smooth cinematic focal zoom target when inspecting this location */
  zoomScale: number;
  zoomOrigin: string;
  /** Optional legacy 3D coordinates kept for compatibility */
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface AccommodationRoom {
  id: string;
  number: string;
  name: string;
  tagline: string;
  pricePerNight: number;
  sizeSqm: number;
  maxGuests: number;
  bedConfig: string;
  view: string;
  image: string;
  summary: string;
  features: string[];
  architecturalNote: string;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  duration: string;
  schedule: string;
  image: string;
  summary: string;
  detail: string;
}

export interface DiningCourse {
  course: string;
  dish: string;
  description: string;
  pairing: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Rooms' | 'Gardens & pool' | 'Dining' | 'Battambang';
  caption: string;
  image: string;
  aspect: 'wide' | 'portrait' | 'square';
}

/**
 * Scroll-driven arrival film, AI-upscaled from the 720p original and encoded
 * for instant seeking. Files under /media are versioned (v2) and cached forever,
 * so a new edit must use a new file name.
 */
export const HERO_VIDEO = {
  sources: {
    720: '/media/hero-v2-720.mp4',
    1080: '/media/hero-v2-1080.mp4',
    1440: '/media/hero-v2-1440.mp4',
  },
  /** File sizes, used for the loader's progress if the server omits Content-Length. */
  bytes: {
    720: 3740242,
    1080: 6785859,
    1440: 9069668,
  },
  poster: '/media/hero-v2-poster-1920.webp',
  posterSrcSet:
    '/media/hero-v2-poster-1280.webp 1280w, /media/hero-v2-poster-1920.webp 1920w, /media/hero-v2-poster-2560.webp 2560w',
  /** The film covers the screen, so on tall screens it's drawn wider than the viewport. */
  posterSizes: '(max-aspect-ratio: 16/9) 178vh, 100vw',
};

export const ESTATE_FRAMES = {
  overview: '/media/estate-v2-overview.webp',
  poolVista: '/media/estate-v2-pool.webp',
  courtyardClose: '/media/estate-v2-courtyard.webp',
};

export const IMAGES = {
  exterior: '/src/assets/images/sovanora_exterior_architecture_1795837390273.jpg',
  mainLobby: '/src/assets/images/sovanora_main_lobby_1795837389479.jpg',
  deluxeGarden: '/src/assets/images/sovanora_deluxe_garden_1795837392144.jpg',
  poolVilla: '/src/assets/images/sovanora_pool_villa_1795837392763.jpg',
  royalSuite: '/src/assets/images/sovanora_royal_suite_1795837394854.jpg',
  lotusDining: '/src/assets/images/sovanora_lotus_dining_1795837396725.jpg',
  tropicalGarden: '/src/assets/images/sovanora_tropical_garden_1795837398059.jpg',
  khmerDetails: '/src/assets/images/sovanora_khmer_details_1795837399841.jpg',
  battambang: '/src/assets/images/experience_battambang_heritage_1795502853533.jpg',
};

export const BRAND_INFO = {
  shortName: 'SOVANORA',
  fullName: 'Sovanora Heritage Hotel & Resort',
  tagline: 'Discover the Beauty of Stillness.',
  address: '18 Lotus Garden Road, Battambang, Cambodia',
  /** Reservations are handled from Phnom Penh; the hotel itself is in Battambang */
  bookingOffice: 'Sen Sok, Phnom Penh, Cambodia',
  phone: '+855 69 260 405',
  email: 'chesthareahtan@gmail.com',
  coordinates: '13.0957° N, 103.2022° E',
};

export const OVERVIEW_CAMERA = {
  pos: [12.5, 11.2, 23.8] as [number, number, number],
  target: [0, 2.2, -3.2] as [number, number, number],
};

export const HOTEL_LOCATIONS_3D: HotelLocation3D[] = [
  {
    id: 'main-lobby',
    number: '01',
    title: 'Main lobby',
    subtitle: 'Open-air arrival pavilion',
    description:
      'Where you arrive. An open-air pavilion with carved teak columns and a three-tiered Khmer roof, looking straight down the pool.',
    highlights: ['Open-air arrival hall', 'Welcome drink on arrival', 'View down the pool'],
    focusImage: ESTATE_FRAMES.courtyardClose,
    hotspot: { x: 50, y: 40 },
    zoomScale: 1.28,
    zoomOrigin: '50% 38%',
    cameraPos: [0.4, 5.8, 4.2],
    cameraTarget: [0, 3.8, -14.8],
  },
  {
    id: 'luxury-villas',
    number: '02',
    title: 'Rooms & villas',
    subtitle: 'Two-storey garden wings',
    description:
      'The rooms sit in quiet two-storey wings on either side of the pool, with teak doors opening onto shaded verandas and gardens.',
    highlights: ['24 rooms and villas', 'Garden or pool views', 'Private plunge pools in villas'],
    focusImage: ESTATE_FRAMES.overview,
    hotspot: { x: 22, y: 44 },
    zoomScale: 1.48,
    zoomOrigin: '16% 44%',
    cameraPos: [-2.4, 5.8, 6.8],
    cameraTarget: [-12.2, 3.5, -4.8],
  },
  {
    id: 'swimming-pool',
    number: '03',
    title: 'Swimming pool',
    subtitle: 'The heart of the hotel',
    description:
      'A 28-metre pool lined with turquoise stone runs through the middle of the hotel, with a sandstone sun deck and palms all around.',
    highlights: ['28-metre pool', 'Sandstone sun deck', 'Shaded by palms'],
    focusImage: ESTATE_FRAMES.poolVista,
    hotspot: { x: 50, y: 69 },
    zoomScale: 1.16,
    zoomOrigin: '50% 68%',
    cameraPos: [5.2, 6.6, 16.8],
    cameraTarget: [0, 1.4, -2.5],
  },
  {
    id: 'lotus-restaurant',
    number: '04',
    title: 'Restaurant',
    subtitle: 'Lotus & Ember',
    description:
      'Our open-air restaurant on the east side of the pool. Breakfast, afternoon tea and Khmer dinners cooked over a wood fire.',
    highlights: ['Open-air, by the pool', 'Wood-fired Khmer cooking', 'Four-course tasting menu'],
    focusImage: ESTATE_FRAMES.courtyardClose,
    hotspot: { x: 70, y: 47 },
    zoomScale: 1.54,
    zoomOrigin: '86% 48%',
    cameraPos: [4.2, 4.4, 13.8],
    cameraTarget: [11.6, 2.3, 4.6],
  },
  {
    id: 'tropical-garden',
    number: '05',
    title: 'Lotus gardens',
    subtitle: 'Ponds and frangipani walk',
    description:
      'Two lotus ponds with carved stone fountains line the southern walkway, shaded by frangipani trees and coconut palms.',
    highlights: ['Pink lotus ponds', 'Stone fountains', 'Shady garden paths'],
    focusImage: ESTATE_FRAMES.courtyardClose,
    hotspot: { x: 83, y: 69 },
    zoomScale: 1.4,
    zoomOrigin: '64% 66%',
    cameraPos: [-9.8, 5.8, 20.5],
    cameraTarget: [0, 1.2, 10.2],
  },
];

export const ACCOMMODATIONS: AccommodationRoom[] = [
  {
    id: 'deluxe-garden-room',
    number: '01',
    name: 'Deluxe Garden Room',
    tagline: 'A bright room that opens straight onto the lotus gardens.',
    pricePerNight: 95,
    sizeSqm: 54,
    maxGuests: 2,
    bedConfig: 'King four-poster bed',
    view: 'Lotus pond and garden view',
    image: IMAGES.deluxeGarden,
    summary:
      'Cool plaster walls, dark teak floors and tall French doors that open onto a shaded stone terrace beside the water gardens.',
    features: [
      'Private garden terrace with a daybed',
      'Carved teak four-poster bed with linen sheets',
      'Walk-in stone rain shower',
      'Breakfast every morning at Lotus & Ember',
    ],
    architecturalNote:
      'On the ground floor, so it catches the morning light and a natural cross-breeze.',
  },
  {
    id: 'heritage-pool-villa',
    number: '02',
    name: 'Heritage Pool Villa',
    tagline: 'A private walled villa with its own plunge pool.',
    pricePerNight: 165,
    sizeSqm: 112,
    maxGuests: 3,
    bedConfig: 'King canopy bed and garden lounge',
    view: 'Private pool and tropical garden',
    image: IMAGES.poolVilla,
    summary:
      'A freestanding villa under a traditional Khmer roof, with its own plunge pool, a shaded teak terrace and a walled garden courtyard.',
    features: [
      '8-metre private heated plunge pool',
      'Shaded teak terrace with loungers',
      'Indoor-outdoor stone bathroom with a soaking tub',
      'Butler service and afternoon tea',
    ],
    architecturalNote:
      'Deep roof eaves shade the terrace from the midday sun while framing the palms.',
  },
  {
    id: 'royal-riverside-suite',
    number: '03',
    name: 'Royal Riverside Suite',
    tagline: 'Our largest suite, with a terrace over the Sangkae River.',
    pricePerNight: 220,
    sizeSqm: 168,
    maxGuests: 4,
    bedConfig: 'Master bedroom and private study',
    view: 'Sangkae River view',
    image: IMAGES.royalSuite,
    summary:
      'High teak-beamed ceilings, hand-woven Cambodian silk and a private sunset terrace with a bronze soaking tub looking over the river.',
    features: [
      'River-view terrace with a bronze bathtub',
      'Separate dining room for private chef dinners',
      'High teak ceilings and Khmer celadon art',
      'Free private sunrise bamboo train trip',
    ],
    architecturalNote:
      'Faces west toward the bend in the Sangkae River to catch Battambang’s evening light.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'discover-battambang',
    number: '01',
    title: 'Walk the old town',
    duration: 'Half day',
    schedule: 'Starts 07:30',
    image: IMAGES.exterior,
    summary: 'A private walk through riverside streets, French-Khmer shophouses and artists’ studios.',
    detail:
      'A local architecture historian takes you through Battambang’s colonial quarter, hidden art studios and century-old pagodas.',
  },
  {
    id: 'bamboo-train',
    number: '02',
    title: 'Bamboo train at sunrise',
    duration: '3 hours',
    schedule: 'Starts 06:15',
    image: IMAGES.battambang,
    summary: 'Ride a traditional bamboo train through the rice fields, with coffee by a lotus pond.',
    detail:
      'Leave at dawn on the narrow countryside line, past rice paddies and sugar palms, and stop at a lotus pond for fresh Cambodian coffee.',
  },
  {
    id: 'phnom-sampeau',
    number: '03',
    title: 'Sunset at Phnom Sampeau',
    duration: 'Late afternoon',
    schedule: 'Starts 16:00',
    image: IMAGES.tropicalGarden,
    summary: 'Climb to a hilltop temple and watch the sun set over the plains.',
    detail:
      'Visit the limestone hill above Battambang for quiet temple views, then watch dusk settle over the rice fields with a chilled lemongrass drink.',
  },
  {
    id: 'khmer-culinary',
    number: '04',
    title: 'Khmer cooking class',
    duration: '4 hours',
    schedule: 'Starts 10:30',
    image: IMAGES.lotusDining,
    summary: 'Shop the morning market with our chef, then cook a four-course Khmer lunch.',
    detail:
      'Pick Kampot pepper, lotus stems and river herbs at the market with our head chef, then cook a four-course lunch in the open-air kitchen.',
  },
];

export const DINING_COURSES: DiningCourse[] = [
  {
    course: 'To start',
    dish: 'Battambang Green Pomelo & Smoked River Fish',
    description:
      'Crispy shallots, roasted peanuts, young lotus shoots and a tamarind dressing.',
    pairing: 'Chilled Pandan & Calamansi Infusion',
  },
  {
    course: 'Soup',
    dish: 'Samlor Korko of Heirloom Squash & Kroeung',
    description:
      'Slow-cooked with lemongrass, galangal, turmeric, toasted rice and morning glory.',
    pairing: '2021 Domaine de la Côte Pinot Blanc',
  },
  {
    course: 'Main',
    dish: 'Amok of Mekong Giant Perch in Banana Leaf',
    description:
      'Steamed in banana leaf with coconut cream and Kampot pepper, served with jasmine rice.',
    pairing: '2020 Meursault Les Narvaux',
  },
  {
    course: 'Dessert',
    dish: 'Caramelized Palm Sugar & Warm Frangipani Custard',
    description:
      'With coconut sorbet, a sesame crisp and Battambang mango.',
    pairing: 'Aged Ratanakiri Honey & Ginger Digestif',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-lobby',
    title: 'Arrival pavilion',
    category: 'Architecture',
    caption: 'The view from the open-air lobby down the length of the pool.',
    image: IMAGES.mainLobby,
    aspect: 'wide',
  },
  {
    id: 'gal-exterior',
    title: 'Colonnade and lotus pond',
    category: 'Architecture',
    caption: 'Limewashed arches, teak doors and carved stone water bowls.',
    image: IMAGES.exterior,
    aspect: 'square',
  },
  {
    id: 'gal-pool-villa',
    title: 'Heritage Pool Villa',
    category: 'Rooms',
    caption: 'A traditional Khmer roof over a private plunge pool.',
    image: IMAGES.poolVilla,
    aspect: 'wide',
  },
  {
    id: 'gal-deluxe',
    title: 'Deluxe Garden Room',
    category: 'Rooms',
    caption: 'Plaster walls and dark teak, opening onto the frangipani garden.',
    image: IMAGES.deluxeGarden,
    aspect: 'wide',
  },
  {
    id: 'gal-royal',
    title: 'Royal Riverside Suite',
    category: 'Rooms',
    caption: 'Teak-beamed ceilings and a bronze bathtub on the river terrace.',
    image: IMAGES.royalSuite,
    aspect: 'wide',
  },
  {
    id: 'gal-dining',
    title: 'Lotus & Ember restaurant',
    category: 'Dining',
    caption: 'Open-air dining by the pool under lantern light.',
    image: IMAGES.lotusDining,
    aspect: 'wide',
  },
  {
    id: 'gal-garden',
    title: 'Lotus garden walk',
    category: 'Gardens & pool',
    caption: 'A sandstone path between lotus ponds, fountains and coconut palms.',
    image: IMAGES.tropicalGarden,
    aspect: 'wide',
  },
  {
    id: 'gal-details',
    title: 'Carved teak and silk',
    category: 'Architecture',
    caption: 'Hand-carved teak screens, celadon pottery and Cambodian golden silk.',
    image: IMAGES.khmerDetails,
    aspect: 'square',
  },
  {
    id: 'gal-battambang',
    title: 'Battambang at dawn',
    category: 'Battambang',
    caption: 'Misty rice fields and palm trees a few minutes from the hotel.',
    image: IMAGES.battambang,
    aspect: 'wide',
  },
];
