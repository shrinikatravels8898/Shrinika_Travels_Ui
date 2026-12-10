export interface TravelGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  category: string;
  readTime: string;
  publishedDate: string;
  heroImage: string;
  heroAlt: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedLinks: {
    label: string;
    href: string;
  }[];
}

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    slug: 'complete-murudeshwar-travel-guide',
    title: 'Complete Murudeshwar Travel Guide: Temple, Beach, Transport & Stays',
    metaTitle: 'Complete Murudeshwar Travel Guide – Temple, Beach & Cabs',
    metaDescription:
      'Plan your trip with our Murudeshwar travel guide covering Murudeshwar Shiva Temple, railway station transfers, local cabs, nearby attractions, and homestays.',
    primaryKeyword: 'Murudeshwar travel guide',
    secondaryKeywords: [
      'Tours and travels in Murudeshwar',
      'Murudeshwar temple and beach guide',
      'Taxi services in Murudeshwar',
    ],
    category: 'Destination Guide',
    readTime: '5 min read',
    publishedDate: '2026-11-15',
    heroImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=1200',
    heroAlt: 'Murudeshwar temple and coastal Karnataka sightseeing landmark',
    excerpt:
      'Everything travelers need before visiting Murudeshwar in Uttara Kannada: reaching by train or airport, temple darshan planning, beach activities, and local transport.',
    sections: [
      {
        heading: 'Why Murudeshwar Is Coastal Karnataka’s Landmark Hub',
        paragraphs: [
          'Located in Bhatkal taluk of Uttara Kannada along the NH-66 coastal highway, Murudeshwar is bordered by the Arabian Sea on three sides at Kanduka Hill. It is renowned for the Murudeshwar Shiva Temple, its towering 20-story Rajagopuram, and the giant seated statue of Lord Shiva overlooking the shoreline.',
          'Because Murudeshwar sits midway between Mangaluru and Goa, it also works smoothly as a base for day trips to Idagunji, Honnavar, Gokarna, Kollur Mookambika, and Jog Falls.',
        ],
      },
      {
        heading: 'How to Reach Murudeshwar by Train, Road, and Air',
        paragraphs: [
          'Murudeshwar Railway Station (MRDW) on the Konkan Railway line connects directly to Bengaluru, Mangaluru, Mumbai, Pune, and Goa. Bhatkal and Honnavar stations are nearby alternatives if train seats to MRDW are full.',
        ],
        bullets: [
          'By Air: Mangaluru International Airport (IXE) is ~155–160 km south (~3.5 hrs via NH-66); Goa Dabolim (GOI) and MOPA (GOX) are ~180–210 km north (~4–4.5 hrs).',
          'By Road: Connected smoothly via 4-lane NH-66 from Udupi (~102 km), Gokarna (~54 km), and Karwar.',
          'Local Pickup: Pre-booking a doorstep cab avoids last-minute station negotiation, especially for early morning or late-night train arrivals.',
        ],
      },
      {
        heading: 'Top Experiences Around Murudeshwar',
        paragraphs: [
          'Most families spend 1 to 3 days here combining spiritual visits with relaxed beach evenings and nearby Western Ghats excursions.',
        ],
        bullets: [
          'Murudeshwar Shiva Temple, Rajagopuram elevator viewpoint, and sunset stroll along Murudeshwar Beach.',
          'Netrani Island scuba diving & snorkeling boat trips departing from Murudeshwar beach.',
          'Short coastal circuits to Idagunji Sri Vinayaka Temple (18 km) and Apsarakonda Waterfall & Beach in Honnavar.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Explore Murudeshwar Tour Packages', href: '/packages' },
      { label: 'Browse Homestays in Murudeshwar', href: '/homestays' },
      { label: 'Book a Murudeshwar Taxi Online', href: '/get-a-cab' },
    ],
  },
  {
    slug: 'netrani-island-scuba-diving-guide',
    title: 'Netrani Island Travel & Scuba Diving Guide from Murudeshwar',
    metaTitle: 'Netrani Island Travel Guide – Scuba Diving & Stays',
    metaDescription:
      'Plan your Netrani Island scuba diving trip from Murudeshwar: boat departures, PADI dive guidance, sea conditions, and nearby homestays.',
    primaryKeyword: 'Netrani Island travel guide',
    secondaryKeywords: [
      'Netrani Island scuba diving booking',
      'Homestays near Netrani Island',
      'Murudeshwar watersports',
    ],
    category: 'Ocean Adventure',
    readTime: '4 min read',
    publishedDate: '2026-11-18',
    heroImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1200',
    heroAlt: 'Coral reef scuba diving waters near Netrani Island off Murudeshwar',
    excerpt:
      'Know how Netrani (Pigeon) Island boat trips work from Murudeshwar, what first-time non-swimmers can expect, and how to pair your morning dive with nearby stays.',
    sections: [
      {
        heading: 'About Netrani Island (Pigeon Island)',
        paragraphs: [
          'Roughly 19 km off the Murudeshwar coast in the Arabian Sea, Netrani Island is a heart-shaped coral island known for clear coastal visibility, reef fish, and shallow coral gardens.',
          'Because trips start early in the morning from Murudeshwar Beach boat points, staying in a nearby homestay or booking an early morning station cab keeps the schedule relaxed.',
        ],
      },
      {
        heading: 'What to Expect as a First-Time Diver',
        paragraphs: [
          'You do not need prior swimming experience for introductory guided dives. Certified PADI dive instructors conduct shallow-water safety briefings before accompanying divers closely underwater.',
        ],
        bullets: [
          'Morning reporting near Murudeshwar Beach with boat transit to the island.',
          'Wetsuit, mask, buoyancy gear, and life jackets provided on site.',
          'Weather-dependent maritime clearances apply during rough seas or peak monsoon.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'View Netrani Scuba Package', href: '/packages' },
      { label: 'Check Homestays Near Netrani Boat Point', href: '/homestays/scenic-homestay' },
      { label: 'Explore Watersports & Cab Services', href: '/services' },
    ],
  },
  {
    slug: 'gokarna-murudeshwar-travel-itinerary',
    title: 'Gokarna & Murudeshwar Travel Itinerary (1 to 3 Days by Private Cab)',
    metaTitle: 'Gokarna & Murudeshwar Travel Itinerary by Cab',
    metaDescription:
      'Practical 1-to-3 day Gokarna and Murudeshwar travel itinerary covering Idagunji, Mirjan Fort, Mahabaleshwar Temple, Om Beach, and Jog Falls.',
    primaryKeyword: 'Gokarna and Murudeshwar travel itinerary',
    secondaryKeywords: [
      'Gokarna tour packages',
      'Murudeshwar to Gokarna cab',
      'Uttara Kannada sightseeing route',
    ],
    category: 'Itinerary',
    readTime: '5 min read',
    publishedDate: '2026-11-20',
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=1200',
    heroAlt: 'Coastal shoreline and hillside drive between Murudeshwar and Gokarna',
    excerpt:
      'See how to cover Murudeshwar Temple, Idagunji Ganapathi, Mirjan Fort, Honnavar backwaters, and Gokarna’s Om & Kudle beaches comfortably without rushing.',
    sections: [
      {
        heading: 'Day 1: Murudeshwar Arrival, Temple Darshan & Sunset Beach',
        paragraphs: [
          'Arrive at Murudeshwar Railway Station, check into your coastal homestay or villa, and spend the evening visiting Murudeshwar Shiva Temple, the Rajagopuram sea overlook, and Murudeshwar Beach.',
        ],
      },
      {
        heading: 'Day 2: Idagunji, Mirjan Fort & Gokarna Beaches (54 km Corridor)',
        paragraphs: [
          'Start around 8:00 AM heading north toward Honnavar and Kumta along NH-66. Stop first at Idagunji Sri Vinayaka Temple, continue to the historic 16th-century laterite Mirjan Fort, visit Gokarna Mahabaleshwar Temple for darshan, and spend the late afternoon at Kudle Beach and Om Beach.',
        ],
        bullets: [
          'Private cab advantage: keep luggage safely in the boot while visiting temples and beaches without switching local autos.',
          'Same-day return to Murudeshwar or direct onward drop to Gokarna hotels / Goa.',
        ],
      },
      {
        heading: 'Optional Day 3: Honnavar Backwaters & Jog Falls',
        paragraphs: [
          'Extend your coastal trip east up the Sharavathi Valley to Honnavar Mangrove Boardwalk, Apsarakonda Waterfall, and Jog Falls (~88 km from Murudeshwar), or south toward Kollur Mookambika & Udupi Sri Krishna Mutt.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'View Gokarna Beach & Temple Day Tour', href: '/packages' },
      { label: 'Compare Sedan, Ertiga & Innova Fleet', href: '/fleet' },
      { label: 'Book Gokarna Outstation Cab', href: '/get-a-cab?destination=Gokarna%20%26%20Om%20Beach' },
    ],
  },
  {
    slug: 'best-time-to-visit-murudeshwar',
    title: 'Best Time to Visit Murudeshwar & Coastal Karnataka by Season',
    metaTitle: 'Best Time to Visit Murudeshwar & Uttara Kannada',
    metaDescription:
      'Season-by-season weather and road guide for Murudeshwar, Netrani scuba diving, Gokarna beaches, and Jog Falls waterfall trips.',
    primaryKeyword: 'Best time to visit Murudeshwar',
    secondaryKeywords: [
      'Coastal Karnataka travel guide',
      'Murudeshwar weather by month',
      'Jog Falls waterfall season',
    ],
    category: 'Travel Planning',
    readTime: '4 min read',
    publishedDate: '2026-11-22',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200',
    heroAlt: 'Calm Arabian Sea waves along the Murudeshwar coast in clear weather',
    excerpt:
      'Compare winter peak season (October–February), summer beach mornings (March–May), and lush Western Ghats monsoon (June–September) to time your coastal Karnataka trip.',
    sections: [
      {
        heading: 'October to February: Pleasant Coastal Weather & Scuba Season',
        paragraphs: [
          'Cool evenings, calmer Arabian Sea swells, and bright skies make October through February the most popular window for family vacations, temple circuits, beach hopping, and Netrani Island scuba diving.',
        ],
      },
      {
        heading: 'June to September: Rainforests & Full-Force Jog Falls',
        paragraphs: [
          'Southwest monsoon rains transform Uttara Kannada and the Western Ghats into deep emerald landscapes, making Jog Falls, Yana Rocks, and Sirsi road trips dramatic. Ocean watersports and Netrani boat rides pause during rough monsoon seas for safety.',
        ],
      },
      {
        heading: 'March to May: Early Darshans & Highway Sunsets',
        paragraphs: [
          'Ideal for quiet weekday temple visits in the morning or evening in air-conditioned cabs and staying cool inside AC coastal homestays.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Browse All Coastal Tour Packages', href: '/packages' },
      { label: 'Check AC Cab Options', href: '/fleet' },
      { label: 'Contact Our Local Travel Desk', href: '/contact' },
    ],
  },
  {
    slug: 'best-places-to-stay-near-murudeshwar',
    title: 'Best Places to Stay Near Murudeshwar: Homestays vs Private Villas',
    metaTitle: 'Best Places to Stay Near Murudeshwar – Homestays',
    metaDescription:
      'Compare peaceful family homestays and private 2–3 BHK rented villas near Murudeshwar beach with self-cooking kitchens and station pickups.',
    primaryKeyword: 'Best places to stay near Murudeshwar',
    secondaryKeywords: [
      'Homestays in Murudeshwar',
      'Best homestays in Uttara Kannada',
      'Family-friendly homestays in Karnataka',
    ],
    category: 'Accommodation Guide',
    readTime: '4 min read',
    publishedDate: '2026-11-25',
    heroImage: '/images/homestay_scenic_exterior_1791654079456.jpg',
    heroAlt: 'Shrinika Scenic Family Homestay exterior surrounded by greenery in Murudeshwar',
    excerpt:
      'How to choose between an intimate coastal family homestay with home-cooked Karavali food and an independent gated villa with a full self-cooking kitchen.',
    sections: [
      {
        heading: 'Why Families Prefer Coastal Homestays Over Temple-Lane Hotels',
        paragraphs: [
          'Hotels right beside crowded temple streets can be noisy and short on multi-car parking. A coastal homestay just 2 to 4 minutes away offers sea breeze, quiet sleep for seniors and children, easy parking, and authentic Karavali hospitality.',
        ],
      },
      {
        heading: 'Scenic Family Homestay vs Private Gated Villa',
        paragraphs: [
          'Depending on your group size and travel style, both stay formats in Murudeshwar include complimentary railway station pickup and drop plus kitchen access:',
        ],
        bullets: [
          'Scenic Family Homestay: Best for couples and families (2–8 guests) wanting fresh home-cooked Karavali meals alongside cooking vessels for light infant/senior meal prep.',
          'Private Rented Villa (2–3 BHK): Best for extended families (up to 10–12 guests) or longer stays seeking an entire standalone gated house with modular kitchen, living lounge, terrace, and 3+ car parking.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Inspect Shrinika Scenic Homestay', href: '/homestays/scenic-homestay' },
      { label: 'Inspect Private Rented Villa', href: '/homestays/private-rented-house' },
      { label: 'View All Stays & Combo Offers', href: '/homestays' },
    ],
  },
  {
    slug: 'best-beaches-places-coastal-karnataka',
    title: 'Best Beaches & Places to Visit in Uttara Kannada & Coastal Karnataka',
    metaTitle: 'Best Places & Beaches in Uttara Kannada & Coastal Karnataka',
    metaDescription:
      'Explore top beaches and destinations in coastal Karnataka: Murudeshwar, Gokarna Om & Kudle beaches, Maravanthe, Malpe, Honnavar backwaters, and Jog Falls.',
    primaryKeyword: 'Best places to visit in Coastal Karnataka',
    secondaryKeywords: [
      'Best beaches in Uttara Kannada',
      'Karnataka coastal road trip guide',
      'Coastal Karnataka tourism',
    ],
    category: 'Road Trip Guide',
    readTime: '5 min read',
    publishedDate: '2026-11-28',
    heroImage: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=1200',
    heroAlt: 'Western Ghats forest and coastal Karnataka road trip scenery',
    excerpt:
      'Discover the scenic coastal road trip along NH-66 connecting Udupi, Maravanthe, Murudeshwar, Honnavar, Kumta, Gokarna, and the Western Ghats.',
    sections: [
      {
        heading: 'Scenic Beaches of Uttara Kannada & Udupi',
        paragraphs: [
          'Karnataka’s coastline along NH-66 combines quiet coves, dramatic cliffs, and temple shores without extreme overcrowding.',
        ],
        bullets: [
          'Murudeshwar Beach & Kanduka Hill: Temple backdrop, sea breeze promenade, and boat point for Netrani Island.',
          'Maravanthe Beach Drive: Scenic highway stretch flanked by the Arabian Sea on one side and Souparnika River on the other.',
          'Gokarna (Om Beach & Kudle Beach): Crescent coves, hillside trails, and historic Mahabaleshwar shrine.',
          'Honnavar (Kasarkod Eco-Beach & Apsarakonda): Sunset hilltop garden, coastal waterfall, and Sharavathi mangrove boardwalk.',
        ],
      },
      {
        heading: 'Quick Highway Detours to Waterfalls & Shrines',
        paragraphs: [
          'Within 1.5 to 2.5 hours of the coast, smooth ghat highways lead to Jog Falls, Yana monolithic limestone spires in Sirsi forests, Kollur Mookambika foothills, and Udupi’s Krishna Mutt & Malpe Sea Walk.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Explore Karnataka Coastal Packages', href: '/packages' },
      { label: 'Compare Outstation Cabs', href: '/fleet' },
      { label: 'Book Custom Coastal Road Trip', href: '/get-a-cab' },
    ],
  },
];

export function getGuideBySlug(slug: string): TravelGuide | undefined {
  return TRAVEL_GUIDES.find((guide) => guide.slug === slug);
}

