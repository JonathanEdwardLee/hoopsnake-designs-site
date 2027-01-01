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
export const contactPhone = '(870) 686-2981';
export const contactPhoneHref = 'tel:+18706862981';
export const contactPhoneSchema = '+1-870-686-2981';

export const serviceAreas = [
  'Mountain Home, AR',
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
    id: 'soldering', price: 'By quote', turnaround: 'Local & mail-in',
    name: 'Music electronics & soldering',
    summary: 'Guitar & bass pickup/preamp wiring, pedal kits, scratchy pots, loose jacks and low-voltage through-hole boards.',
    highlights: ['Guitar & bass pickups, active preamps & 1/4" jacks', 'DIY guitar pedal, synth & through-hole kit assembly', 'Continuity checks and clear assembly photos'],
    ctaLabel: 'Ask about a repair or kit', prefillLine: 'I need help with music electronics, guitar/bass wiring, or kit soldering:',
  },
  {
    id: 'prototype', price: 'By quote', turnaround: 'One-off builds', featured: true, badge: 'Hardware + code',
    name: 'Arduino prototypes',
    summary: 'Tell me what should happen when someone pushes a button, turns a dial or trips a sensor.',
    highlights: ['A working low-voltage bench prototype', 'Arduino sketch and labeled wiring notes', 'Demonstration of the agreed behavior'],
    ctaLabel: 'Describe a prototype', prefillLine: 'I want a working prototype. Here is what it should do:',
  },
  {
    id: 'website', price: 'From $199', turnaround: 'Remote available',
    name: 'Website & AI project repair',
    summary: 'Modernize an older website or finish a site started as an AI project—fixing broken forms, layout bugs and publishing snags.',
    highlights: ['Older site cleanups and unfinished AI builds', 'Forms, links, mobile layout and publishing fixes', 'A repeatable test and a clear change summary'],
    ctaLabel: 'Request a website fix', prefillLine: 'I need a website update or AI project fix. Here is the link and what went wrong:',
  },
];

export const servicePrices = { integration: 'From $599', care: 'From $49/month' };
export const priceList = [
  ...offerTiers.map(t => t.name + ' — ' + t.price),
  'Business software integration — ' + servicePrices.integration,
  'Website care — ' + servicePrices.care,
];

export const capabilities = [
  { title: 'Music gear & custom controls', copy: 'I built Chronos, a stage-tested hardware tempo controller with a single knob and OLED display, and wired a Darkglass active preamp and new pickup into my own bass guitar.' },
  { title: 'Lead forms that actually deliver', copy: 'For my OzarksKey local directory, every project inquiry runs through a verified server pipeline with clear confirmation—so customer leads never quietly disappear.' },
  { title: 'Interactive web tools', copy: 'Paper Doll Animation Studio (Free Beta) lets anyone cut out their own artwork, rig movable joints, sync vocals or music, and export 1080p videos right in a browser.' },
] as const;

export const processStages = [
  { number: '01', title: 'Show the problem', copy: 'Send a part number, kit link or website URL and tell me what should happen.' },
  { number: '02', title: 'Agree on a test', copy: 'We agree on a clear finish line—like a wired pedal working on the bench, or a live test inquiry landing in your inbox.' },
  { number: '03', title: 'Written plan', copy: "I'll put scope, timeline, deliverables, and investment in writing before I start building." },
  { number: '04', title: 'Test together', copy: 'I demonstrate the result and hand over the agreed files, parts and instructions.' },
] as const;
