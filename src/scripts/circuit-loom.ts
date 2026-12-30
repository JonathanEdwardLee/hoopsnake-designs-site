import bezier from 'bezier-easing';

type LoomMode = 'pcb' | 'arduino' | 'cad' | 'halftone';

interface ModeMeta {
  id: LoomMode;
  caption: string;
  telemetry: (bpm: number, pulseCount: number) => string;
}

const MODES: readonly ModeMeta[] = [
  {
    id: 'pcb',
    caption: '// fig. a · bench soldering & pcb',
    telemetry: (_bpm, pulses) => (pulses > 0 ? `PULSE #${pulses} · 0.0Ω OK` : 'CONTINUITY: 0.0Ω OK'),
  },
  {
    id: 'arduino',
    caption: '// fig. b · arduino & rotary clock',
    telemetry: (bpm) => `CLK ${Math.round(bpm)} BPM · D2–D13`,
  },
  {
    id: 'cad',
    caption: '// fig. c · 180° collinear cad',
    telemetry: () => '91.4° WEAVE · ±0.01',
  },
  {
    id: 'halftone',
    caption: '// fig. d · halftone art matrix',
    telemetry: () => 'SHADER · DUOTONE',
  },
];

const easeSignal = bezier(0.22, 1, 0.36, 1);

interface TraceRoute {
  points: [number, number][];
  accent: boolean;
  speed: number;
  phase: number;
}

// Normalized (-1..1) 45-degree PCB traces radiating from the interlocking Hoopsnake OO mark
const PCB_TRACES: readonly TraceRoute[] = [
  { points: [[-0.92, -0.58], [-0.56, -0.58], [-0.36, -0.38]], accent: true, speed: 0.42, phase: 0.0 },
  { points: [[-0.92, -0.22], [-0.66, -0.22], [-0.52, -0.08]], accent: false, speed: 0.31, phase: 0.35 },
  { points: [[-0.92, 0.24], [-0.62, 0.24], [-0.42, 0.04]], accent: false, speed: 0.36, phase: 0.62 },
  { points: [[-0.92, 0.60], [-0.44, 0.60], [-0.22, 0.38]], accent: true, speed: 0.38, phase: 0.18 },
  { points: [[0.92, -0.60], [0.46, -0.60], [0.24, -0.38]], accent: true, speed: 0.40, phase: 0.5 },
  { points: [[0.92, -0.24], [0.64, -0.24], [0.46, -0.06]], accent: false, speed: 0.33, phase: 0.12 },
  { points: [[0.92, 0.22], [0.66, 0.22], [0.50, 0.06]], accent: true, speed: 0.44, phase: 0.78 },
  { points: [[0.92, 0.58], [0.54, 0.58], [0.34, 0.38]], accent: false, speed: 0.29, phase: 0.41 },
  { points: [[-0.18, -0.88], [-0.18, -0.58], [-0.08, -0.48]], accent: false, speed: 0.35, phase: 0.27 },
  { points: [[0.22, 0.88], [0.22, 0.58], [0.12, 0.48]], accent: true, speed: 0.39, phase: 0.84 },
];

function getThemeColors() {
  const isLight = document.documentElement.dataset.theme === 'light';
  if (isLight) {
    return {
      bg: '#ffffff',
      grid: 'rgba(20, 20, 20, 0.065)',
      gridHot: 'rgba(157, 34, 53, 0.16)',
      primary: '#141414',
      accent: '#961e2b',
      accentGlow: 'rgba(157, 34, 53, 0.38)',
      trace: 'rgba(20, 20, 20, 0.24)',
      gold: '#a17418',
      muted: 'rgba(20, 20, 20, 0.45)',
      cad: '#0284c7',
    };
  }
  return {
    bg: '#141518',
    grid: 'rgba(242, 241, 238, 0.055)',
    gridHot: 'rgba(212, 53, 76, 0.22)',
    primary: '#f2f1ee',
    accent: '#d4354c',
    accentGlow: 'rgba(212, 53, 76, 0.55)',
    trace: 'rgba(242, 241, 238, 0.22)',
    gold: '#e2b857',
    muted: 'rgba(242, 241, 238, 0.42)',
    cad: '#38bdf8',
  };
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

// Draw the EXACT approved 2026-12-30 Hoopsnake OO mark (180° collinear C-arc, 91.4° true over/under weave)
function drawHoopsnakeOO(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  primary: string,
  accent: string,
  bgClear: string,
  wireframe = false,
): void {
  const R = 24 * scale;
  const sw = 6.0 * scale;
  const gap = sw * 0.48;
  const cStroke = sw * 0.94;
  const rC = sw * 0.5 + gap + cStroke * 0.5;
  const backDeg = 2 * Math.asin(rC / (2 * R)) * (180 / Math.PI);
  const biteDeg = -72;

  const ax = cx + (37 - 53) * scale;
  const ay = cy + (48 - 53) * scale;
  const bx = cx + (69 - 53) * scale;
  const by = cy + (58 - 53) * scale;

  const drawSingleRing = (rx: number, ry: number, color: string) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = 'butt';
    if (wireframe) {
      ctx.lineWidth = Math.max(1.2, 1.4 * scale * 0.35);
      // Outer and inner contour lines for CAD wireframe look
      for (const offset of [-sw / 2, sw / 2]) {
        ctx.beginPath();
        ctx.arc(rx, ry, R + offset, degToRad(biteDeg), degToRad(biteDeg - backDeg + 360));
        ctx.stroke();
      }
      const p0x = rx + R * Math.cos(degToRad(biteDeg));
      const p0y = ry + R * Math.sin(degToRad(biteDeg));
      for (const offset of [-cStroke / 2, cStroke / 2]) {
        ctx.beginPath();
        ctx.arc(p0x, p0y, rC + offset, degToRad(biteDeg - 180), degToRad(biteDeg));
        ctx.stroke();
      }
      // Collinear radial cut line
      ctx.beginPath();
      ctx.moveTo(
        rx + (R - rC - cStroke / 2) * Math.cos(degToRad(biteDeg)),
        ry + (R - rC - cStroke / 2) * Math.sin(degToRad(biteDeg)),
      );
      ctx.lineTo(
        rx + (R + rC + cStroke / 2) * Math.cos(degToRad(biteDeg)),
        ry + (R + rC + cStroke / 2) * Math.sin(degToRad(biteDeg)),
      );
      ctx.stroke();
    } else {
      ctx.lineWidth = sw;
      ctx.beginPath();
      ctx.arc(rx, ry, R, degToRad(biteDeg), degToRad(biteDeg - backDeg + 360 + 0.8));
      ctx.stroke();

      const p0x = rx + R * Math.cos(degToRad(biteDeg));
      const p0y = ry + R * Math.sin(degToRad(biteDeg));
      ctx.lineWidth = cStroke;
      ctx.beginPath();
      ctx.arc(p0x, p0y, rC, degToRad(biteDeg - 180), degToRad(biteDeg));
      ctx.stroke();
    }
    ctx.restore();
  };

  // 1. Draw Crimson Ring B
  drawSingleRing(bx, by, accent);

  // 2. Knockout Ring B at top crossing (-28.35° on A) so A passes OVER B
  if (!wireframe) {
    ctx.save();
    ctx.strokeStyle = bgClear;
    ctx.lineWidth = sw + 6.4 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(ax, ay, R, degToRad(-46), degToRad(-10));
    ctx.stroke();
    ctx.restore();
  }

  // 3. Draw Obsidian/Alabaster Ring A
  drawSingleRing(ax, ay, primary);

  // 4. Re-draw Crimson Ring B arc at bottom crossing (+151.65° on B) so B passes OVER A
  if (!wireframe) {
    ctx.save();
    ctx.strokeStyle = bgClear;
    ctx.lineWidth = sw + 6.4 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(bx, by, R, degToRad(134), degToRad(170));
    ctx.stroke();

    ctx.strokeStyle = accent;
    ctx.lineWidth = sw;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.arc(bx, by, R, degToRad(126), degToRad(178));
    ctx.stroke();
    ctx.restore();
  }
}

function pointAlongPolyline(pts: [number, number][], t: number): [number, number] {
  const segLens: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segLens.push(len);
    total += len;
  }
  let target = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < segLens.length; i++) {
    if (target <= segLens[i] || i === segLens.length - 1) {
      const f = segLens[i] > 0 ? target / segLens[i] : 0;
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f,
      ];
    }
    target -= segLens[i];
  }
  return pts[pts.length - 1];
}

function initCircuitLoom(root: HTMLElement): void {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-loom-canvas]');
  const stage = root.querySelector<HTMLElement>('[data-loom-stage]');
  const captionEl = root.querySelector<HTMLElement>('[data-loom-caption]');
  const telemetryEl = root.querySelector<HTMLElement>('[data-loom-telemetry]');
  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-loom-mode]'));
  if (!canvas || !stage) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let modeIndex = 0;
  let userLockedMode = false;
  let pointerX = -999;
  let pointerY = -999;
  let dragging = false;
  let dragStartAngle = 0;
  let dialAngle = 0;
  let bpm = 120;
  let pulseCount = 0;
  let ripple = { x: 0, y: 0, age: 99 };
  let width = 480;
  let height = 360;
  let dpr = 1;

  const setMode = (nextIdx: number, manual = false) => {
    modeIndex = ((nextIdx % MODES.length) + MODES.length) % MODES.length;
    if (manual) userLockedMode = true;
    const meta = MODES[modeIndex];
    if (captionEl) captionEl.textContent = meta.caption;
    if (telemetryEl) telemetryEl.textContent = meta.telemetry(bpm, pulseCount);
    modeButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.loomMode === meta.id ? 'true' : 'false');
    });
  };

  modeButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      setMode(idx, true);
      if (reducedMotion) renderFrame(0);
    });
  });

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducedMotion) renderFrame(0);
  };

  const renderFrame = (nowMs: number) => {
    const t = nowMs * 0.001;
    const pal = getThemeColors();
    const mode = MODES[modeIndex].id;
    const cx = width / 2;
    const cy = height / 2;
    const minDim = Math.min(width, height);
    const ooScale = (minDim * 0.56) / 106;

    // 1. Background + Subtle Reactive Matrix Tiles (aonnoysengupta.com inspired)
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const cell = 22;
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let x = (width % cell) / 2; x < width; x += cell) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = (height % cell) / 2; y < height; y += cell) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Highlight matrix cells near cursor + subtle ambient accent pixels
    const ox = (width % cell) / 2;
    const oy = (height % cell) / 2;
    if (pointerX > 0 && pointerY > 0) {
      const gx = Math.floor((pointerX - ox) / cell);
      const gy = Math.floor((pointerY - oy) / cell);
      for (let dx = -2; dx <= 2; dx++) {
        for (let dy = -2; dy <= 2; dy++) {
          const dist = Math.hypot(dx, dy);
          if (dist <= 2.2) {
            ctx.fillStyle = pal.gridHot;
            ctx.globalAlpha = Math.max(0.08, (1 - dist / 2.4) * 0.65);
            ctx.fillRect(ox + (gx + dx) * cell + 1, oy + (gy + dy) * cell + 1, cell - 2, cell - 2);
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    // Single ambient Razorback accent pixel drifting cleanly on grid
    const pxIdx = Math.floor(t * 0.9) % 12;
    const ambX = ox + (((pxIdx * 7 + 3) % Math.max(4, Math.floor(width / cell))) * cell);
    const ambY = oy + (((pxIdx * 5 + 2) % Math.max(4, Math.floor(height / cell))) * cell);
    ctx.fillStyle = pal.accent;
    ctx.globalAlpha = 0.28 + 0.22 * Math.sin(t * 3.2);
    ctx.fillRect(ambX + 2, ambY + 2, cell - 4, cell - 4);
    ctx.globalAlpha = 1;

    // 2. Mode-Specific Art-in-Tech Layers
    if (mode === 'pcb') {
      // 45-degree PCB traces + through-hole solder vias + glowing Razorback signal packets
      const halfW = width * 0.46;
      const halfH = height * 0.44;
      PCB_TRACES.forEach((tr) => {
        const pts: [number, number][] = tr.points.map(([nx, ny]) => [cx + nx * halfW, cy + ny * halfH]);
        ctx.beginPath();
        pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.strokeStyle = tr.accent ? pal.accent : pal.trace;
        ctx.globalAlpha = tr.accent ? 0.55 : 0.7;
        ctx.lineWidth = tr.accent ? 1.8 : 1.3;
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Solder pad via at outer terminal
        const [sx, sy] = pts[0];
        ctx.beginPath();
        ctx.arc(sx, sy, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = pal.bg;
        ctx.fill();
        ctx.strokeStyle = tr.accent ? pal.gold : pal.muted;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Inner terminal pad
        const [ex, ey] = pts[pts.length - 1];
        ctx.beginPath();
        ctx.arc(ex, ey, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = tr.accent ? pal.accent : pal.muted;
        ctx.fill();

        // Animated signal packet
        if (!reducedMotion) {
          const rawP = (t * tr.speed + tr.phase) % 1;
          const eased = easeSignal(rawP);
          const [px, py] = pointAlongPolyline(pts, eased);
          ctx.beginPath();
          ctx.arc(px, py, tr.accent ? 3.2 : 2.3, 0, Math.PI * 2);
          ctx.fillStyle = tr.accent ? pal.accent : pal.gold;
          ctx.shadowColor = tr.accent ? pal.accentGlow : pal.gold;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Click continuity ripple
      if (ripple.age < 1.2) {
        const prog = easeSignal(ripple.age / 1.2);
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, 8 + prog * minDim * 0.42, 0, Math.PI * 2);
        ctx.strokeStyle = pal.accent;
        ctx.globalAlpha = (1 - prog) * 0.75;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      drawHoopsnakeOO(ctx, cx, cy, ooScale, pal.primary, pal.accent, pal.bg, false);
    } else if (mode === 'arduino') {
      // Draggable Rotary Encoder Ring (Chronos tribute) + D2..D13 Pin Bus + Live PWM Scope
      const dialR = minDim * 0.38;
      const tickCount = 36;
      for (let i = 0; i < tickCount; i++) {
        const ang = (i / tickCount) * Math.PI * 2 + dialAngle;
        const major = i % 3 === 0;
        const r1 = dialR - (major ? 7 : 3.5);
        const r2 = dialR + (major ? 5 : 2.5);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
        ctx.strokeStyle = major ? pal.accent : pal.trace;
        ctx.lineWidth = major ? 1.8 : 1;
        ctx.stroke();
      }

      // Active rotary indicator dot
      const indX = cx + Math.cos(dialAngle - Math.PI / 2) * (dialR + 10);
      const indY = cy + Math.sin(dialAngle - Math.PI / 2) * (dialR + 10);
      ctx.beginPath();
      ctx.arc(indX, indY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = pal.accent;
      ctx.fill();

      // D2-D7 & D8-D13 pin indicators on left/right edges
      const beatHz = bpm / 60;
      const activePin = Math.floor(t * beatHz * 2) % 6;
      ctx.font = '10px "IBM Plex Mono", monospace';
      for (let i = 0; i < 6; i++) {
        const py = height * 0.2 + i * (height * 0.11);
        const litL = i === activePin;
        const litR = (5 - i) === activePin;
        ctx.fillStyle = litL ? pal.accent : pal.muted;
        ctx.fillRect(16, py - 3, 6, 6);
        ctx.fillText(`D${i + 2}`, 28, py + 3);
        ctx.fillStyle = litR ? pal.gold : pal.muted;
        ctx.fillRect(width - 22, py - 3, 6, 6);
        ctx.fillText(`D${i + 8}`, width - 48, py + 3);
      }

      // Live PWM Square Wave Oscilloscope along bottom
      const waveY = height - 24;
      const waveAmp = 9;
      const period = Math.max(24, 96 - (bpm - 40) * 0.35);
      const shift = (t * bpm * 1.4) % period;
      ctx.beginPath();
      for (let x = 18; x < width - 18; x += 2) {
        const phase = ((x + shift) % period) / period;
        const y = phase < 0.45 ? waveY - waveAmp : waveY + waveAmp;
        if (x === 18) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      drawHoopsnakeOO(ctx, cx, cy - 6, ooScale * 0.88, pal.primary, pal.accent, pal.bg, false);
    } else if (mode === 'cad') {
      // Architectural CAD Wireframe + Construction Circles + 180° Collinear Cut Lines
      const R = 24 * ooScale;
      const ax = cx + (37 - 53) * ooScale;
      const ay = cy + (48 - 53) * ooScale;
      const bx = cx + (69 - 53) * ooScale;
      const by = cy + (58 - 53) * ooScale;

      // Full crosshair axes
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = pal.trace;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 12);
      ctx.lineTo(cx, height - 12);
      ctx.moveTo(12, cy);
      ctx.lineTo(width - 12, cy);
      ctx.stroke();

      // Construction outer bounding circle
      ctx.beginPath();
      ctx.arc(cx, cy, minDim * 0.4, 0, Math.PI * 2);
      ctx.stroke();

      // Collinear -72° radial cut projection lines on both rings
      ctx.strokeStyle = pal.cad;
      ctx.lineWidth = 1.1;
      for (const [rx, ry] of [[ax, ay], [bx, by]]) {
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + Math.cos(degToRad(-72)) * (R * 1.95), ry + Math.sin(degToRad(-72)) * (R * 1.95));
        ctx.stroke();
      }
      ctx.restore();

      // Target reticle at the 91.4° over/under weave crossing
      const crossX = ax + R * Math.cos(degToRad(-28.35));
      const crossY = ay + R * Math.sin(degToRad(-28.35));
      ctx.beginPath();
      ctx.arc(crossX, crossY, 11 + Math.sin(t * 2.5) * 2, 0, Math.PI * 2);
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Wireframe OO mark
      drawHoopsnakeOO(ctx, cx, cy, ooScale, pal.primary, pal.accent, pal.bg, true);

      // CAD dimension labels
      ctx.fillStyle = pal.cad;
      ctx.font = '10px "IBM Plex Mono", monospace';
      ctx.fillText('180° COLLINEAR CUT', 16, 26);
      ctx.fillStyle = pal.accent;
      ctx.fillText('91.4° INTERLOCK', width - 118, height - 16);
    } else {
      // fig. d · Duotone Halftone / Dot-Matrix Art Shader
      const step = 9;
      const ax = cx + (37 - 53) * ooScale;
      const ay = cy + (48 - 53) * ooScale;
      const bx = cx + (69 - 53) * ooScale;
      const by = cy + (58 - 53) * ooScale;
      const R = 24 * ooScale;
      const halfStroke = 4.2 * ooScale;

      for (let y = step; y < height - step; y += step) {
        const waveShift = Math.sin(y * 0.05 + t * 2.2) * 1.5;
        for (let x = step; x < width - step; x += step) {
          const dA = Math.abs(Math.hypot(x - ax, y - ay) - R);
          const dB = Math.abs(Math.hypot(x - bx, y - by) - R);
          const nearA = dA < halfStroke;
          const nearB = dB < halfStroke;
          const pDist = pointerX > 0 ? Math.hypot(x - pointerX, y - pointerY) : 999;
          const pBoost = pDist < 70 ? (1 - pDist / 70) * 1.8 : 0;

          if (nearA || nearB) {
            const closeness = nearA ? 1 - dA / halfStroke : 1 - dB / halfStroke;
            const dotR = Math.max(1.2, closeness * 3.4 + pBoost * 0.7);
            ctx.beginPath();
            ctx.arc(x + waveShift * 0.35, y, dotR, 0, Math.PI * 2);
            ctx.fillStyle = nearB && (!nearA || y > cy) ? pal.accent : pal.primary;
            ctx.fill();
          } else if (pBoost > 0.25) {
            ctx.beginPath();
            ctx.arc(x, y, 1.1 + pBoost * 0.5, 0, Math.PI * 2);
            ctx.fillStyle = pal.accent;
            ctx.globalAlpha = 0.45;
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }
      }
    }
  };

  // Pointer interactions: hover reactivity, click continuity pulse, drag rotary dial
  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;

    if (dragging) {
      const ang = Math.atan2(pointerY - height / 2, pointerX - width / 2);
      let delta = ang - dragStartAngle;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      dialAngle += delta;
      bpm = Math.max(40, Math.min(220, bpm + delta * 38));
      dragStartAngle = ang;
      if (telemetryEl) telemetryEl.textContent = MODES[modeIndex].telemetry(bpm, pulseCount);
    }
  });

  stage.addEventListener('pointerleave', () => {
    pointerX = -999;
    pointerY = -999;
  });

  stage.addEventListener('pointerdown', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ripple = { x, y, age: 0 };
    pulseCount += 1;
    dragging = true;
    dragStartAngle = Math.atan2(y - height / 2, x - width / 2);
    stage.classList.add('is-grabbing');
    stage.setPointerCapture(e.pointerId);
    if (telemetryEl) telemetryEl.textContent = MODES[modeIndex].telemetry(bpm, pulseCount);
  });

  const endDrag = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-grabbing');
    if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  window.addEventListener('hsd-theme-change', () => {
    if (reducedMotion) renderFrame(0);
  });

  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();
  setMode(0, false);

  if (reducedMotion) {
    renderFrame(0);
    return;
  }

  let lastTs = performance.now();
  let autoCycleElapsed = 0;

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    if (ripple.age < 1.5) ripple.age += dt;
    if (!dragging) dialAngle += dt * (bpm / 60) * 0.35;

    if (!userLockedMode) {
      autoCycleElapsed += dt;
      if (autoCycleElapsed >= 7.5) {
        autoCycleElapsed = 0;
        setMode(modeIndex + 1, false);
      }
    }

    renderFrame(now);
    window.requestAnimationFrame(tick);
  };
  window.requestAnimationFrame(tick);
}

// Live Mountain Home (America/Chicago) clock in the hero eyebrow
function initStudioClock(): void {
  const clockEl = document.querySelector<HTMLElement>('[data-cst-clock]');
  if (!clockEl) return;
  const update = () => {
    try {
      clockEl.textContent = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago',
        hour: 'numeric',
        minute: '2-digit',
        timeZoneName: 'short',
      }).format(new Date());
    } catch {
      clockEl.textContent = 'CST';
    }
  };
  update();
  window.setInterval(update, 30000);
}

document.querySelectorAll<HTMLElement>('[data-circuit-loom]').forEach(initCircuitLoom);
initStudioClock();
