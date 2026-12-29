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
    id: 'paper-doll-studio',
    price: 'Free Beta',
    turnaround: 'Public Web Demo',
    name: 'Paper Doll Animation Studio',
    badge: 'Flagship Tool',
    featured: true,
    summary:
      '16mm tabletop cutout & stop-motion studio with Freehand Scissors, Full-Body Auto-Slicer, Webcam Paper Scanner, Live MCP AI control, and offline MP4/GIF export.',
    highlights: [
      'Free public web beta (includes small corner demo watermark on exports)',
      'Connect Claude, Cursor, or Antigravity via live MCP — or animate by hand',
      'Pro Desktop Edition (watermark-free + offline installer) coming soon',
    ],
    optionalNote: 'Try it live right now at hoopsnakedesigns.com/paper-doll-studio/',
    ctaLabel: 'Launch Free Web Beta',
    prefillLine: 'Interested in: Paper Doll Animation Studio Pro Edition / Early Access',
  },
  {
    id: 'custom-tool',
    price: 'Custom',
    turnaround: 'Scoped in writing',
    name: 'Custom Creative Tool, Interactive App, or MCP Workflow',
    summary:
      'Standalone desktop/web tools, interactive directories, games, or native Android apps built with artist-led craft and zero bloat.',
    highlights: [
      'Interactive utilities, calculators, and searchable directories',
      'MCP-connected creative tools and deterministic local-first apps',
      'Written scope, timeline, and full ownership before work begins',
    ],
    ctaLabel: 'Inquire About a Custom Tool',
    prefillLine: 'Interested in: Custom Creative Tool / Interactive App Commission',
  },
  {
    id: 'creator-site',
    price: 'Select',
    turnaround: 'Limited slots',
    name: 'Independent Creator, Artist, or Local Business Site',
    summary:
      'Distinctive, art-directed websites for musicians, authors, makers, and Ozarks businesses who want genuine visual identity — not a generic template.',
    highlights: [
      'Custom mobile-first design with clean typography and zero monthly lock-in',
      'Musicians & creators: EPKs, audio/video showcases, direct merch/book funnels',
      'Local Ozarks businesses: Mountain Home, Twin Lakes, and regional visibility',
    ],
    ctaLabel: 'Request Select Commission',
    prefillLine: 'Interested in: Select Website / Visual Identity Commission',
  },
] as const;

export const capabilities = [
  {
    title: 'Downloadable creative software',
    copy: 'Local-first, tactile tools like Paper Doll Animation Studio — built for artists, musicians, and storytellers who want physical craft without monthly subscription traps.',
  },
  {
    title: 'AI-connected (MCP) studio tools',
    copy: 'Real Model Context Protocol bridges that let creators chat naturally with their own AI to direct cameras, puppets, and timelines while keeping 100% hand control.',
  },
  {
    title: 'Independent web worlds & directories',
    copy: 'Original owned properties — from 50-state Route 66 directories and regional Ozarks hubs to x402 pay-per-call API storefronts and playful character arcades.',
  },
  {
    title: 'Audio & mobile apps (via Junkfeathers)',
    copy: 'Native Android audio tools like Orpheus Deck and creative music-tech experiments built for real musicians.',
  },
  {
    title: 'Select custom commissions',
    copy: 'When the fit is right, I take on select custom interactive tools, artist websites, and data-driven web builds — scoped clearly in writing.',
  },
] as const;

export const processStages = [
  {
    number: '01',
    title: 'Try the work',
    copy: 'Test Paper Doll Animation Studio live or browse the 8 public projects above to see the craft firsthand.',
  },
  {
    number: '02',
    title: 'Send a note',
    copy: "Have a custom tool, app, or select site commission in mind? Send a short note below — I read it myself and reply about next steps.",
  },
  {
    number: '03',
    title: 'Written plan',
    copy: "I'll put scope, timeline, deliverables, and investment in writing before I start building.",
  },
  {
    number: '04',
    title: 'Build + Ship',
    copy: 'I design, build, test on desktop and mobile, and hand over clean code you own outright — with zero forced monthly retainers.',
  },
] as const;
