export type PortfolioLayout = 'cassette' | 'map' | 'mono' | 'playful' | 'directory' | 'utility';

export type PortfolioItem = {
  id: string;
  title: string;
  relationship: string;
  description: string;
  href: string;
  accent: string;
  label: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  layout: PortfolioLayout;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'orpheus-deck',
    title: 'Orpheus Deck',
    relationship: 'My Android app',
    description:
      'A public Android four-track recorder with a cassette-like interface, native audio, and a Google Play release.',
    href: 'https://play.google.com/store/apps/details?id=com.junkfeathers.orpheusdeck',
    accent: '#c9b8a4',
    label: 'ANDROID / AUDIO',
    image: '/images/portfolio/orpheus-play-main.webp',
    imageAlt: 'Orpheus Deck main four-track recorder interface from the current Android app',
    featured: true,
    layout: 'cassette',
  },
  {
    id: 'ozarkskey',
    title: 'OzarksKey',
    relationship: 'Independent project',
    description:
      'Regional discovery with map, search, and source routing so people can find trusted local event calendars.',
    href: 'https://ozarkskey.com/',
    accent: '#c5cbb8',
    label: 'MAP / SEARCH',
    image: '/images/portfolio/ozarkskey.webp',
    imageAlt: 'OzarksKey source map with regional discovery and search interface',
    featured: true,
    layout: 'map',
  },
  {
    id: 'junkfeathers',
    title: 'Junkfeathers',
    relationship: 'My art project',
    description:
      'Music and technology presentation with a restrained machine-interface, static architecture, and interactive experiments.',
    href: 'https://junkfeathers.com/',
    accent: '#d8d4cc',
    label: 'MACHINE UI',
    image: '/images/portfolio/junkfeathers.webp',
    imageAlt: 'Junkfeathers monochrome machine-interface homepage',
    featured: true,
    layout: 'mono',
  },
  {
    id: 'auto-detailing-guide',
    title: 'Auto Detailing Guide',
    relationship: 'Independent project',
    description:
      'A directory people can actually search: find detailers by location, service, and business name.',
    href: 'https://autodetailingguide.com/',
    accent: '#d3c7b4',
    label: 'DIRECTORY / SEARCH',
    image: '/images/portfolio/auto-detailing-guide.webp',
    imageAlt: 'Auto Detailing Guide U.S. coverage map with Historic Route 66 overlay',
    featured: false,
    layout: 'directory',
  },
  {
    id: 'can-i-borrow-this',
    title: 'Can I Borrow This?',
    relationship: 'Independent project',
    description:
      'Guided routing that helps people check libraries and borrowing programs instead of buying first.',
    href: 'https://caniborrowthis.com/',
    accent: '#c9d2c4',
    label: 'GUIDED UX',
    image: '/images/portfolio/can-i-borrow-this.webp',
    imageAlt: 'Can I Borrow This search form for item type and ZIP code',
    featured: false,
    layout: 'utility',
  },
  {
    id: 'snorkleprawn',
    title: 'SnorklePrawn',
    relationship: 'Independent project',
    description:
      'A character-led interactive page with lightweight state and a simple commerce handoff.',
    href: 'https://snorkleprawn.com/',
    accent: '#e4d3b4',
    label: 'INTERACTIVE',
    image: '/images/portfolio/snorkleprawn.webp',
    imageAlt: 'SnorklePrawn character on the interactive web page',
    featured: false,
    layout: 'playful',
  },
];

export const featuredPortfolio = portfolioItems.filter((item) => item.featured);
export const moreWork = portfolioItems.filter((item) => !item.featured);

export const contactEmail = 'projects@hoopsnakedesigns.com';

export const serviceAreas = [
  'Mountain Home, AR',
  'Bull Shoals, AR',
  'Norfork, AR',
  'Twin Lakes / Ozarks',
  'US Remote',
] as const;

export type OfferTier = {
  id: string;
  price: string;
  turnaround: string;
  name: string;
  badge?: string;
  featured?: boolean;
  summary: string;
  highlights: readonly string[];
  optionalNote?: string;
  ctaLabel: string;
  prefillLine: string;
};

export const offerTiers: readonly OfferTier[] = [
  {
    id: 'polish-fix',
    price: '$199',
    turnaround: '48-hour turnaround',
    name: '48-Hour Website / AI-App Polish & Fix',
    summary:
      'Fix broken mobile layouts, contact forms, dead links, typography, or Bolt/Lovable/Cursor/v0 prototypes fast.',
    highlights: [
      'Mobile layout, spacing, and typography cleanup',
      'Broken contact forms, dead links, and UI bugs fixed',
      'Fast rescue for Bolt, Lovable, Cursor, or v0 prototypes',
    ],
    ctaLabel: 'Book the $199 Fix',
    prefillLine: 'Interested in: $199 — 48-Hour Website / AI-App Polish & Fix',
  },
  {
    id: 'launch-site',
    price: '$850',
    turnaround: '7-day turnaround',
    name: '7-Day Local Business or Creator Launch Site',
    badge: 'Most Popular',
    featured: true,
    summary:
      'Built for Mountain Home / Twin Lakes / Ozarks local small businesses — and musicians, bands, and independent creators nationwide.',
    highlights: [
      'Custom 1–5 page mobile-first site (no bloated template)',
      'Local businesses: tap-to-call, working contact form, and Google-ready local SEO',
      'Musicians, bands & creators: EPKs, gig calendars, audio/video embeds, and merch links',
    ],
    optionalNote: 'Optional $99/mo care & updates retainer',
    ctaLabel: 'Start the $850 Launch Site',
    prefillLine: 'Interested in: $850 — 7-Day Local Business or Creator Launch Site',
  },
  {
    id: 'custom-build',
    price: '$2,500+',
    turnaround: 'Scoped in writing',
    name: 'Custom Web App, Interactive Tool, or Small-Business Workflow',
    summary:
      'Calculators, searchable directories, custom integrations, or Android and web apps built for a specific job.',
    highlights: [
      'Calculators, directories, and custom business workflows',
      'Focused third-party integrations and publishing tools',
      'Custom web apps or native Android apps with written scope',
    ],
    ctaLabel: 'Scope a Custom Build',
    prefillLine: 'Interested in: $2,500+ — Custom Web App, Interactive Tool, or Small-Business Workflow',
  },
] as const;

export const capabilities = [
  {
    title: 'Fast fixes & AI-app rescue',
    copy: 'Cleanup for broken mobile layouts, contact forms, dead links, or Bolt, Lovable, Cursor, and v0 prototypes that need real engineering.',
  },
  {
    title: 'Local business & creator sites',
    copy: 'Custom mobile-first sites for Mountain Home / Twin Lakes / Ozarks small businesses (tap-to-call, forms, local SEO) and musicians, bands, and independent creators (EPKs, gig calendars, audio/video embeds, merch links).',
  },
  {
    title: 'Web apps & directories',
    copy: 'Focused calculators, searchable directories, and product interfaces when the job and audience are clear enough to build against.',
  },
  {
    title: 'Mobile apps',
    copy: 'Native and mobile-product work when a phone is the right place for the tool, not just a shrunk website.',
  },
  {
    title: 'Custom tools / integrations',
    copy: 'Bounded small-business workflows, publishing systems, and one well-chosen integration instead of a pile of extras.',
  },
] as const;

export const processStages = [
  {
    number: '01',
    title: 'Send a note',
    copy: "Pick a package or send a quick note below — or email me directly. I read it myself and reply about next steps.",
  },
  {
    number: '02',
    title: 'Confirm scope',
    copy: "For $199 fixes and $850 launch sites we align quickly on what's included. For custom builds we talk through goals and constraints.",
  },
  {
    number: '03',
    title: 'Written plan',
    copy: "I'll put scope, timeline, deliverables, and investment in writing before I start building.",
  },
  {
    number: '04',
    title: 'Build + Launch',
    copy: 'I build, test on mobile, review with you, and launch. Optional $99/mo care & updates or separate custom scopes are available after launch.',
  },
] as const;
