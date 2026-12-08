import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { contactEmail, offerTiers, serviceAreas } from '@/data/site';

const root = resolve(import.meta.dirname, '..');
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), 'utf8');

describe('Storefront upgrade: local SEO, 3-tier offer ladder, and 3-field form', () => {
  const indexSource = read('src/pages/index.astro');
  const layoutSource = read('src/layouts/BaseLayout.astro');
  const formScript = read('src/scripts/form.ts');

  it('includes Mountain Home / Twin Lakes / Bull Shoals / Norfork SEO metadata and LocalBusiness JSON-LD', () => {
    expect(layoutSource).toContain('Mountain Home, AR');
    expect(layoutSource).toContain('Twin Lakes');
    expect(layoutSource).toContain('Bull Shoals');
    expect(layoutSource).toContain('Norfork');
    expect(layoutSource).toContain("'@type': 'LocalBusiness'");
    expect(layoutSource).toContain('application/ld+json');
    expect(serviceAreas).toContain('Mountain Home, AR');
    expect(serviceAreas).toContain('Bull Shoals, AR');
    expect(serviceAreas).toContain('Norfork, AR');
    expect(serviceAreas).toContain('US Remote');
  });

  it('replaces the $3,500 wall with the 3-tier productized offer ladder', () => {
    expect(offerTiers).toHaveLength(3);
    expect(offerTiers.map((tier) => tier.price)).toEqual(['$199', '$850', '$2,500+']);
    expect(offerTiers[0]?.name).toContain('48-Hour Website / AI-App Polish & Fix');
    expect(offerTiers[1]?.badge).toBe('Most Popular');
    expect(offerTiers[1]?.name).toContain('7-Day Local Business or Creator Launch Site');
    expect(offerTiers[1]?.optionalNote).toContain('$99/mo');
    expect(offerTiers[2]?.name).toContain('Custom Web App, Interactive Tool, or Small-Business Workflow');
    expect(indexSource).toContain('data-offer-select');
    expect(formScript).toContain('[data-offer-select]');
    expect(indexSource).not.toContain('$3,500');
  });

  it('highlights local small businesses and musicians/creators cleanly in hero and in full detail on the $850 tier', () => {
    const heroChunk = indexSource.slice(0, indexSource.indexOf('id="featured"'));
    const launchTier = offerTiers[1];
    const launchTierCopy = `${launchTier?.summary ?? ''} ${(launchTier?.highlights ?? []).join(' ')}`;

    expect(heroChunk).toContain('Mountain Home, Arkansas · Web Studio');
    expect(heroChunk).toContain('local small businesses');
    expect(heroChunk).toContain('musicians');
    expect(heroChunk).toContain('independent creators');
    expect(heroChunk).toContain('broken or AI-built sites');

    expect(launchTierCopy).toContain('local small businesses');
    expect(launchTierCopy).toContain('Mountain Home');
    expect(launchTierCopy).toContain('Twin Lakes');
    expect(launchTierCopy).toContain('Ozarks');
    expect(launchTierCopy).toContain('musicians, bands');
    expect(launchTierCopy).toContain('EPKs');
    expect(launchTierCopy).toContain('gig calendars');
    expect(launchTierCopy).toContain('audio/video embeds');
    expect(launchTierCopy).toContain('merch links');
  });

  it('includes build-safe About portrait slot and polished layout rules', () => {
    const globalCss = read('src/styles/global.css');
    expect(indexSource).toContain('existsSync');
    expect(indexSource).toContain('/images/brand/jonathan-lee.webp');
    expect(globalCss).toContain('align-content: start;');
    expect(globalCss).toContain('.process-step:first-child { padding-left: 0; }');
    expect(globalCss).toContain('grid-template-columns: repeat(3, minmax(0, 1fr));');
  });

  it('uses a 3-field contact form with honeypot and visible direct email link', () => {
    expect(contactEmail).toBe('projects@hoopsnakedesigns.com');
    expect(indexSource).toContain('name="name"');
    expect(indexSource).toContain('name="email"');
    expect(indexSource).toContain('name="message"');
    expect(indexSource).toContain('What do you need help with?');
    expect(indexSource).toContain('name="website"');
    expect(indexSource).toContain('mailto:${contactEmail}');
    expect(indexSource).not.toContain('name="business_name"');
    expect(indexSource).not.toContain('name="budget_band"');
    expect(indexSource).not.toContain('name="decision_path"');
    expect(indexSource).not.toContain('data-project-fit');
  });
});
