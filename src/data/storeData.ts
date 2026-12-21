import { ASSETS } from './brandFilmData';

export type CurrencyCode = 'UGX' | 'USD' | 'KES';

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number; decimals: number }> = {
  UGX: { symbol: 'UGX', rate: 1, decimals: 0 },
  USD: { symbol: 'USD', rate: 1 / 3700, decimals: 0 },
  KES: { symbol: 'KES', rate: 129 / 3700, decimals: 0 },
};

export function formatPrice(priceUgx: number, currency: CurrencyCode): string {
  const cfg = CURRENCY_RATES[currency];
  const converted = priceUgx * cfg.rate;
  return `${cfg.symbol} ${Math.round(converted).toLocaleString('en-US')}`;
}

export type AudienceFilter = 'All' | 'Men' | 'Women';
export type GiftFilter = 'All' | 'Him' | 'Her';
export type ProductDepartment =
  | 'Apparel'
  | 'Fragrance'
  | 'Footwear'
  | 'Travel'
  | 'Leather'
  | 'African Apparel'
  | 'Residences'
  | 'Couture';

export type AccessoryGroup = 'All' | 'Shoes' | 'Bags' | 'Leather';

export interface StoreProduct {
  id: string;
  brand: string;
  name: string;
  subtitle: string;
  department: ProductDepartment;
  accessoryGroup?: Exclude<AccessoryGroup, 'All'>;
  audience: 'Men' | 'Women' | 'Unisex';
  priceUgx: number | null; // null => Enquire only (e.g. Bespoke Couture / Residences / Reserve)
  multibuyPriceUgx?: number;
  pricePrefix?: string;
  image: string;
  imageFit: 'multiply-contain' | 'cover' | 'card' | 'monogram';
  gallery?: string[];
  galleryFits?: Array<'multiply-contain' | 'cover'>;
  objectPosition?: string;
  description: string;
  details: string[];
  featuredFragrance?: boolean;
  featuredTravel?: boolean;
  featuredGift?: boolean;
  giftTag?: 'Him' | 'Her' | 'Both';
}

export const STORE_PRODUCTS: StoreProduct[] = [
  // Fragrances
  {
    id: 'hermes-terre',
    brand: 'HERMÈS',
    name: "Terre d'Hermès",
    subtitle: 'Eau de Toilette · 100 ml',
    department: 'Fragrance',
    audience: 'Men',
    priceUgx: 540000,
    image: ASSETS.perfumeHermes,
    imageFit: 'multiply-contain',
    description:
      'A mineral-woody classic balancing bright grapefruit and orange zest with flint, pepper, cedar, and dry vetiver. Sourced authentic and presented with complimentary gift wrapping.',
    details: ['Eau de Toilette · 100 ml', 'Woody Mineral Family', 'Authentic House Supply'],
    featuredFragrance: true,
    featuredGift: true,
    giftTag: 'Him',
  },
  {
    id: 'azzaro-wanted',
    brand: 'AZZARO',
    name: 'Wanted',
    subtitle: 'Eau de Toilette · 50 ml / 100 ml',
    department: 'Fragrance',
    audience: 'Men',
    priceUgx: 322461,
    pricePrefix: 'From',
    image: ASSETS.perfumeAzzaroSilver,
    imageFit: 'multiply-contain',
    description:
      'Sculptural brushed-chrome flacon holding bright lemon, ginger, Guatemalan cardamom, and warm tonka bean.',
    details: ['Eau de Toilette · 50 / 100 ml', 'Spicy Woody Citrus', 'Signature Chrome Flacon'],
    featuredFragrance: true,
  },
  {
    id: 'azzaro-wanted-gold',
    brand: 'AZZARO',
    name: 'Wanted Elixir Gold',
    subtitle: 'Eau de Parfum · 100 ml',
    department: 'Fragrance',
    audience: 'Unisex',
    priceUgx: 495000,
    image: ASSETS.perfumeAzzaroGold,
    imageFit: 'multiply-contain',
    description:
      'Burnished gold and smoked amber glass housing a rich nocturnal blend of spiced amber, roasted woods, and smooth vanilla.',
    details: ['Eau de Parfum · 100 ml', 'Warm Amber Woody', 'Evening Edition'],
    featuredFragrance: true,
    featuredGift: true,
    giftTag: 'Both',
  },
  {
    id: 'debonnaire-discovery-hermes',
    brand: 'HERMÈS · PRIVATE EDIT',
    name: "Terre d'Hermès Reserve Gift Box",
    subtitle: 'Presentation Flacon · Gift Wrapped',
    department: 'Fragrance',
    audience: 'Women',
    priceUgx: 615000,
    image: ASSETS.perfumeHermes,
    imageFit: 'multiply-contain',
    description:
      'Curated gift presentation with signature burgundy ribbon wrapping and a personalized note card for Kampala, Kigali, or Nairobi delivery.',
    details: ['Gift Boxed Edition', 'Complimentary Wrapping', 'East Africa Delivery'],
    featuredFragrance: true,
    featuredGift: true,
    giftTag: 'Her',
  },

  // Footwear
  {
    id: 'corey-oxford-stride',
    brand: 'DÉBONNAIRE ATELIER',
    name: 'Corey Cap-Toe Oxford',
    subtitle: 'Mid-brown burnished calf · On-foot',
    department: 'Footwear',
    accessoryGroup: 'Shoes',
    audience: 'Men',
    priceUgx: 1247104,
    image: ASSETS.oxfordStride,
    imageFit: 'multiply-contain',
    description:
      'Refined closed-lacing cap-toe Oxford crafted in hand-burnished mid-brown leather — balanced to anchor tailored charcoal trousers and formal attire.',
    details: ['Hand-Burnished Calfskin', 'Closed Cap-Toe Lacing', 'Leather Outsole'],
    featuredGift: true,
    giftTag: 'Him',
  },
  {
    id: 'corey-oxford-profile',
    brand: 'DÉBONNAIRE ATELIER',
    name: 'Corey Oxford · Side Study',
    subtitle: 'Espresso patina leather',
    department: 'Footwear',
    accessoryGroup: 'Shoes',
    audience: 'Men',
    priceUgx: 1247104,
    image: ASSETS.oxfordSide,
    imageFit: 'multiply-contain',
    description:
      'Architectural profile displaying supple calfskin curves, finely stacked heel, and subtle espresso hand-shading along the toe cap.',
    details: ['Architectural Last', 'Stacked Leather Heel', 'Sizes EU 40–46'],
  },
  {
    id: 'chander-boot-black',
    brand: 'ALDO',
    name: 'Chander Side-Zip Boot',
    subtitle: 'Black smooth leather',
    department: 'Footwear',
    accessoryGroup: 'Shoes',
    audience: 'Men',
    priceUgx: 685000,
    image: ASSETS.bootSide,
    imageFit: 'multiply-contain',
    description:
      'Sleek minimalist ankle boot with refined almond toe, concealed inner zipper, and low block heel for effortless evening tailoring.',
    details: ['Full-Grain Smooth Leather', 'Inner Side Zipper', 'Cushioned Pillow Walk'],
  },
  {
    id: 'chander-boot-detail',
    brand: 'ALDO',
    name: 'Chander Boot · Macro Pair',
    subtitle: 'Overhead finish & stitch study',
    department: 'Footwear',
    accessoryGroup: 'Shoes',
    audience: 'Men',
    priceUgx: 685000,
    image: ASSETS.bootTopPair,
    imageFit: 'multiply-contain',
    description:
      'Top-down studio view capturing symmetric last shaping, fine welt stitching, and brushed metallic zipper pulls.',
    details: ['Symmetrical Last', 'Twin Metallic Zips', 'Complimentary Dust Bag'],
  },

  // Leather Goods
  {
    id: 'creed-leather-wallet-white',
    brand: 'CREED',
    name: 'Leather Sample Wallet · Ivory',
    subtitle: 'Grained leather · Travel organizer',
    department: 'Leather',
    accessoryGroup: 'Leather',
    audience: 'Women',
    priceUgx: 420000,
    image: '/assets/aistudio/creed_wallet_white_closed.webp',
    gallery: [
      '/assets/aistudio/creed_wallet_white_closed.webp',
      '/assets/aistudio/creed_wallet_white_open.webp',
    ],
    galleryFits: ['multiply-contain', 'multiply-contain'],
    imageFit: 'multiply-contain',
    description:
      'Structured ivory grained-leather pocket wallet engineered to carry sample vials, cards, and travel essentials with quiet House crest detailing.',
    details: ['Grained Leather Exterior', 'Multi-Slot Interior', 'Presentation Boxed'],
    featuredGift: true,
    giftTag: 'Her',
  },
  {
    id: 'creed-leather-wallet-open',
    brand: 'CREED',
    name: 'Leather Card & Vial Folio',
    subtitle: 'Ivory grain · Interior edition',
    department: 'Leather',
    accessoryGroup: 'Leather',
    audience: 'Unisex',
    priceUgx: 445000,
    image: '/assets/aistudio/creed_wallet_white_open.webp',
    gallery: [
      '/assets/aistudio/creed_wallet_white_open.webp',
      '/assets/aistudio/creed_wallet_white_closed.webp',
    ],
    galleryFits: ['multiply-contain', 'multiply-contain'],
    imageFit: 'multiply-contain',
    description:
      'Flat-folding leather folio pairing tonal stitching with snug elastic compartments suited for weekend departures and evening gifting.',
    details: ['Tonal Edge Stitching', 'Compact Cabin Profile', 'Complimentary Wrapping'],
  },
  {
    id: 'debonnaire-bespoke-belt',
    brand: 'DÉBONNAIRE ATELIER',
    name: 'Full-Grain Dress Belt Commission',
    subtitle: 'Custom length · Brushed buckle',
    department: 'Leather',
    accessoryGroup: 'Leather',
    audience: 'Men',
    priceUgx: null,
    image: ASSETS.bootMacroToe,
    imageFit: 'multiply-contain',
    description:
      'Hand-finished calfskin dress belts cut to your waist measurement in espresso, cognac, or smooth black to match your Oxford and boot wardrobe.',
    details: ['Full-Grain Calfskin', 'Custom Length Cut', 'Brushed Palladium or Gold Buckle'],
  },

  // Travel & Accessories
  {
    id: 'th-carry-burgundy',
    brand: 'TOMMY HILFIGER',
    name: 'Burgundy Hard-Shell Carry-On',
    subtitle: 'Cabin spinner · Oxblood gloss',
    department: 'Travel',
    accessoryGroup: 'Bags',
    audience: 'Unisex',
    priceUgx: 1380000,
    image: ASSETS.luggageCarryBurgundy,
    imageFit: 'multiply-contain',
    description:
      'Finished in rich oxblood burgundy echoing the DÉBONNAIRE Reserve palette — engineered with four silent spinner wheels and integrated lock.',
    details: ['Cabin Size 55 cm', '360° Silent Spinners', 'Integrated TSA Lock'],
    featuredTravel: true,
    featuredGift: true,
    giftTag: 'Her',
  },
  {
    id: 'th-carry-navy',
    brand: 'TOMMY HILFIGER',
    name: 'Executive Navy Carry-On',
    subtitle: 'Cabin spinner · Midnight gloss',
    department: 'Travel',
    accessoryGroup: 'Bags',
    audience: 'Men',
    priceUgx: 1380000,
    image: ASSETS.luggageCarryNavy,
    imageFit: 'multiply-contain',
    description:
      'Structured midnight navy hard-shell cabin case featuring ribbed reinforcement and signature stripe detailing for regional business transit.',
    details: ['Cabin Size 55 cm', 'Telescopic Aluminum Handle', 'Structured Divider'],
    featuredTravel: true,
  },
  {
    id: 'th-weekender-duffle',
    brand: 'TOMMY HILFIGER',
    name: 'Signature Weekender Duffle',
    subtitle: 'Navy structured travel bag',
    department: 'Travel',
    accessoryGroup: 'Bags',
    audience: 'Unisex',
    priceUgx: 845000,
    image: ASSETS.luggageDuffle,
    imageFit: 'multiply-contain',
    description:
      'Generous overhead-cabin weekender fitted with signature webbed straps and wide zip aperture for effortless overnight departures.',
    details: ['Cabin Friendly', 'Reinforced Webbed Straps', 'Padded Interior Base'],
    featuredTravel: true,
  },
  {
    id: 'th-leather-backpack',
    brand: 'TOMMY HILFIGER',
    name: 'Monogram Pebbled Backpack',
    subtitle: 'Midnight navy · Gold TH crest',
    department: 'Travel',
    accessoryGroup: 'Leather',
    audience: 'Women',
    priceUgx: 720000,
    image: ASSETS.luggageBackpack,
    imageFit: 'multiply-contain',
    description:
      'Supple pebbled navy exterior paired with brushed gold hardware and a dedicated front organizer crafted for airport lounge to city arrival.',
    details: ['Pebbled Texture Finish', 'Brushed Gold Hardware', 'Zip Front Organizer'],
    featuredTravel: true,
  },

  // Residences (Luxury Accommodation)
  {
    id: 'residence-salon',
    brand: 'DÉBONNAIRE RESIDENCES',
    name: 'The Grand Living Salon',
    subtitle: 'Open-plan sanctuary & dining',
    department: 'Residences',
    audience: 'Unisex',
    priceUgx: null,
    image: ASSETS.residenceSalon,
    imageFit: 'cover',
    description:
      'Expansive private residence uniting contemporary architectural poise, curated African ceramics, warm oak shelving, and marble surfaces.',
    details: ['Private Concierge Hosting', 'Full Dining & Lounge', 'Kampala & Regional Stays'],
  },
  {
    id: 'residence-canopy',
    brand: 'DÉBONNAIRE RESIDENCES',
    name: 'The Canopy Suite',
    subtitle: 'Primary bedroom sanctuary',
    department: 'Residences',
    audience: 'Unisex',
    priceUgx: null,
    image: ASSETS.residenceCanopy,
    imageFit: 'cover',
    description:
      'Soft ivory four-poster framing, sheer full-height drapery, and warm indirect ceiling lighting tailored for unhurried rest.',
    details: ['King Canopy Suite', 'Private Dressing Desk', 'Evening Turndown Service'],
  },
  {
    id: 'residence-patio',
    brand: 'DÉBONNAIRE RESIDENCES',
    name: 'The Courtyard Pavilion',
    subtitle: 'Indoor-outdoor woven terrace',
    department: 'Residences',
    audience: 'Unisex',
    priceUgx: null,
    image: ASSETS.residencePatio,
    imageFit: 'cover',
    description:
      'Folding glass doors open onto a serene teak lounge framed by hand-woven African wall discs and lush botanical accents.',
    details: ['Private Terrace Lounge', 'Hand-Woven Wall Art', 'Bespoke Hosting Ready'],
  },
  {
    id: 'residence-study',
    brand: 'DÉBONNAIRE RESIDENCES',
    name: 'The Private Study',
    subtitle: 'Executive lounge & library',
    department: 'Residences',
    audience: 'Unisex',
    priceUgx: null,
    image: ASSETS.residenceStudy,
    imageFit: 'cover',
    description:
      'Quiet workspace lined with louvered charcoal shutters, solid timber desk, and curated vessels arranged across full-height oak joinery.',
    details: ['Louvered Privacy Shutters', 'Executive Work Desk', 'Quiet Wing Access'],
  },

  // Couture & Reserve
  {
    id: 'couture-ceremony',
    brand: 'DÉBONNAIRE COUTURE',
    name: 'Black-Tie & Ivory Bow Gown',
    subtitle: 'Bespoke ceremony pair',
    department: 'Couture',
    audience: 'Unisex',
    priceUgx: null,
    image: ASSETS.couplePortrait,
    imageFit: 'cover',
    objectPosition: 'center 14%',
    description:
      'Individually tailored shawl-lapel tuxedo paired with a sculpted champagne-ivory silk bow gown celebrating modern African distinction.',
    details: ['Private Measurements', 'Kampala & Nairobi Fittings', 'Made to Occasion'],
  },
  {
    id: 'reserve-card',
    brand: 'DÉBONNAIRE RESERVE',
    name: 'Lifestyle Reserve Membership',
    subtitle: 'Concept access · Est. 2026',
    department: 'Couture',
    audience: 'Unisex',
    priceUgx: null,
    image: ASSETS.reserveCard,
    imageFit: 'card',
    description:
      'Private client access connecting you directly to international luxury houses, fragrance curation, luxury accommodation, and regional logistics.',
    details: ['Priority Sourcing', 'Concierge Logistics', 'Invitation Inquiries Open'],
  },
];

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  objectPosition?: string;
  layout?: 'full' | 'membership';
  ctaPrimary: string;
  ctaSecondary: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'gifts',
    eyebrow: 'THE CURATED EDIT',
    headline: 'Gifts of Distinction',
    description:
      'Discover considered expressions in fragrance, Jermyn Street shirting, tailored footwear, African couture, and private residences across East Africa.',
    image: ASSETS.couplePortrait,
    objectPosition: 'center 16%',
    layout: 'full',
    ctaPrimary: 'Shop Collection',
    ctaSecondary: 'Watch Brand Film',
  },
  {
    id: 'membership',
    eyebrow: 'THE QUALITY OF LIFESTYLE CARD',
    headline: 'Lifestyle Reserve',
    description:
      'One private membership card uniting tiered privileges, regional tourism & health partner access, reloadable gift cards, and year-round member savings.',
    image: ASSETS.reserveCard,
    objectPosition: 'center center',
    layout: 'membership',
    ctaPrimary: 'Explore Card Tiers',
    ctaSecondary: 'Watch Brand Film',
  },
  {
    id: 'sanctuary',
    eyebrow: 'LUXURY ACCOMMODATION',
    headline: 'Quiet Sanctuaries',
    description:
      'Architect-designed private suites and salons uniting warm ivory calm, dark timber craft, and contemporary African heritage.',
    image: ASSETS.residenceSalon,
    objectPosition: 'center center',
    layout: 'full',
    ctaPrimary: 'Explore Residences',
    ctaSecondary: 'Watch Brand Film',
  },
  {
    id: 'logistics',
    eyebrow: 'EAST & SOUTHERN AFRICA',
    headline: 'Closer Than Ever',
    description:
      'You no longer have to travel to London, Paris, Milan, or Dubai to experience the world’s most distinguished luxury houses.',
    image: ASSETS.residencePatio,
    objectPosition: 'center center',
    layout: 'full',
    ctaPrimary: 'Shop Accessories',
    ctaSecondary: 'Watch Brand Film',
  },
];

export interface JournalArticle {
  id: string;
  date: string;
  edition: string;
  location: string;
  byline: string;
  readTime: string;
  category: string;
  title: string;
  excerpt: string;
  pullQuote?: string;
  image: string;
  objectPosition?: string;
  paragraphs: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'seasonal-review',
    date: '15 DECEMBER 2026',
    edition: 'Vol. IV · No. 12',
    location: 'KAMPALA',
    byline: 'By the Editorial Desk',
    readTime: '5 min read',
    category: 'COLLECTION CARE',
    title: 'A Seasonal Review of Your Fragrance Collection',
    excerpt:
      'Make space for the perfumes you truly enjoy and understand what each flacon brings to your wardrobe across changing climates.',
    pullQuote:
      'A thoughtful fragrance wardrobe mirrors a well-tailored closet: fewer impulse bottles, deeper daily pleasure.',
    image: '/assets/aistudio/imgi_68_07-Blog-Article-Slices-1536x2060px-Penhaligons-No-Nonsense-Guide-to-Applying-Fragrance_0ca94a15.jpg',
    objectPosition: 'center 25%',
    paragraphs: [
      'A thoughtful fragrance wardrobe mirrors a well-tailored closet. Rather than accumulating impulse bottles, begin by separating bright daytime compositions like Terre d’Hermès from deeper nocturnal amber reserves suited to evening gatherings.',
      'Store every flacon away from direct afternoon sunlight and excessive warmth. Keeping bottles upright inside calm, shaded interiors preserves delicate top notes across changing seasons.',
      'Through DÉBONNAIRE private consultations, clients across Kampala, Kigali, and Nairobi can refine their signature rotation with verified house releases and travel-ready formats.',
    ],
  },
  {
    id: 'guide-woody',
    date: '15 NOVEMBER 2026',
    edition: 'Vol. IV · No. 11',
    location: 'LONDON & KIGALI',
    byline: 'By S. Kabananukye',
    readTime: '4 min read',
    category: 'FRAGRANCE FAMILIES',
    title: 'A Guide to Woody & Mineral Perfumes',
    excerpt:
      'From crisp cedar and flint to warm amber woods — how enduring base notes shape presence from boardroom to dinner.',
    pullQuote:
      'Mineral citrus and cedar carry quiet authority without demanding the room.',
    image: '/assets/aistudio/imgi_69_09-Blog-Article-Slices-1536x2060px-An-Olfactive-Introduction-To-Fragrance-Families_9644cbd4.jpg',
    objectPosition: 'center 35%',
    paragraphs: [
      'Woody and mineral compositions carry quiet authority without demanding attention. Cedar, vetiver, and subtle spice anchor morning meetings and transition effortlessly into dinner.',
      'Pair mineral citrus openings with structured tailoring and crisp shirting; reserve richer amber-gold elixirs for eveningwear and cooler nights.',
    ],
  },
  {
    id: 'travel-capsule',
    date: '15 OCTOBER 2026',
    edition: 'Vol. IV · No. 10',
    location: 'NAIROBI',
    byline: 'By Menswear & Travel Desk',
    readTime: '4 min read',
    category: 'BUYING WELL',
    title: 'Packing a Refined Weekend Wardrobe',
    excerpt:
      'Structured carry-ons, non-iron Jermyn Street shirts, versatile leather footwear, and calm residence stays across the region.',
    pullQuote:
      'Two pairs of well-lasted leather shoes and four non-iron twills will carry you from Entebbe to Cape Town.',
    image: ASSETS.residenceCanopy,
    objectPosition: 'center center',
    paragraphs: [
      'Dependable hard-shell cabin spinners and structured navy weekenders remove friction from regional departures. Pair one burnished Oxford with a sleek black side-zip boot to cover every engagement from daylight briefings to black-tie evenings.',
      'Pack two-ply 80s non-iron shirts rolled loosely inside garment folders so crisp cutaway collars emerge press-ready upon arrival.',
    ],
  },
  {
    id: 'jermyn-street-shirting',
    date: '02 OCTOBER 2026',
    edition: 'Vol. IV · No. 09',
    location: 'JERMYN STREET',
    byline: 'By Sartorial Dispatch',
    readTime: '3 min read',
    category: 'MENSWEAR NOTES',
    title: 'Why Two-Ply 80s Cotton Still Defines Smart Shirting',
    excerpt:
      'An introduction to weave, collar roll, contrast linings, and choosing between Extra Slim, Fitted Slim, and Classic silhouettes.',
    pullQuote:
      'The true measure of a business shirt shows at 6 p.m., when the collar still holds its line.',
    image: '/assets/aistudio/IDSRA014-G17-169185-800px-1040px_2160a9dd.jpg',
    objectPosition: 'center 25%',
    paragraphs: [
      'Twisted two-ply cotton resists creasing naturally while breathing cleanly through equatorial afternoons. Combined with a semi-cutaway collar, it frames a suit jacket cleanly with or without a tie.',
      'With the four-shirt multibuy privilege in our Apparel department, clients can assemble a complete Monday-to-Thursday rotation anchored by white twill, sky stripe, and subtle micro-check.',
    ],
  },
];

export const ACCESSORY_CAROUSEL = [
  { image: ASSETS.oxfordStride, label: 'Corey Cap-Toe Oxford · In Stride' },
  { image: ASSETS.luggageCarryBurgundy, label: 'Burgundy Hard-Shell Carry-On' },
  { image: ASSETS.bootSide, label: 'Chander Side-Zip Boot · Black Leather' },
  { image: ASSETS.luggageBackpack, label: 'Monogram Pebbled Backpack' },
  { image: ASSETS.oxfordSide, label: 'Corey Oxford · Side Last Profile' },
  { image: ASSETS.bootMacroToe, label: 'Chander Boot · Macro Welt Craft' },
];

export const LUXURY_HOUSES = [
  { name: 'CREED', style: 'tracking-[0.26em] font-serif text-[18px]' },
  { name: 'YVES SAINT LAURENT', style: 'tracking-[0.14em] font-medium text-[13px]' },
  { name: 'PENHALIGON’S', style: 'tracking-[0.18em] font-serif text-[17px]' },
  { name: 'DIOR', style: 'tracking-[0.28em] font-serif text-[20px]' },
  { name: 'HERMÈS', style: 'tracking-[0.24em] font-light text-[16px]' },
  { name: 'AMOUAGE', style: 'tracking-[0.22em] font-serif text-[19px]' },
  { name: 'MFK', style: 'tracking-[0.26em] font-medium text-[16px]' },
  { name: 'AZZARO', style: 'tracking-[0.28em] font-medium text-[15px]' },
];
