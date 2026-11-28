export interface HotelLocation3D {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  /** Real high-resolution frame captured directly from the Sovanora master video */
  focusImage: string;
  /** Pin position (%) on the master overview still (frame_3.jpg) */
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

export interface HighlightMetric {
  id: string;
  value: number;
  prefixZero: boolean;
  label: string;
  sublabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Interiors' | 'Gardens & Pool' | 'Dining' | 'Battambang';
  caption: string;
  image: string;
  aspect: 'wide' | 'portrait' | 'square';
}

export const HERO_VIDEO = {
  scrubSrc: '/assets/aistudio/sovanora_hero_scrub.mp4',
  masterSrc: '/assets/aistudio/gemini_generated_video_e10a2f76_b5642184.mp4',
  poster: '/assets/aistudio/hero_poster.jpg',
};

export const ESTATE_FRAMES = {
  overview: '/assets/aistudio/estate_frames/frame_3.jpg',
  poolVista: '/assets/aistudio/estate_frames/frame_4.jpg',
  courtyardClose: '/assets/aistudio/estate_frames/frame_5.jpg',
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
  phone: '+855 53 740 818',
  email: 'concierge@sovanora-heritage.example',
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
    title: 'Main Lobby',
    subtitle: 'Three-Tiered Khmer Arrival Pavilion',
    description:
      'Set at the northern axis of the estate, the open-air pavilion unites hand-carved espresso teak columns, limewashed masonry, and a tiered ceramic-shingle roof crowned with Naga finials.',
    highlights: ['Open-Air Arrival Court', 'Suspended Amber Lantern', 'Central Pool Sightline'],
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
    title: 'Luxury Villas',
    subtitle: 'Two-Story Cream Stucco & Teak Suites',
    description:
      'Flanking the central water court, quiet two-story residences pair warm limewashed colonnades with louvered dark-teak French doors, upper timber balconies, and private garden sanctuaries.',
    highlights: ['24 Rooms & Villas', 'Hand-Louvered Teak Doors', 'Private Plunge Verandas'],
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
    title: 'Swimming Pool',
    subtitle: 'Central Turquoise-Jade Infinity Court',
    description:
      'A 28-meter mirror-still basin lined in natural turquoise-slate stone anchors the resort, framed by pale sandstone walkways and cantilevered tropical palms.',
    highlights: ['28m Turquoise-Slate Basin', 'Sandstone Sun Deck', 'Dawn Mirror Reflection'],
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
    title: 'Lotus Restaurant',
    subtitle: 'Lotus & Ember Open-Air Dining Sala',
    description:
      'Cantilevered along the eastern edge of the pool, our open-air timber sala welcomes soft garden breezes beneath a swept shingle roof illuminated by warm evening lanterns.',
    highlights: ['Open-Air Poolside Sala', 'Wood-Fired Khmer Hearth', 'Botanical Tasting Menu'],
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
    title: 'Tropical Garden',
    subtitle: 'Twin Lotus Ponds & Frangipani Promenade',
    description:
      'Twin square dark-basalt water basins filled with pink lotus blooms and carved bowl fountains flank the southern sandstone walk, shaded by mature frangipani and coconut palms.',
    highlights: ['Twin Basalt Lotus Ponds', 'Carved Bowl Fountains', 'White Frangipani Groves'],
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
    tagline: 'Sunlit plaster calm opening directly to the lotus courts.',
    pricePerNight: 95,
    sizeSqm: 54,
    maxGuests: 2,
    bedConfig: 'King Teak Four-Poster',
    view: 'Lotus Pond & Frangipani Court',
    image: IMAGES.deluxeGarden,
    summary:
      'Hand-troweled cream plaster walls, wide dark-teak floorboards, and tall French doors opening onto a shaded sandstone terrace beside the water gardens.',
    features: [
      'Private garden veranda with travertine daybed',
      'Hand-carved teak four-poster bed in raw ivory linen',
      'Walk-in limestone rain shower & botanical bath rituals',
      'Daily breakfast at Lotus & Ember',
    ],
    architecturalNote:
      'Positioned along the ground-floor colonnade for natural cross-ventilation and filtered morning light.',
  },
  {
    id: 'heritage-pool-villa',
    number: '02',
    name: 'Heritage Pool Villa',
    tagline: 'A walled Khmer sanctuary with a private emerald stone pool.',
    pricePerNight: 165,
    sizeSqm: 112,
    maxGuests: 3,
    bedConfig: 'King Canopy + Garden Salon',
    view: 'Private Plunge Pool & Tropical Grove',
    image: IMAGES.poolVilla,
    summary:
      'Crowned by a swept dark-shingle Khmer roof, each freestanding villa encloses a private turquoise-slate plunge pool, sunlit timber veranda, and open-air garden courtyard.',
    features: [
      '8-meter private heated emerald-stone plunge pool',
      'Deep shaded teak terrace with handwoven loungers',
      'Indoor-outdoor stone bath & sculptural soaking tub',
      'Dedicated butler & afternoon Kampot tea service',
    ],
    architecturalNote:
      'Sweeping eaves overhang the veranda to shield the interior from midday sun while framing the palms.',
  },
  {
    id: 'royal-riverside-suite',
    number: '03',
    name: 'Royal Riverside Suite',
    tagline: 'Vaulted teak ceilings and uninterrupted Sangkae River serenity.',
    pricePerNight: 220,
    sizeSqm: 168,
    maxGuests: 4,
    bedConfig: 'Master Pavilion + Private Study',
    view: 'Sangkae River & Palm Canopy',
    image: IMAGES.royalSuite,
    summary:
      'Our signature residence elevates traditional Cambodian joinery with exposed timber trusses, hand-loomed golden silk textiles, and a private sunset terrace with a bronze soaking tub.',
    features: [
      'Panoramic river-facing veranda with matte bronze bath',
      'Vaulted dark-teak ceiling & bespoke Khmer celadon art',
      'Separate dining salon for private chef tastings',
      'Complimentary private Bamboo Train dawn excursion',
    ],
    architecturalNote:
      'Oriented west toward the Sangkae River bend to capture Battambang’s amber dusk.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'discover-battambang',
    number: '01',
    title: 'Discover Battambang',
    duration: 'Half Day · Private Architectural Walk',
    schedule: 'Morning · 07:30',
    image: IMAGES.exterior,
    summary: 'Quiet riverside avenues, French-Khmer shophouses, and living ateliers.',
    detail:
      'Explore Battambang’s preserved colonial quarters, hidden contemporary art studios, and century-old pagodas with a local architectural historian.',
  },
  {
    id: 'bamboo-train',
    number: '02',
    title: 'Bamboo Train Adventure',
    duration: '3 Hours · Private Countryside Ride',
    schedule: 'Sunrise · 06:15',
    image: IMAGES.battambang,
    summary: 'Glide through golden rice paddies at first light aboard a traditional norry.',
    detail:
      'Depart at dawn along narrow tracks winding past emerald rice fields and sugar palms, pausing at a rural lotus pond for freshly brewed Cambodian coffee.',
  },
  {
    id: 'phnom-sampeau',
    number: '03',
    title: 'Phnom Sampeau Sunset',
    duration: 'Late Afternoon · Hilltop Pagoda',
    schedule: 'Dusk · 16:00',
    image: IMAGES.tropicalGarden,
    summary: 'Limestone cliffs, hilltop monastic bells, and twilight over the plains.',
    detail:
      'Ascend the limestone massif above Battambang for quiet temple vistas and witness dusk settle across the rice fields with chilled lemongrass infusions.',
  },
  {
    id: 'khmer-culinary',
    number: '04',
    title: 'Khmer Culinary Journey',
    duration: '4 Hours · Market to Hearth',
    schedule: 'Midday · 10:30',
    image: IMAGES.lotusDining,
    summary: 'Morning spice markets, stone-mortar kroeung pastes, and wood-fired cooking.',
    detail:
      'Select Kampot pepper, wild lotus stems, and river herbs alongside our executive chef before preparing a four-course lunch in the open-air sala.',
  },
];

export const DINING_COURSES: DiningCourse[] = [
  {
    course: '01 · Garden Prelude',
    dish: 'Battambang Green Pomelo & Smoked River Fish',
    description:
      'Crisp shallots, roasted peanut praline, young lotus shoots, and tamarind-palm reduction.',
    pairing: 'Chilled Pandan & Calamansi Infusion',
  },
  {
    course: '02 · Claypot Broth',
    dish: 'Samlor Korko of Heirloom Squash & Kroeung',
    description:
      'Slow-simmered lemongrass, galangal, turmeric root, roasted ground rice, and wild morning glory.',
    pairing: '2021 Domaine de la Côte Pinot Blanc',
  },
  {
    course: '03 · Wood-Fired Hearth',
    dish: 'Amok of Mekong Giant Perch in Banana Leaf',
    description:
      'Whipped coconut cream, noni leaves, toasted Kampot red peppercorn oil, and jasmine rice.',
    pairing: '2020 Meursault Les Narvaux',
  },
  {
    course: '04 · Sweet Stillness',
    dish: 'Caramelized Palm Sugar & Warm Frangipani Custard',
    description:
      'Smoked coconut sorbet, toasted sesame tuile, and Battambang seasonal mango.',
    pairing: 'Aged Ratanakiri Honey & Ginger Digestif',
  },
];

export const HOTEL_HIGHLIGHTS: HighlightMetric[] = [
  {
    id: 'rooms',
    value: 24,
    prefixZero: false,
    label: 'Luxury Rooms & Villas',
    sublabel: 'Intimate low-rise heritage residences',
  },
  {
    id: 'pool',
    value: 1,
    prefixZero: true,
    label: 'Infinity Pool',
    sublabel: '28-meter turquoise-slate central basin',
  },
  {
    id: 'dining',
    value: 3,
    prefixZero: true,
    label: 'Signature Dining Experiences',
    sublabel: 'Lotus & Ember, Poolside Tea & Private Villa Hearth',
  },
  {
    id: 'experiences',
    value: 5,
    prefixZero: true,
    label: 'Curated Local Experiences',
    sublabel: 'Private cultural & countryside journeys',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-lobby',
    title: 'The Main Arrival Pavilion',
    category: 'Architecture',
    caption: 'Looking south from the open-air lobby down the turquoise-slate pool court.',
    image: IMAGES.mainLobby,
    aspect: 'wide',
  },
  {
    id: 'gal-exterior',
    title: 'Colonnade & Lotus Basin',
    category: 'Architecture',
    caption: 'Warm limewashed arches, louvered teak doors, and sculpted basalt water bowls.',
    image: IMAGES.exterior,
    aspect: 'square',
  },
  {
    id: 'gal-pool-villa',
    title: 'Heritage Pool Villa',
    category: 'Interiors',
    caption: 'Swept dark-shingle roof over a private emerald-stone plunge pool.',
    image: IMAGES.poolVilla,
    aspect: 'wide',
  },
  {
    id: 'gal-deluxe',
    title: 'Deluxe Garden Room',
    category: 'Interiors',
    caption: 'Sunlit plaster calm with dark teak joinery opening onto the frangipani court.',
    image: IMAGES.deluxeGarden,
    aspect: 'wide',
  },
  {
    id: 'gal-royal',
    title: 'Royal Riverside Suite',
    category: 'Interiors',
    caption: 'Vaulted timber trusses and a bronze soaking veranda overlooking the river.',
    image: IMAGES.royalSuite,
    aspect: 'wide',
  },
  {
    id: 'gal-dining',
    title: 'Lotus & Ember Pavilion',
    category: 'Dining',
    caption: 'Open-air poolside dining beneath swept Khmer eaves and warm lanterns.',
    image: IMAGES.lotusDining,
    aspect: 'wide',
  },
  {
    id: 'gal-garden',
    title: 'Twin Lotus Promenade',
    category: 'Gardens & Pool',
    caption: 'Sandstone walkway flanked by lotus ponds, basalt fountains, and coconut palms.',
    image: IMAGES.tropicalGarden,
    aspect: 'wide',
  },
  {
    id: 'gal-details',
    title: 'Craft & Materiality',
    category: 'Interiors',
    caption: 'Hand-carved teak latticework, celadon ceramics, and Cambodian golden silk.',
    image: IMAGES.khmerDetails,
    aspect: 'square',
  },
  {
    id: 'gal-battambang',
    title: 'Battambang at Dawn',
    category: 'Battambang',
    caption: 'Misty rice paddies and palm silhouettes minutes from the sanctuary gates.',
    image: IMAGES.battambang,
    aspect: 'wide',
  },
];
