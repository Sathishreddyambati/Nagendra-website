// ================================================================
// THIRD EYE SCENICS 👁️ — CENTRAL MEDIA & CONTENT CONFIGURATION
// ----------------------------------------------------------------
// This file is the SINGLE SOURCE OF TRUTH for every image, video,
// link and piece of contact info used across the website.
//
// TO REPLACE PLACEHOLDER MEDIA WITH REAL FOOTAGE:
//   1. Upload your file to any host (Vercel Blob, S3, Cloudinary...)
//   2. Paste the URL below in the matching slot. Nothing else changes.
//
// All current visuals are TEMPORARY, licensed stock placeholders
// (Unsplash / Pexels / Mixkit) and are NEVER presented as client work.
// ================================================================

const U = "https://images.unsplash.com/";

/** Build a sized Unsplash URL. Non-Unsplash URLs pass through untouched. */
export const img = (url, w = 1600) =>
  url.startsWith(U) ? `${url}?w=${w}&q=80&auto=format&fit=crop` : url;

// ---------------------------------------------------------------- BRAND
export const BRAND = {
  name: "THIRD EYE SCENICS",
  eye: "\u{1F441}\uFE0F",
  tagline: "DRONE CINEMATOGRAPHY",
  positioning:
    "Drone Cinematography • Real Estate • Weddings • Businesses • Cinematic Reels & Films",
  heroHeadline: "SEE THE WORLD FROM ANOTHER PERSPECTIVE",
  heroSecondary: "CINEMATIC AERIALS. ELEVATED.",
};

// ---------------------------------------------------------------- CONTACT
export const CONTACT = {
  whatsappNumber: "916303241360", // international format, no +
  displayNumber: "+91 63032 41360",
  location: "Madurai, Tamil Nadu, India",
  // Leave blank until the owner supplies them — the UI shows tasteful
  // "coming soon" placeholders for any blank value.
  email: "",
  instagram: "",
  youtube: "",
};

export const waLink = (message) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const DEFAULT_WA_MESSAGE = `Hi THIRD EYE SCENICS ${BRAND.eye} — I'd like to book a drone shoot. Please share availability and a quote.`;
export const QUOTE_WA_MESSAGE = `Hi THIRD EYE SCENICS ${BRAND.eye} — I'd like a quote for an aerial shoot. Could you share your packages?`;

// ---------------------------------------------------------------- SHOWREEL
// TEMPORARY demo reel — replace `videoUrl` with the official showreel.
export const SHOWREEL = {
  placeholder: true, // set false once the real showreel is uploaded
  videoUrl: "https://assets.mixkit.co/videos/4999/4999-1080.mp4",
  videoUrlSd: "https://assets.mixkit.co/videos/4999/4999-720.mp4",
  poster: img(U + "photo-1506905925346-21bda4d32df4", 1920),
  title: "SHOWREEL — VOL. 00",
  note: "Temporary demo footage. The official Third Eye Scenics reel will premiere here.",
};

// Extra verified aerial clips available for future sections.
export const SPARE_CLIPS = [
  "https://assets.mixkit.co/videos/41537/41537-1080.mp4", // curvy hill road
  "https://assets.mixkit.co/videos/42343/42343-1080.mp4", // city at night
  "https://assets.mixkit.co/videos/5008/5008-1080.mp4", // turquoise bay
  "https://assets.mixkit.co/videos/44392/44392-1080.mp4", // low over the sea
  "https://assets.mixkit.co/videos/1954/1954-1080.mp4", // sea waves top-down
  "https://assets.mixkit.co/videos/41401/41401-1080.mp4", // canyon flyover
];

// ---------------------------------------------------------------- WORK / CAPABILITIES
// These are SERVICE CAPABILITIES — not completed client projects.
export const CATEGORIES = [
  {
    id: "weddings",
    label: "Weddings",
    tagline: "Vows from the sky — grand entrances, venues & couple films",
    images: [
      U + "photo-1519741497674-611481863552",
      U + "photo-1465495976277-4387d4b0b4c6",
      U + "photo-1519225421980-715cb0215aed",
    ],
  },
  {
    id: "real-estate",
    label: "Real Estate",
    tagline: "Properties, villas & layouts shown at their full scale",
    images: [
      U + "photo-1600585154340-be6161a56a0c",
      U + "photo-1613490493576-7fde63acd811",
      U + "photo-1512917774080-9991f1c4c750",
    ],
  },
  {
    id: "businesses",
    label: "Businesses",
    tagline: "Storefronts, campuses & city presence from above",
    images: [
      U + "photo-1477959858617-67f85cf4f1df",
      U + "photo-1444723121867-7a241cacace9",
      U + "photo-1449824913935-59a10b8d2000",
    ],
  },
  {
    id: "events",
    label: "Events",
    tagline: "Crowds, stages & celebrations captured in motion",
    images: [
      U + "photo-1492684223066-81342ee5ff30",
      U + "photo-1533174072545-7a4b6ad7a6c3",
      U + "photo-1511795409834-ef04bbd61622",
    ],
  },
  {
    id: "commercial",
    label: "Commercial",
    tagline: "Brand films & product stories with aerial scale",
    images: [
      U + "photo-1441974231531-c6227db76b6e",
      U + "photo-1502920917128-1aa500764cbd",
    ],
  },
  {
    id: "films-music",
    label: "Films & Music",
    tagline: "Cinematic aerials for films, songs & music videos",
    images: [
      U + "photo-1489599849927-2ee91cede3ba",
      U + "photo-1440404653325-ab127d49abc1",
      U + "photo-1485846234645-a62644f84728",
    ],
  },
  {
    id: "travel-tourism",
    label: "Travel & Tourism",
    tagline: "Coastlines, hills & destinations that invite the viewer",
    images: [
      U + "photo-1507525428034-b723cf961d3e",
      U + "photo-1476900543704-4312b78632f8",
      U + "photo-1506905925346-21bda4d32df4",
    ],
  },
  {
    id: "construction",
    label: "Construction",
    tagline: "Site progress, surveys & milestone documentation",
    images: [
      U + "photo-1541888946425-d81bb19240f5",
      U + "photo-1504307651254-35680f356dfd",
    ],
  },
  {
    id: "agriculture",
    label: "Agriculture",
    tagline: "Fields, farms & land shown in full perspective",
    images: [
      U + "photo-1500382017468-9049fed747ef",
      U + "photo-1560493676-04071c5f467b",
    ],
  },
  {
    id: "corporate",
    label: "Corporate",
    tagline: "Headquarters, facilities & team films with polish",
    images: [
      U + "photo-1486406146926-c627a92ad1ab",
      U + "photo-1497366216548-37526070297c",
      U + "photo-1521737604893-d14cc237f11d",
    ],
  },
  {
    id: "social-media",
    label: "Social Media",
    tagline: "Scroll-stopping vertical reels, cut for the feed",
    images: [
      U + "photo-1611162617213-7d7a39e9b1d7",
      U + "photo-1563986768609-322da13575f3",
    ],
  },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);

// ---------------------------------------------------------------- FLY THROUGH THE SCENICS
// The floating frames inside the signature 3D corridor (max 8 for perf).
export const FLY_FRAMES = [
  { id: "f1", categoryId: "weddings", label: "Weddings", image: U + "photo-1519741497674-611481863552" },
  { id: "f2", categoryId: "real-estate", label: "Real Estate", image: U + "photo-1613490493576-7fde63acd811" },
  { id: "f3", categoryId: "travel-tourism", label: "Travel & Tourism", image: U + "photo-1506905925346-21bda4d32df4" },
  { id: "f4", categoryId: "events", label: "Events", image: U + "photo-1492684223066-81342ee5ff30" },
  { id: "f5", categoryId: "businesses", label: "Businesses", image: U + "photo-1477959858617-67f85cf4f1df" },
  { id: "f6", categoryId: "agriculture", label: "Agriculture", image: U + "photo-1500382017468-9049fed747ef" },
  { id: "f7", categoryId: "travel-tourism", label: "Coastlines", image: U + "photo-1500375592092-40eb2168fd21" },
  { id: "f8", categoryId: "films-music", label: "Films & Music", image: U + "photo-1440404653325-ab127d49abc1" },
];

// ---------------------------------------------------------------- SERVICES
export const SERVICES = [
  { id: "cinematography", label: "Drone Cinematography", note: "Story-first aerial films, planned shot by shot" },
  { id: "real-estate", label: "Real Estate Aerials", note: "Property films, layout reveals & twilight exteriors" },
  { id: "weddings", label: "Wedding Films & Reels", note: "Venue reveals, couple shots & celebration coverage" },
  { id: "business", label: "Business Promos", note: "Aerial brand films for shops, resorts & campuses" },
  { id: "events", label: "Events Coverage", note: "Stages, processions & crowds from the best seat in the sky" },
  { id: "reels", label: "Cinematic Reels & Films", note: "Vertical-first edits built for Instagram & YouTube" },
];

// ---------------------------------------------------------------- EQUIPMENT
export const EQUIPMENT = {
  aircraft: "DJI Mini 5 Pro",
  image: "https://images.pexels.com/photos/12436271/pexels-photo-12436271.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  // Only safe, non-speculative statements — no invented spec numbers.
  lines: [
    { k: "PLATFORM", v: "DJI Mini 5 Pro" },
    { k: "CLASS", v: "Compact cinematic drone" },
    { k: "CAPTURE", v: "Stabilized 4K aerial video" },
    { k: "STYLE", v: "Smooth · Controlled · Cinematic" },
  ],
  overview:
    "Third Eye Scenics flies the DJI Mini 5 Pro — a compact, agile cinematic platform that moves quietly through venues, tight locations and open landscapes alike. Small in the air, big on the screen.",
  approach: [
    "Every flight is planned like a film scene — light, movement and story first.",
    "Signature moves: slow reveals, orbits, top-down geometry and rising crane shots.",
    "Low-noise, low-footprint flying that never disturbs the moment below.",
  ],
  deliverables: [
    "Color-graded cinematic films (horizontal, up to 4K)",
    "Vertical reels cut for Instagram & YouTube Shorts",
    "High-resolution aerial stills",
    "Raw footage available on request",
  ],
};

// ---------------------------------------------------------------- ABOUT
export const ABOUT = {
  name: "Devarapu Nagendra",
  role: "Aerial Cinematographer",
  location: "Madurai, Tamil Nadu",
  image: U + "photo-1473968512647-3e447244af8f",
  paragraphs: [
    "Behind Third Eye Scenics is Devarapu Nagendra, an aerial cinematographer based in Madurai, Tamil Nadu — a city of temple towers, old streets and endless light worth filming from above.",
    "The name is the promise: a third eye in the sky. Familiar places become extraordinary the moment you change the perspective — a wedding becomes a scene, a property becomes a landscape, a business becomes a landmark.",
    "Every project is approached like a film: scouted, planned and flown for the story — then edited into something you will actually want to watch twice.",
  ],
};

// ---------------------------------------------------------------- FALLBACKS
export const HERO_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1580056613918-b10076bd4844?crop=entropy&cs=srgb&fm=jpg&q=85&w=1920";

export const CHAPTERS = {
  showreel: "01 — SHOWREEL",
  flythrough: "02 — FLY THROUGH THE SCENICS",
  work: "03 — SELECTED SCENICS",
  services: "04 — SERVICES",
  equipment: "05 — EQUIPMENT",
  about: "06 — THE CINEMATOGRAPHER",
  booking: "07 — BOOK A SHOOT",
  landing: "LANDING",
};
