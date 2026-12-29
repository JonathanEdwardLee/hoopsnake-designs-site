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
    id: 'auto-detailing-guide',
    title: 'Auto Detailing Guide',
    relationship: 'Independent project',
    description:
      '50-state directory (1,367 shops) in vintage Route 66 style with an interactive NPS corridor map, Shine Bay canvas game, and visual car-care guides.',
    href: 'https://www.autodetailingguide.com/',
    accent: '#d3c7b4',
    label: 'ROUTE 66 DIRECTORY',
    image: '/images/portfolio/auto-detailing-guide.webp',
    imageAlt: 'Auto Detailing Guide 3-view collage: Route 66 homepage hero, Shine Bay detailing game, and mobile Route 66 view',
    featured: true,
    layout: 'directory',
  },
  {
    id: 'can-i-borrow-this',
    title: 'Can I Borrow This?',
    relationship: 'Independent project',
    description:
      'Playful infographic-style U.S. Library of Things & tool library ZIP finder with 35 item categories, flagship tool libraries, and visual lending guides.',
    href: 'https://caniborrowthis.com/',
    accent: '#dce8fa',
    label: 'PLAYFUL INFOGRAPHIC',
    image: '/images/portfolio/can-i-borrow-this.webp',
    imageAlt: 'Can I Borrow This 3-view collage: playful infographic hero, 50-year lending timeline guide, and mobile ZIP finder',
    featured: true,
    layout: 'utility',
  },
  {
    id: 'agent-mercantile',
    title: 'Agent Mercantile',
    relationship: 'Independent project',
    description:
      'Pay-per-call x402 USDC API storefront (12 machines, live 402 quote inspector, MCP server, and 99/100 AI Readiness) built on Node.js and Base.',
    href: 'https://agentmercantile.com/',
    accent: '#c2d3d6',
    label: 'X402 / MCP API',
    image: '/images/portfolio/agent-mercantile.webp',
    imageAlt: 'Agent Mercantile 3-view collage: x402 API storefront, VM12 Token Risk Preflight machine, and mobile view',
    featured: true,
    layout: 'utility',
  },
  {
    id: 'ozarkskey',
    title: 'OzarksKey',
    relationship: 'Independent project',
    description:
      'Cartographic Ozarks regional hub (268 verified MO/AR sources), custom O+K compass seal, outdoor data visuals, and local pro matching.',
    href: 'https://ozarkskey.com/',
    accent: '#c5cbb8',
    label: 'REGIONAL MAP / DATA',
    image: '/images/portfolio/ozarkskey.webp',
    imageAlt: 'OzarksKey 3-view collage: regional source map, Find a Pro seasonal demand chart, and mobile view',
    featured: false,
    layout: 'map',
  },
  {
    id: 'psychical-excursion',
    title: 'Psychical Excursion',
    relationship: 'Independent project',
    description:
      '23-chapter offline-capable guidebook, dark-mode Field Notes essays, 14-minute audio sample player, and direct Fourthwall audiobook store.',
    href: 'https://psychicalexcursion.com/',
    accent: '#cfc9be',
    label: 'EDITORIAL PWA',
    image: '/images/portfolio/psychical-excursion.webp',
    imageAlt: 'Psychical Excursion 3-view collage: editorial guidebook homepage, Field Notes essays, and mobile audiobook page',
    featured: false,
    layout: 'mono',
  },
  {
    id: 'snorkleprawn',
    title: 'Snorkle Prawn & Friends',
    relationship: 'Independent project',
    description:
      'Illustrated character playground (647K+ GIPHY views), interactive Fidget Arcade & Meme Card Maker, 8 Weird Animal guides, and merch mall.',
    href: 'https://snorkleprawn.com/',
    accent: '#f5e1a4',
    label: 'PLAYFUL / ARCADE',
    image: '/images/portfolio/snorkleprawn.webp',
    imageAlt: 'Snorkle Prawn 3-view collage: Black Rain Frog Weird-O-Meter, Fidget Arcade, and mobile homepage',
    featured: false,
    layout: 'playful',
  },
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
    featured: false,
    layout: 'cassette',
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
    featured: false,
    layout: 'mono',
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
