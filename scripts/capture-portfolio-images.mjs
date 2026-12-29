#!/usr/bin/env node
/**
 * Captures 3 crisp views (2 cropped Desktop 1280x800 + 1 Mobile 390x844)
 * from each portfolio site's local production static build and composites them
 * into a uniform 1600x900 gallery collage WebP in public/images/portfolio/.
 */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const sharp = require('c:/Projects/Hoopsnake-Designs/sites/autodetailingguide/node_modules/sharp');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
};

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(rootDir, decodeURIComponent(urlPath));
      if (existsSync(filePath) && statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const root = 'c:/Projects/Hoopsnake-Designs/sites';
const projects = [
  {
    id: 'auto-detailing-guide',
    dir: path.join(root, 'autodetailingguide/dist'),
    bg: '#14313d',
    desktop1: '/',
    desktop2: '/route-66/',
    mobile: '/submit/',
    scroll2: 0,
    hideFixture: true,
  },
  {
    id: 'can-i-borrow-this',
    dir: path.join(root, 'caniborrowthis'),
    bg: '#1d3a8a',
    desktop1: '/',
    desktop2: '/guides/history-of-tool-libraries-and-libraries-of-things/',
    mobile: '/',
    scroll2: 180,
  },
  {
    id: 'agent-mercantile',
    dir: path.join(root, 'agent-mercantile/storefront'),
    bg: '#0c1518',
    desktop1: '/',
    desktop2: '/machines/token-risk-preflight/',
    mobile: '/',
    scroll2: 0,
  },
  {
    id: 'ozarkskey',
    dir: path.join(root, 'ozarkskey/dist'),
    bg: '#13241b',
    desktop1: '/',
    desktop2: '/find-a-pro/',
    mobile: '/find-a-pro/',
    scroll2: 150,
  },
  {
    id: 'psychical-excursion',
    dir: path.join(root, 'psychical-excursion/dist'),
    bg: '#161614',
    desktop1: '/',
    desktop2: '/field-notes/',
    mobile: '/audiobook/',
    scroll2: 0,
  },
  {
    id: 'snorkleprawn',
    dir: path.join(root, 'snorkleprawn/dist'),
    bg: '#1d2428',
    desktop1: '/animals/black-rain-frog/',
    desktop2: '/arcade/',
    mobile: '/',
    scroll2: 220,
  },
];

const outDir = path.join(process.cwd(), 'public', 'images', 'portfolio');
mkdirSync(outDir, { recursive: true });

async function roundCorners(buffer, width, height, radius = 16) {
  const mask = Buffer.from(
    `<svg width="${width}" height="${height}"><rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" ry="${radius}" fill="#fff"/></svg>`,
  );
  return sharp(buffer)
    .resize(width, height, { fit: 'cover', position: 'top' })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
}

const browser = await chromium.launch({ channel: 'msedge' });
const desktopPage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });

for (const proj of projects) {
  const { server, baseUrl } = await startStaticServer(proj.dir);
  try {
    console.log(`Capturing ${proj.id} from ${proj.dir}...`);

    await desktopPage.goto(`${baseUrl}${proj.desktop1}`, { waitUntil: 'networkidle', timeout: 30000 });
    if (proj.hideFixture) await desktopPage.addStyleTag({ content: '.fixture-banner { display: none !important; }' });
    await desktopPage.waitForTimeout(500);
    const d1Raw = await desktopPage.screenshot({ clip: { x: 0, y: 0, width: 1280, height: 740 } });

    await desktopPage.goto(`${baseUrl}${proj.desktop2}`, { waitUntil: 'networkidle', timeout: 30000 });
    if (proj.hideFixture) await desktopPage.addStyleTag({ content: '.fixture-banner { display: none !important; }' });
    await desktopPage.waitForTimeout(500);
    if (proj.scroll2 > 0) {
      await desktopPage.evaluate((y) => window.scrollTo(0, y), proj.scroll2);
      await desktopPage.waitForTimeout(300);
    }
    const d2Raw = await desktopPage.screenshot({ clip: { x: 0, y: 0, width: 1280, height: 740 } });

    await mobilePage.goto(`${baseUrl}${proj.mobile}`, { waitUntil: 'networkidle', timeout: 30000 });
    if (proj.hideFixture) await mobilePage.addStyleTag({ content: '.fixture-banner { display: none !important; }' });
    await mobilePage.waitForTimeout(500);
    const mRaw = await mobilePage.screenshot({ clip: { x: 0, y: 0, width: 390, height: 800 } });

    const d1 = await roundCorners(d1Raw, 1060, 408, 16);
    const d2 = await roundCorners(d2Raw, 1060, 408, 16);
    const mob = await roundCorners(mRaw, 420, 820, 26);

    const phoneBezel = Buffer.from(
      `<svg width="440" height="840"><rect x="0" y="0" width="440" height="840" rx="34" fill="#0b0e11" stroke="rgba(255,255,255,0.24)" stroke-width="2"/></svg>`,
    );

    await sharp({
      create: { width: 1600, height: 900, channels: 4, background: proj.bg },
    })
      .composite([
        { input: d1, left: 30, top: 30 },
        { input: d2, left: 30, top: 462 },
        { input: phoneBezel, left: 1126, top: 30 },
        { input: mob, left: 1136, top: 40 },
      ])
      .webp({ quality: 84 })
      .toFile(path.join(outDir, `${proj.id}.webp`));

    console.log(`Saved clean collage: public/images/portfolio/${proj.id}.webp`);
  } finally {
    server.close();
  }
}

await browser.close();
console.log('All 6 clean local collages generated!');
