function hydrateLazyImages(container: Element) {
  container.querySelectorAll<HTMLImageElement>('img[data-lazy-src]').forEach((img) => {
    const src = img.dataset.lazySrc;
    if (src && !img.getAttribute('src')) {
      img.setAttribute('src', src);
    }
  });
}

function initPaperDollViewer() {
  const viewer = document.querySelector<HTMLElement>('[data-paper-doll-viewer]');
  if (!viewer) return;
  const img = viewer.querySelector<HTMLImageElement>('[data-paper-doll-img]');
  const caption = viewer.querySelector<HTMLElement>('[data-paper-doll-caption]');
  const buttons = viewer.querySelectorAll<HTMLButtonElement>('[data-paper-doll-tab]');
  if (!img || buttons.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextSrc = btn.dataset.src;
      const nextAlt = btn.dataset.alt;
      const nextCap = btn.dataset.caption;
      if (nextSrc) img.src = nextSrc;
      if (nextAlt) img.alt = nextAlt;
      if (caption && nextCap) caption.textContent = nextCap;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    });
  });
}

function initPortfolioBench() {
  const bench = document.querySelector<HTMLElement>('[data-portfolio-bench]');
  if (!bench) return;

  const cards = Array.from(bench.querySelectorAll<HTMLElement>('[data-exhibit-card]'));
  const pills = Array.from(bench.querySelectorAll<HTMLButtonElement>('[data-exhibit-pick]'));
  const activeIds: [string, string] = ['snorkleprawn', 'orpheus-deck'];

  function renderBench() {
    cards.forEach((card) => {
      const id = card.dataset.exhibitCard || '';
      const slotIdx = activeIds.indexOf(id);
      const isOpen = slotIdx !== -1;
      card.hidden = !isOpen;
      card.classList.toggle('is-open', isOpen);
      card.style.order = isOpen ? String(slotIdx) : '';
      if (isOpen) hydrateLazyImages(card);
    });

    pills.forEach((pill) => {
      const id = pill.dataset.exhibitPick || '';
      const isActive = activeIds.includes(id);
      pill.classList.toggle('is-active', isActive);
      pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const id = pill.dataset.exhibitPick;
      if (!id) return;
      if (activeIds.includes(id)) {
        const card = cards.find((c) => c.dataset.exhibitCard === id);
        card?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      // Swap into the second slot on desktop (keeps slot 0 anchored, or shifts cleanly)
      activeIds[1] = id;
      renderBench();
      const targetCard = cards.find((c) => c.dataset.exhibitCard === id);
      targetCard?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  // Exhibit 01: Snorkle Prawn poke
  const pokeButtons = bench.querySelectorAll<HTMLButtonElement>('[data-snorkle-poke]');
  const snorkleImg = bench.querySelector<HTMLImageElement>('.snorkle-sprite');
  const snorkleStatus = bench.querySelector<HTMLElement>('[data-exhibit-status="snorkleprawn"]');
  const soundBtn = bench.querySelector<HTMLButtonElement>('[data-snorkle-sound]');
  let soundOn = false;
  let pokeTimer: number | undefined;
  let snorkleAudio: HTMLAudioElement | null = null;

  soundBtn?.addEventListener('click', () => {
    soundOn = !soundOn;
    soundBtn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    soundBtn.textContent = soundOn ? 'Sound: On' : 'Sound: Off';
  });

  pokeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!snorkleImg) return;
      const reactionSrc = snorkleImg.dataset.reactionSrc;
      const idleSrc = snorkleImg.dataset.idleSrc;
      if (reactionSrc) snorkleImg.src = reactionSrc;
      snorkleImg.classList.remove('is-poked');
      void snorkleImg.offsetWidth;
      snorkleImg.classList.add('is-poked');
      if (snorkleStatus) snorkleStatus.textContent = 'POKED!';

      if (soundOn) {
        if (!snorkleAudio) {
          snorkleAudio = new Audio('/audio/snorkle-prawn-call.wav');
          snorkleAudio.volume = 0.65;
        }
        snorkleAudio.currentTime = 0;
        snorkleAudio.play().catch(() => {});
      }

      if (pokeTimer) window.clearTimeout(pokeTimer);
      pokeTimer = window.setTimeout(() => {
        if (idleSrc) snorkleImg.src = idleSrc;
        snorkleImg.classList.remove('is-poked');
        if (snorkleStatus) snorkleStatus.textContent = 'IDLE';
      }, 1500);
    });
  });

  // Exhibit 02: Orpheus Deck screen switcher
  const orpheusStage = bench.querySelector<HTMLElement>('[data-orpheus-stage]');
  const orpheusTabs = bench.querySelectorAll<HTMLButtonElement>('[data-orpheus-tab]');
  const orpheusThumbs = bench.querySelectorAll<HTMLButtonElement>('[data-orpheus-thumb]');

  function setOrpheusScreen(index: string) {
    if (orpheusStage) orpheusStage.dataset.activeScreen = index;
    orpheusTabs.forEach((t) => {
      const active = t.dataset.orpheusTab === index;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    orpheusThumbs.forEach((th) => {
      th.classList.toggle('is-active', th.dataset.orpheusThumb === index);
    });
  }

  orpheusTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.orpheusTab) setOrpheusScreen(tab.dataset.orpheusTab);
    });
  });
  orpheusThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      if (thumb.dataset.orpheusThumb) setOrpheusScreen(thumb.dataset.orpheusThumb);
    });
  });

  // Exhibit 03: Junkfeathers 3-tab switcher (Dumpster Choir / GDM / Music TV)
  const jfImg = bench.querySelector<HTMLImageElement>('[data-junkfeathers-img]');
  const jfStatus = bench.querySelector<HTMLElement>('[data-exhibit-status="junkfeathers"]');
  const jfTabs = bench.querySelectorAll<HTMLButtonElement>('[data-junkfeathers-tab]');

  jfTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextSrc = tab.dataset.src;
      const nextAlt = tab.dataset.alt;
      const nextStatus = tab.dataset.status;
      if (jfImg && nextSrc) jfImg.src = nextSrc;
      if (jfImg && nextAlt) jfImg.alt = nextAlt;
      if (jfStatus && nextStatus) jfStatus.textContent = nextStatus;

      jfTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    });
  });

  // Exhibit 03: Agent Mercantile sample 402 quote cycler
  const mercantileBtn = bench.querySelector<HTMLButtonElement>('[data-mercantile-sample]');
  const mercantileOut = bench.querySelector<HTMLElement>('[data-mercantile-output]');
  const sampleQuotes = [
    `machine: VM01 · Site Audit Preflight\nprice:   0.02 USDC / call\nnetwork: base-mainnet (x402)\nquote:   402 OK · ~420ms live check`,
    `machine: VM07 · Brand Palette Extractor\nprice:   0.01 USDC / call\nnetwork: base-mainnet (x402)\nquote:   402 OK · JSON + CSS tokens`,
    `machine: VM12 · Token Risk Preflight\nprice:   0.03 USDC / call\nnetwork: base-mainnet (x402)\nquote:   402 OK · contract & liquidity scan`,
  ];
  let quoteIdx = 0;

  mercantileBtn?.addEventListener('click', () => {
    quoteIdx = (quoteIdx + 1) % sampleQuotes.length;
    if (mercantileOut) mercantileOut.textContent = sampleQuotes[quoteIdx];
  });

  // Exhibit 04: Auto Detailing Guide polish slider
  const polishRange = bench.querySelector<HTMLInputElement>('[data-polish-range]');
  const polishReveal = bench.querySelector<HTMLElement>('[data-polish-reveal]');
  const polishDivider = bench.querySelector<HTMLElement>('[data-polish-divider]');

  polishRange?.addEventListener('input', () => {
    const val = Number(polishRange.value);
    const rightInset = Math.max(0, Math.min(100, 100 - val));
    if (polishReveal) polishReveal.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
    if (polishDivider) polishDivider.style.left = `${val}%`;
  });

  renderBench();
}

initPaperDollViewer();
initPortfolioBench();
