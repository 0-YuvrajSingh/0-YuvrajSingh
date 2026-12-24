// Original Spider-Verse Suit-Inspired Theme (v2 — Refined & Spacious)
// Accurate engineering terminology + distinct suit palettes (Classic, Iron Spider, Future Foundation, Amazing, 2099).
// Zero copyrighted logos/faces — pure original geometric webs, silk physics & smooth SMIL motion.

const SV_THEMES = {
  dark: {
    canvas: '#06070C',
    card: '#0C1018',
    cardAlt: '#121826',
    inset: '#080A12',
    node: '#111623',
    border: '#1E2538',
    borderHighlight: '#FFFFFF',
    borderHighlightOp: '0.19',
    borderFadeOp: '0.03',
    text: '#F8FAFC',
    sub: '#CBD5E1',
    muted: '#94A3B8',
    subtle: '#64748B',
    red: '#EF4444',
    redDeep: '#B91C1C',
    redBright: '#FB7185',
    blue: '#2563EB',
    blueBright: '#60A5FA',
    gold: '#F59E0B',
    goldBright: '#FCD34D',
    pearl: '#E2E8F0',
    pearlPure: '#F8FAFC',
    stealth: '#1E293B',
    cyan: '#06B6D4',
    cyanBright: '#22D3EE',
    silk: '#E2E8F0',
    pillRed: '#FCA5A5',
    pillGold: '#FDE68A',
    pillBlue: '#93C5FD',
    pillCyan: '#67E8F9',
    pillPearl: '#F1F5F9',
    badgeBgOp: '0.17',
    badgeStrokeOp: '0.50',
    heat: ['#121622', '#3B1520', '#991B1B', '#EF4444', '#FCD34D'],
    heatStroke: '#1D2436',
    langFallback: '#64748B',
    spiderBody: '#B91C1C',
    spiderAccent: '#FCD34D',
    spiderEye: '#F8FAFC',
  },
  light: {
    canvas: '#F3F5FA',
    card: '#FFFFFF',
    cardAlt: '#F8FAFC',
    inset: '#EBEEF5',
    node: '#F8FAFC',
    border: '#D4DCE8',
    borderHighlight: '#FFFFFF',
    borderHighlightOp: '0.95',
    borderFadeOp: '0.25',
    text: '#0F172A',
    sub: '#1E293B',
    muted: '#475569',
    subtle: '#64748B',
    red: '#DC2626',
    redDeep: '#991B1B',
    redBright: '#EF4444',
    blue: '#1D4ED8',
    blueBright: '#2563EB',
    gold: '#B45309',
    goldBright: '#D97706',
    pearl: '#0F172A',
    pearlPure: '#1E293B',
    stealth: '#CBD5E1',
    cyan: '#0369A1',
    cyanBright: '#0284C7',
    silk: '#64748B',
    pillRed: '#991B1B',
    pillGold: '#92400E',
    pillBlue: '#1E40AF',
    pillCyan: '#075985',
    pillPearl: '#0F172A',
    badgeBgOp: '0.11',
    badgeStrokeOp: '0.40',
    heat: ['#E6ECF4', '#FECACA', '#F87171', '#DC2626', '#D97706'],
    heatStroke: '#D4DCE8',
    langFallback: '#64748B',
    spiderBody: '#991B1B',
    spiderAccent: '#D97706',
    spiderEye: '#FFFFFF',
  },
};

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif";
const FONT_MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const ICONS = {
  pin: '<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" /><circle cx="12" cy="11" r="2.2" />',
  grad: '<path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c3 2 9 2 12 0v-5" />',
  award: '<circle cx="12" cy="9" r="5" /><path d="m9.5 13.5-1.5 7 4-2 4 2-1.5-7" />',
  star: '<path d="m12 3 2.7 5.5 6 .9-4.3 4.2 1 6L12 16.8 6.6 19.6l1-6L3.3 9.4l6-.9L12 3Z" />',
  fork: '<circle cx="6" cy="6" r="2.3" /><circle cx="18" cy="6" r="2.3" /><circle cx="12" cy="18" r="2.3" /><path d="M6 8.3v1.2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V8.3M12 12.5v3.2" />',
  shield: '<path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" />',
  db: '<ellipse cx="12" cy="6" rx="7" ry="2.7" /><path d="M5 6v6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V6M5 12v6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7v-6" />',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />',
  layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" /><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />',
  hex: '<polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />',
  server: '<rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /><path d="M7 7h.01M7 17h.01" />',
  check: '<circle cx="12" cy="12" r="9" /><path d="m8.5 12.2 2.3 2.3 4.7-4.8" />',
  globe: '<circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />',
  web: '<circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.8" /><circle cx="12" cy="12" r="1.4" /><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />',
  sense: '<path d="M4.5 12a7.5 7.5 0 0 1 15 0" /><path d="M7.5 12a4.5 4.5 0 0 1 9 0" /><circle cx="12" cy="12" r="1.4" />',
  code: '<path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />',
};

function icon(name, x, y, size, color, strokeWidth = 1.8) {
  const s = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${s.toFixed(4)})" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`;
}

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMonthYear(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return `${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function heatLevel(count) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx, cy, r, start, end) {
  const span = Math.min(end - start, 359.95);
  const s = polar(cx, cy, r, start);
  const e = polar(cx, cy, r, start + span);
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${span > 180 ? 1 : 0} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

// Corner radial spider-web canopy — bolder, stickier white silk so webs pop cleanly!
function radialWeb(cx, cy, maxR, stroke, opacity, quad = 'tr') {
  const baseAngles = {
    tr: [185, 204, 223, 242, 261],
    tl: [95, 114, 133, 152, 171],
    bl: [5, 24, 43, 62, 81],
    br: [275, 294, 313, 332, 351],
  }[quad];
  const boostOp = Math.min(0.68, Number(opacity) * 1.65).toFixed(2);
  let out = '';
  for (const a of baseAngles) {
    const p = polar(cx, cy, maxR, a);
    out += `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${stroke}" stroke-width="1.3" stroke-opacity="${boostOp}" stroke-linecap="round" />`;
  }
  for (const frac of [0.24, 0.46, 0.68, 0.92]) {
    const r = maxR * frac;
    let d = '';
    baseAngles.forEach((a, i) => {
      const p = polar(cx, cy, r, a);
      const mid = polar(cx, cy, r * 0.85, a - 9.5);
      d += i === 0
        ? `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
        : ` Q ${mid.x.toFixed(1)} ${mid.y.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    });
    out += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="1.15" stroke-opacity="${(Number(boostOp) * 0.82).toFixed(2)}" stroke-linecap="round" />`;
  }
  return out;
}

function spiderSprite(t, scale = 1) {
  return `<g transform="scale(${scale})">
    <g fill="none" stroke="${t.spiderAccent}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="spider-legs">
      <path d="M -2 -3 L -9 -9 L -15 -5" />
      <path d="M -3 -1 L -12 -4 L -16 1" />
      <path d="M -3 1 L -11 5 L -14 10" />
      <path d="M -2 3 L -7 9 L -9 14" />
      <path d="M 2 -3 L 9 -9 L 15 -5" />
      <path d="M 3 -1 L 12 -4 L 16 1" />
      <path d="M 3 1 L 11 5 L 14 10" />
      <path d="M 2 3 L 7 9 L 9 14" />
    </g>
    <ellipse cx="0" cy="-3.5" rx="4.8" ry="5.9" fill="${t.spiderBody}" stroke="${t.spiderAccent}" stroke-width="0.9" />
    <circle cx="0" cy="4.2" r="3.6" fill="${t.card}" stroke="${t.spiderAccent}" stroke-width="0.9" />
    <path d="M -2.5 3.3 L -0.7 4.9 L -2.5 5.4 Z" fill="${t.spiderEye}" />
    <path d="M 2.5 3.3 L 0.7 4.9 L 2.5 5.4 Z" fill="${t.spiderEye}" />
    <circle cx="0" cy="-3.5" r="1.5" fill="${t.spiderAccent}" />
  </g>`;
}

function hexPolygon(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const p = polar(cx, cy, r, i * 60 + 30);
    pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function smoothAreaPaths(values, x0, y0, w, h) {
  const maxVal = Math.max(1, ...values);
  const stepX = values.length > 1 ? w / (values.length - 1) : w;
  const pts = values.map((v, i) => ({
    x: x0 + i * stepX,
    y: y0 + h - (v / maxVal) * (h - 10),
    v,
  }));
  if (!pts.length) return { line: '', area: '', pts };
  let line = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    line += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  const area = `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${(y0 + h).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(y0 + h).toFixed(1)} Z`;
  return { line, area, pts };
}

function wrapText(text, maxChars, maxLines) {
  const cleaned = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return ['Public repository on GitHub.'];
  const words = cleaned.split(' ');
  const lines = [];
  let cur = '';
  let truncated = false;
  for (const word of words) {
    const next = cur ? `${cur} ${word}` : word;
    if (next.length <= maxChars) cur = next;
    else if (lines.length < maxLines - 1) {
      if (cur) lines.push(cur);
      cur = word;
    } else {
      truncated = true;
      break;
    }
  }
  if (cur) lines.push(cur);
  if (truncated && lines.length) {
    let last = lines[lines.length - 1];
    if (last.length > maxChars - 1) last = last.slice(0, maxChars - 1);
    lines[lines.length - 1] = last.replace(/[.,;:\s-]+$/, '') + '…';
  }
  return lines;
}

function svDefs(tn, t) {
  return `
    <linearGradient id="glass-${tn}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.borderHighlight}" stop-opacity="${t.borderHighlightOp}" />
      <stop offset="45%" stop-color="${t.border}" stop-opacity="0.72" />
      <stop offset="100%" stop-color="${t.borderHighlight}" stop-opacity="${t.borderFadeOp}" />
    </linearGradient>
    <linearGradient id="sheen-${tn}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.cardAlt}" />
      <stop offset="100%" stop-color="${t.card}" />
    </linearGradient>
    <linearGradient id="classicGrad-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.red}" />
      <stop offset="55%" stop-color="${t.blueBright}" />
      <stop offset="100%" stop-color="${t.cyanBright}" />
    </linearGradient>
    <linearGradient id="ironGrad-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.red}" />
      <stop offset="60%" stop-color="${t.gold}" />
      <stop offset="100%" stop-color="${t.goldBright}" />
    </linearGradient>
    <linearGradient id="ffGrad-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.pearl}" />
      <stop offset="60%" stop-color="${t.cyanBright}" />
      <stop offset="100%" stop-color="${t.blueBright}" />
    </linearGradient>
    <linearGradient id="s2099Grad-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.cyanBright}" />
      <stop offset="50%" stop-color="${t.blueBright}" />
      <stop offset="100%" stop-color="${t.redBright}" />
    </linearGradient>
    <linearGradient id="silkRail-${tn}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.redBright}" />
      <stop offset="35%" stop-color="${t.goldBright}" />
      <stop offset="70%" stop-color="${t.cyanBright}" />
      <stop offset="100%" stop-color="${t.blueBright}" />
    </linearGradient>
    <radialGradient id="meshRed-${tn}" cx="12%" cy="18%" r="65%">
      <stop offset="0%" stop-color="${t.red}" stop-opacity="${tn === 'dark' ? '0.28' : '0.14'}" />
      <stop offset="100%" stop-color="${t.red}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="meshBlue-${tn}" cx="85%" cy="15%" r="62%">
      <stop offset="0%" stop-color="${t.blue}" stop-opacity="${tn === 'dark' ? '0.26' : '0.13'}" />
      <stop offset="100%" stop-color="${t.blue}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="meshGold-${tn}" cx="80%" cy="80%" r="60%">
      <stop offset="0%" stop-color="${t.gold}" stop-opacity="${tn === 'dark' ? '0.22' : '0.11'}" />
      <stop offset="100%" stop-color="${t.gold}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="meshCyan-${tn}" cx="50%" cy="12%" r="62%">
      <stop offset="0%" stop-color="${t.cyan}" stop-opacity="${tn === 'dark' ? '0.22' : '0.12'}" />
      <stop offset="100%" stop-color="${t.cyan}" stop-opacity="0" />
    </radialGradient>
    <pattern id="ffHex-${tn}" width="28" height="24.2" patternUnits="userSpaceOnUse">
      <path d="M14 0 L28 7 L28 17 L14 24 L0 17 L0 7 Z" fill="none" stroke="${t.pearl}" stroke-width="0.6" stroke-opacity="${tn === 'dark' ? '0.10' : '0.12'}" />
    </pattern>`;
}

function svCss() {
  return `
    @keyframes sensePing { 0% { opacity: 0.9; transform: scale(0.75); } 100% { opacity: 0; transform: scale(1.95); } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.42; } }
    @keyframes lineDraw { from { stroke-dashoffset: 620; } to { stroke-dashoffset: 0; } }
    .sense-ring { transform-box: fill-box; transform-origin: center; animation: sensePing 1.8s cubic-bezier(0.2, 0.8, 0.4, 1) infinite; }
    .pulse { animation: pulse 1.8s ease-in-out infinite; }
    .spark-anim { stroke-dasharray: 620; animation: lineDraw 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    @media (prefers-reduced-motion: reduce) {
      .sense-ring, .pulse, .spark-anim { animation: none !important; }
      .spark-anim { stroke-dashoffset: 0 !important; }
      .sense-ring { opacity: 0.35 !important; }
      .smil-rot { display: none; }
    }`;
}

// Custom non-generic Spider-Tech chamfered/hexagonal tag holder (replaces generic rounded pills!)
// Sharp angled facets + silk anchor vertex ticks — inspired by Iron Spider / 2099 HUD plates.
function spiderTag(x, y, w, h, label, accent, textColor, t, opts = {}) {
  const cut = Math.min(h * 0.44, 9);
  const pts = [
    `${(x + cut).toFixed(1)},${y.toFixed(1)}`,
    `${(x + w - cut).toFixed(1)},${y.toFixed(1)}`,
    `${(x + w).toFixed(1)},${(y + h / 2).toFixed(1)}`,
    `${(x + w - cut).toFixed(1)},${(y + h).toFixed(1)}`,
    `${(x + cut).toFixed(1)},${(y + h).toFixed(1)}`,
    `${x.toFixed(1)},${(y + h / 2).toFixed(1)}`,
  ].join(' ');
  const fillColor = opts.fill || accent;
  const fillOp = opts.fillOp ?? t.badgeBgOp;
  const strokeOp = opts.strokeOp ?? t.badgeStrokeOp;
  const fontSize = opts.fontSize ?? 9.2;
  const fontWeight = opts.fontWeight ?? 700;
  const textX = opts.textX ?? x + w / 2;
  const textAnchor = opts.textAnchor ?? 'middle';
  const pulseDot = opts.dot
    ? `<circle cx="${(x + cut + 5).toFixed(1)}" cy="${(y + h / 2).toFixed(1)}" r="3.1" fill="${accent}" ${opts.sense ? 'class="sense-ring"' : ''} />
       <circle cx="${(x + cut + 5).toFixed(1)}" cy="${(y + h / 2).toFixed(1)}" r="2.6" fill="${opts.dotColor || accent}" ${opts.sense ? 'class="pulse"' : ''} />`
    : '';
  const leadIcon = opts.icon ? icon(opts.icon, x + cut + 2, y + (h - 11.5) / 2, 11.5, opts.iconColor || accent, 2) : '';
  const ticks = `
    <line x1="${(x - 3).toFixed(1)}" y1="${(y + h / 2).toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y + h / 2).toFixed(1)}" stroke="${accent}" stroke-width="1.1" stroke-opacity="0.7" />
    <line x1="${(x + w).toFixed(1)}" y1="${(y + h / 2).toFixed(1)}" x2="${(x + w + 3).toFixed(1)}" y2="${(y + h / 2).toFixed(1)}" stroke="${accent}" stroke-width="1.1" stroke-opacity="0.7" />
    <circle cx="${x.toFixed(1)}" cy="${(y + h / 2).toFixed(1)}" r="1.4" fill="${accent}" opacity="0.9" />
    <circle cx="${(x + w).toFixed(1)}" cy="${(y + h / 2).toFixed(1)}" r="1.4" fill="${accent}" opacity="0.9" />`;
  return `<g>
    ${ticks}
    <polygon points="${pts}" fill="${fillColor}" fill-opacity="${fillOp}" stroke="${accent}" stroke-opacity="${strokeOp}" stroke-width="1" />
    ${pulseDot}${leadIcon}
    <text x="${textX.toFixed(1)}" y="${(y + h / 2 + fontSize * 0.35).toFixed(1)}" text-anchor="${textAnchor}" font-family="${FONT_MONO}" font-size="${fontSize}" font-weight="${fontWeight}" letter-spacing="0.06em" fill="${textColor}">${esc(label)}</text>
  </g>`;
}

function cardFrame(x, y, w, h, rx, tn, t, inner = '') {
  return `
  <clipPath id="sc-${x}-${y}-${w}-${h}-${tn}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" /></clipPath>
  <g clip-path="url(#sc-${x}-${y}-${w}-${h}-${tn})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sheen-${tn})" />
    ${inner}
  </g>
  <rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="${rx}" fill="none" stroke="url(#glass-${tn})" stroke-width="1" />`;
}

// ---------------------------------------------------------------------------
// 1. HERO BENTO — Counter-rotating 3-ring reactor + accurate naming! (920 x 462)
// ---------------------------------------------------------------------------
function renderHero(tn, t, model) {
  const W = 920;
  const H = 462;
  const hero = { x: 16, y: 16, w: 560, h: 196 };
  const iron = { x: 592, y: 16, w: 312, h: 196 };
  const ff = { x: 16, y: 228, w: 268, h: 218 };
  const amazing = { x: 300, y: 228, w: 320, h: 218 };
  const s2099 = { x: 636, y: 228, w: 268, h: 218 };

  // Iron Spider Reactor: ALL 3 RINGS centered strictly at (0,0) inside translate(rcx, rcy)
  //   Outer ring:  CLOCKWISE        (18s)
  //   Middle ring: COUNTER-CLOCKWISE (12s)
  //   Inner ring:  CLOCKWISE        (8s)
  const rcx = iron.x + 88;
  const rcy = iron.y + 111;
  let outerSegs = '';
  for (let i = 0; i < 8; i++) {
    const s = i * 45 + 6;
    const lit = i < Math.max(4, Math.round(Math.min(1, model.totalContributions / 450) * 8));
    outerSegs += `<path d="${arcPath(0, 0, 56, s, s + 33)}" fill="none" stroke="${lit ? (i % 2 === 0 ? t.goldBright : t.redBright) : t.inset}" stroke-width="7.5" stroke-linecap="round" />`;
  }
  const midArcEnd = 360 * Math.min(1, Math.max(0.32, model.streaks.longest / 30));
  const innerSegs = [0, 120, 240]
    .map((a) => `<path d="${arcPath(0, 0, 35, a + 10, a + 95)}" fill="none" stroke="${t.goldBright}" stroke-width="2.4" stroke-linecap="round" opacity="0.88" />`)
    .join('');
  const waldos = `
    <path d="M ${iron.x + 14} ${iron.y + 62} Q ${iron.x + 34} ${iron.y + 42} ${rcx - 45} ${rcy - 45}" fill="none" stroke="${t.goldBright}" stroke-width="2" stroke-opacity="0.45" stroke-linecap="round" />
    <path d="M ${iron.x + 14} ${iron.y + 160} Q ${iron.x + 34} ${iron.y + 178} ${rcx - 45} ${rcy + 45}" fill="none" stroke="${t.goldBright}" stroke-width="2" stroke-opacity="0.45" stroke-linecap="round" />`;

  // Stack Donut (Future Foundation visual style, clear accurate label "Stack")
  const dcx = ff.x + 76;
  const dcy = ff.y + 125;
  const langs = model.topLanguages.slice(0, 4);
  const totPct = langs.reduce((a, l) => a + l.pct, 0) || 100;
  let curA = 0;
  const donutArcs = langs
    .map((l, idx) => {
      const c = idx === 0 ? t.pearlPure : l.color || t.cyanBright;
      const sw = Math.max(6, (l.pct / totPct) * 360 - 5);
      const d = arcPath(dcx, dcy, 47, curA + 2.5, curA + 2.5 + sw);
      curA += (l.pct / totPct) * 360;
      return `<path d="${d}" fill="none" stroke="${esc(c)}" stroke-width="10.5" stroke-linecap="round" />`;
    })
    .join('');
  const topLang = langs[0] || { name: 'Java', pct: 0 };
  const langRows = langs
    .map((l, i) => {
      const ly = ff.y + 84 + i * 31;
      const c = i === 0 ? t.pearlPure : l.color;
      const bw = 96;
      const fw = Math.max(5, (l.pct / 100) * bw);
      return `<circle cx="${ff.x + 148}" cy="${ly - 4}" r="3.5" fill="${esc(c)}" />
      <text x="${ff.x + 157}" y="${ly}" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="${t.text}">${esc(l.name)}</text>
      <text x="${ff.x + ff.w - 18}" y="${ly}" text-anchor="end" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${l.pct.toFixed(0)}%</text>
      <rect x="${ff.x + 148}" y="${ly + 6}" width="${bw + 6}" height="4" rx="2" fill="${t.inset}" />
      <rect x="${ff.x + 148}" y="${ly + 6}" width="${Math.min(bw + 6, fw).toFixed(1)}" height="4" rx="2" fill="${esc(c)}" />`;
    })
    .join('');

  // Commit Velocity sparkline
  const weekly = model.weeks.slice(-26).map((w) => (w.contributionDays || []).reduce((s, d) => s + d.contributionCount, 0));
  const peak = Math.max(0, ...weekly);
  const peakIdx = weekly.indexOf(peak);
  const { line, area, pts } = smoothAreaPaths(weekly, amazing.x + 18, amazing.y + 74, amazing.w - 36, 82);
  const peakPt = pts[peakIdx] || { x: amazing.x + 160, y: amazing.y + 100 };

  // Problem Solving
  const cp = model.competitive;
  const barW = s2099.w - 40;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="svh-t svh-d">
  <title id="svh-t">${esc(model.config.displayName)} — Developer Dashboard</title>
  <desc id="svh-d">With great power comes great responsibility. ${model.totalContributions} contributions, ${cp.totalSolved}+ problems solved, GATE 2026 Qualified.</desc>
  <style>${svCss()}</style>
  <defs>
    ${svDefs(tn, t)}
    <linearGradient id="svName-${tn}" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="${t.text}" />
      <stop offset="55%" stop-color="${t.text}" />
      <stop offset="100%" stop-color="${t.redBright}" />
    </linearGradient>
    <linearGradient id="swingFill-${tn}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.red}" stop-opacity="0.34" />
      <stop offset="60%" stop-color="${t.blueBright}" stop-opacity="0.12" />
      <stop offset="100%" stop-color="${t.cyan}" stop-opacity="0.01" />
    </linearGradient>
  </defs>

  <clipPath id="outerSV-${tn}"><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" /></clipPath>
  <g clip-path="url(#outerSV-${tn})">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${t.canvas}" />
    <ellipse cx="140" cy="80" rx="340" ry="200" fill="${t.red}" opacity="${tn === 'dark' ? '0.11' : '0.06'}" />
    <ellipse cx="780" cy="90" rx="300" ry="200" fill="${t.gold}" opacity="${tn === 'dark' ? '0.09' : '0.05'}" />
    <ellipse cx="460" cy="410" rx="360" ry="180" fill="${t.blue}" opacity="${tn === 'dark' ? '0.10' : '0.05'}" />
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="none" stroke="${t.border}" />

  <!-- CARD A: IDENTITY HERO -->
  ${cardFrame(
    hero.x, hero.y, hero.w, hero.h, 16, tn, t,
    `<rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#meshRed-${tn})" />
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#meshBlue-${tn})" />
     ${radialWeb(hero.x + hero.w, hero.y, 178, t.silk, tn === 'dark' ? '0.16' : '0.20', 'tr')}
     ${radialWeb(hero.x, hero.y + hero.h, 108, t.blueBright, tn === 'dark' ? '0.12' : '0.14', 'bl')}
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="3.5" fill="url(#classicGrad-${tn})" />`
  )}
  <text x="${hero.x + 28}" y="${hero.y + 34}" font-family="${FONT_MONO}" font-size="9.8" font-weight="700" letter-spacing="0.11em" fill="${t.redBright}">PROFILE  <tspan fill="${t.blueBright}">·</tspan>  @0-YUVRAJSINGH</text>
  ${spiderTag(hero.x + hero.w - 170, hero.y + 18, 146, 23, model.config.statusLabel, t.redBright, t.pillRed, t, { dot: true, sense: true, dotColor: t.goldBright, textX: hero.x + hero.w - 142, textAnchor: 'start', fontSize: 9.0 })}

  <text x="${hero.x + 26}" y="${hero.y + 88}" font-family="${FONT_SANS}" font-size="47" font-weight="800" letter-spacing="-0.03em" fill="url(#svName-${tn})">${esc(model.config.displayName)}</text>
  <text x="${hero.x + 28}" y="${hero.y + 114}" font-family="${FONT_SANS}" font-size="15.2" font-weight="600" fill="${t.sub}">${esc(model.config.role)}  <tspan fill="${t.redBright}">·</tspan>  ${esc(model.config.stackLine)}</text>
  <line x1="${hero.x + 28}" y1="${hero.y + 127}" x2="${hero.x + 31}" y2="${hero.y + 143}" stroke="${t.redBright}" stroke-width="2.5" stroke-linecap="round" />
  <text x="${hero.x + 39}" y="${hero.y + 139.5}" font-family="${FONT_SANS}" font-size="12" font-style="italic" fill="${t.sub}">“With great power comes great responsibility.”</text>

  ${spiderTag(hero.x + 28, hero.y + 157, 118, 22, model.config.location, t.redBright, t.sub, t, { fill: t.inset, fillOp: '1', strokeOp: '0.45', icon: 'pin', textX: hero.x + 54, textAnchor: 'start', fontSize: 8.8, fontWeight: 600 })}
  ${spiderTag(hero.x + 156, hero.y + 157, 102, 22, 'AKGEC · CS', t.goldBright, t.sub, t, { fill: t.inset, fillOp: '1', strokeOp: '0.45', icon: 'grad', textX: hero.x + 182, textAnchor: 'start', fontSize: 8.8, fontWeight: 600 })}
  ${spiderTag(hero.x + 268, hero.y + 157, 152, 22, 'GATE 2026 Qualified', t.blueBright, t.pillBlue, t, { fill: t.blue, icon: 'award', textX: hero.x + 294, textAnchor: 'start', fontSize: 8.8, fontWeight: 700 })}
  <text x="${hero.x + hero.w - 20}" y="${hero.y + 171.5}" text-anchor="end" font-family="${FONT_MONO}" font-size="7.5" letter-spacing="0.04em" fill="${t.subtle}">SPIDER-VERSE</text>

  <!-- CARD B: ACTIVITY CORE (3 counter-rotating concentric rings!) -->
  ${cardFrame(
    iron.x, iron.y, iron.w, iron.h, 16, tn, t,
    `<rect x="${iron.x}" y="${iron.y}" width="${iron.w}" height="${iron.h}" fill="url(#meshGold-${tn})" />
     <rect x="${iron.x}" y="${iron.y}" width="${iron.w}" height="${iron.h}" fill="url(#meshRed-${tn})" opacity="0.55" />
     ${waldos}
     <rect x="${iron.x}" y="${iron.y}" width="${iron.w}" height="3.5" fill="url(#ironGrad-${tn})" />`
  )}
  <text x="${iron.x + 20}" y="${iron.y + 30}" font-family="${FONT_MONO}" font-size="9.8" font-weight="700" letter-spacing="0.1em" fill="${t.goldBright}">ACTIVITY CORE</text>
  <text x="${iron.x + iron.w - 20}" y="${iron.y + 30}" text-anchor="end" font-family="${FONT_MONO}" font-size="8.8" fill="${t.redBright}">LAST 12 MO</text>

  <!-- Concentric 3-ring counter-rotating reactor (exact origin (0,0) = zero wobble!) -->
  <g transform="translate(${rcx}, ${rcy})">
    <!-- Subtle outer dashed HUD reticle (clockwise 22s) -->
    <g>
      <circle cx="0" cy="0" r="66" fill="none" stroke="${t.goldBright}" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="4 6" />
      <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="22s" repeatCount="indefinite" class="smil-rot" />
    </g>
    <!-- OUTER segmented ring: CLOCKWISE (16s) -->
    <g>
      <circle cx="0" cy="0" r="56" fill="none" stroke="${t.inset}" stroke-width="7.5" />
      ${outerSegs}
      <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="16s" repeatCount="indefinite" class="smil-rot" />
    </g>
    <!-- MIDDLE cyan streak ring: COUNTER-CLOCKWISE (11s) -->
    <g>
      <circle cx="0" cy="0" r="44.5" fill="none" stroke="${t.inset}" stroke-width="5.5" />
      <path d="${arcPath(0, 0, 44.5, 0, midArcEnd)}" fill="none" stroke="${t.cyanBright}" stroke-width="5.5" stroke-linecap="round" />
      <animateTransform attributeName="transform" type="rotate" from="360 0 0" to="0 0 0" dur="11s" repeatCount="indefinite" class="smil-rot" />
    </g>
    <!-- INNER core ring: CLOCKWISE (7.5s) -->
    <g>
      <circle cx="0" cy="0" r="35" fill="${t.red}" fill-opacity="0.11" stroke="${t.goldBright}" stroke-opacity="0.22" stroke-width="1" />
      ${innerSegs}
      <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="7.5s" repeatCount="indefinite" class="smil-rot" />
    </g>
    <!-- Upright center readout -->
    <text x="0" y="5" text-anchor="middle" font-family="${FONT_SANS}" font-size="21" font-weight="800" fill="${t.text}">${model.totalContributions}</text>
    <text x="0" y="18" text-anchor="middle" font-family="${FONT_MONO}" font-size="6.8" font-weight="700" letter-spacing="0.06em" fill="${t.goldBright}">CONTRIBUTIONS</text>
  </g>

  <text x="${iron.x + 174}" y="${iron.y + 72}" font-family="${FONT_MONO}" font-size="8.8" letter-spacing="0.07em" fill="${t.subtle}">LONGEST STREAK</text>
  <text x="${iron.x + 174}" y="${iron.y + 90}" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="${t.goldBright}">${model.streaks.longest} days</text>
  <text x="${iron.x + 174}" y="${iron.y + 115}" font-family="${FONT_MONO}" font-size="8.8" letter-spacing="0.07em" fill="${t.subtle}">ACTIVE DAYS</text>
  <text x="${iron.x + 174}" y="${iron.y + 133}" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="${t.text}">${model.streaks.activeDays}</text>
  <text x="${iron.x + 174}" y="${iron.y + 157}" font-family="${FONT_MONO}" font-size="8.5" letter-spacing="0.05em" fill="${t.subtle}">REPOS · STARS · FORKS</text>
  <text x="${iron.x + 174}" y="${iron.y + 174}" font-family="${FONT_MONO}" font-size="12" font-weight="700" fill="${t.cyanBright}">${model.publicRepoCount} · ${model.totalStars} · ${model.totalForks}</text>

  <!-- CARD C: STACK (Clean, accurate naming — Future Foundation white/obsidian hex aesthetic) -->
  ${cardFrame(
    ff.x, ff.y, ff.w, ff.h, 16, tn, t,
    `<rect x="${ff.x}" y="${ff.y}" width="${ff.w}" height="${ff.h}" fill="url(#ffHex-${tn})" opacity="0.9" />
     ${radialWeb(ff.x, ff.y + ff.h, 76, t.silk, tn === 'dark' ? '0.16' : '0.18', 'bl')}
     <rect x="${ff.x}" y="${ff.y}" width="${ff.w}" height="3" fill="url(#ffGrad-${tn})" />`
  )}
  ${icon('code', ff.x + 18, ff.y + 18, 15, t.pearlPure, 2)}
  <text x="${ff.x + 39}" y="${ff.y + 30}" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">Stack</text>
  <text x="${ff.x + ff.w - 18}" y="${ff.y + 30}" text-anchor="end" font-family="${FONT_MONO}" font-size="8.5" fill="${t.muted}">LANGUAGES</text>

  <polygon points="${hexPolygon(dcx, dcy, 62)}" fill="none" stroke="${t.pearl}" stroke-opacity="0.28" stroke-width="1" />
  <circle cx="${dcx}" cy="${dcy}" r="47" fill="none" stroke="${t.inset}" stroke-width="10.5" />
  ${donutArcs}
  <text x="${dcx}" y="${dcy + 2}" text-anchor="middle" font-family="${FONT_SANS}" font-size="19" font-weight="800" fill="${t.text}">${topLang.pct.toFixed(0)}%</text>
  <text x="${dcx}" y="${dcy + 16}" text-anchor="middle" font-family="${FONT_MONO}" font-size="8.4" font-weight="700" fill="${t.muted}">${esc(topLang.name.toUpperCase())}</text>
  ${langRows}

  <!-- CARD D: COMMIT VELOCITY -->
  ${cardFrame(
    amazing.x, amazing.y, amazing.w, amazing.h, 16, tn, t,
    `<rect x="${amazing.x}" y="${amazing.y}" width="${amazing.w}" height="${amazing.h}" fill="url(#meshBlue-${tn})" opacity="0.55" />
     ${radialWeb(amazing.x + amazing.w, amazing.y, 96, t.redBright, tn === 'dark' ? '0.18' : '0.14', 'tr')}
     <rect x="${amazing.x}" y="${amazing.y}" width="${amazing.w}" height="3" fill="url(#classicGrad-${tn})" />`
  )}
  ${icon('web', amazing.x + 18, amazing.y + 18, 15, t.redBright, 2)}
  <text x="${amazing.x + 39}" y="${amazing.y + 30}" font-family="${FONT_SANS}" font-size="12.8" font-weight="700" fill="${t.text}">Commit Velocity</text>
  ${spiderTag(amazing.x + amazing.w - 110, amazing.y + 16, 90, 21, `Peak ${peak}/wk`, t.redBright, t.pillRed, t, { fill: t.red, fontSize: 8.9 })}

  <line x1="${amazing.x + 18}" y1="${amazing.y + 74}" x2="${amazing.x + amazing.w - 18}" y2="${amazing.y + 74}" stroke="${t.border}" stroke-dasharray="3 4" />
  <line x1="${amazing.x + 18}" y1="${amazing.y + 115}" x2="${amazing.x + amazing.w - 18}" y2="${amazing.y + 115}" stroke="${t.border}" stroke-dasharray="3 4" />
  <line x1="${amazing.x + 18}" y1="${amazing.y + 156}" x2="${amazing.x + amazing.w - 18}" y2="${amazing.y + 156}" stroke="${t.border}" />
  <path d="${area}" fill="url(#swingFill-${tn})" />
  <path d="${line}" fill="none" stroke="url(#classicGrad-${tn})" stroke-width="2.6" stroke-linecap="round" class="spark-anim" />
  <circle cx="${peakPt.x.toFixed(1)}" cy="${peakPt.y.toFixed(1)}" r="8" fill="${t.redBright}" fill-opacity="0.30" class="sense-ring" />
  <circle cx="${peakPt.x.toFixed(1)}" cy="${peakPt.y.toFixed(1)}" r="3.6" fill="${t.goldBright}" stroke="${t.card}" stroke-width="1.5" />

  <text x="${amazing.x + 22}" y="${amazing.y + 178}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.06em" fill="${t.subtle}">COMMITS</text>
  <text x="${amazing.x + 22}" y="${amazing.y + 199}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.text}">${model.commits}</text>
  <line x1="${amazing.x + 108}" y1="${amazing.y + 168}" x2="${amazing.x + 108}" y2="${amazing.y + 203}" stroke="${t.border}" />
  <text x="${amazing.x + 122}" y="${amazing.y + 178}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.06em" fill="${t.subtle}">PULL REQS</text>
  <text x="${amazing.x + 122}" y="${amazing.y + 199}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.blueBright}">${model.prs}</text>
  <line x1="${amazing.x + 214}" y1="${amazing.y + 168}" x2="${amazing.x + 214}" y2="${amazing.y + 203}" stroke="${t.border}" />
  <text x="${amazing.x + 228}" y="${amazing.y + 178}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.06em" fill="${t.subtle}">PRIVATE</text>
  <text x="${amazing.x + 228}" y="${amazing.y + 199}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.redBright}">${model.restricted}</text>

  <!-- CARD E: PROBLEM SOLVING -->
  ${cardFrame(
    s2099.x, s2099.y, s2099.w, s2099.h, 16, tn, t,
    `<rect x="${s2099.x}" y="${s2099.y}" width="${s2099.w}" height="${s2099.h}" fill="url(#meshCyan-${tn})" />
     ${radialWeb(s2099.x + s2099.w, s2099.y, 92, t.silk, tn === 'dark' ? '0.18' : '0.18', 'tr')}
     <rect x="${s2099.x}" y="${s2099.y}" width="${s2099.w}" height="3" fill="url(#s2099Grad-${tn})" />`
  )}
  ${icon('award', s2099.x + 18, s2099.y + 18, 15, t.cyanBright, 2)}
  <text x="${s2099.x + 39}" y="${s2099.y + 30}" font-family="${FONT_SANS}" font-size="12.8" font-weight="700" fill="${t.text}">Problem Solving</text>
  <text x="${s2099.x + 20}" y="${s2099.y + 68}" font-family="${FONT_SANS}" font-size="36" font-weight="800" letter-spacing="-0.03em" fill="url(#s2099Grad-${tn})">${cp.totalSolved}+</text>
  <text x="${s2099.x + 114}" y="${s2099.y + 56}" font-family="${FONT_MONO}" font-size="9" font-weight="700" letter-spacing="0.08em" fill="${t.cyanBright}">SOLVED</text>
  <text x="${s2099.x + 114}" y="${s2099.y + 70}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">DSA &amp; Contests</text>

  <text x="${s2099.x + 20}" y="${s2099.y + 101}" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="${t.text}">LeetCode</text>
  <text x="${s2099.x + s2099.w - 20}" y="${s2099.y + 101}" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${t.goldBright}">${cp.leetcode.rating}</text>
  <rect x="${s2099.x + 20}" y="${s2099.y + 109}" width="${barW}" height="7" rx="3.5" fill="${t.inset}" />
  <rect x="${s2099.x + 20}" y="${s2099.y + 109}" width="${((barW * Math.min(100, (cp.leetcode.rating / 2200) * 100)) / 100).toFixed(1)}" height="7" rx="3.5" fill="url(#ironGrad-${tn})" />
  <text x="${s2099.x + 20}" y="${s2099.y + 130}" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">${cp.leetcode.solved}+ solved · ${cp.leetcode.contests} contests</text>

  <text x="${s2099.x + 20}" y="${s2099.y + 155}" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="${t.text}">CodeChef</text>
  <text x="${s2099.x + s2099.w - 20}" y="${s2099.y + 155}" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${t.cyanBright}">${cp.codechef.rating}</text>
  <rect x="${s2099.x + 20}" y="${s2099.y + 163}" width="${barW}" height="7" rx="3.5" fill="${t.inset}" />
  <rect x="${s2099.x + 20}" y="${s2099.y + 163}" width="${((barW * Math.min(100, (cp.codechef.rating / 2200) * 100)) / 100).toFixed(1)}" height="7" rx="3.5" fill="url(#s2099Grad-${tn})" />
  <text x="${s2099.x + 20}" y="${s2099.y + 184}" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">${cp.codechef.solved}+ solved · peak ${cp.codechef.maxRating}</text>
  <text x="${s2099.x + 20}" y="${s2099.y + 202}" font-family="${FONT_MONO}" font-size="8.9" fill="${t.redBright}">FOLLOWERS: ${model.followers}  ·  ${esc(model.updatedLabel.toUpperCase())}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 2. SPIDER-PREY CONTRIBUTION WEB — True Cause & Effect + Eating + Respawn!
//    Each 5.4s hunt (×3 = 16.2s):
//      0.0–0.45s: Shoot silk line from Web Nest to target square
//      0.45–1.25s: Spider scurries out along silk to target
//      1.25–1.60s: Target square HOLLOWS OUT (grabbed!) + Spider-Sense snap ring
//      1.60–2.70s: Cocooned prey gets dragged straight back to the nest
//      2.70–4.20s: EATING PHASE — spider pulses/chews + prey shrinks into nest
//                  + glowing energy ripple & energy crumbs burst outward!
//      4.20–5.40s: Target cell smoothly re-blooms back to full color on its own!
// ---------------------------------------------------------------------------
function renderSpiderPrey(tn, t, model) {
  const W = 920;
  const H = 212;
  const card = { x: 16, y: 12, w: 888, h: 188 };
  const nestX = card.x + 56;
  const nestY = card.y + 108;

  const weeks = model.weeks.slice(-53);
  const cols = weeks.length;
  const cell = 11.4;
  const step = 14.3;
  const gridX = card.x + 116;
  const gridY = card.y + 62;

  let lastM = -1;
  let months = '';
  const rects = [];
  const activeCells = [];

  for (let c = 0; c < cols; c++) {
    const first = weeks[c]?.contributionDays?.[0];
    if (first) {
      const m = new Date(first.date + 'T00:00:00Z').getUTCMonth();
      if (m !== lastM && c <= cols - 3) {
        lastM = m;
        months += `<text x="${(gridX + c * step).toFixed(1)}" y="${gridY - 9}" font-family="${FONT_MONO}" font-size="9" fill="${t.subtle}">${MONTH_NAMES[m]}</text>\n`;
      }
    }
    for (const d of weeks[c]?.contributionDays || []) {
      const x = gridX + c * step;
      const y = gridY + d.weekday * step;
      const lvl = heatLevel(d.contributionCount);
      rects.push(
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cell}" height="${cell}" rx="3" fill="${t.heat[lvl]}" stroke="${t.heatStroke}" stroke-width="0.6" />`
      );
      if (d.contributionCount > 0) {
        activeCells.push({ x, y, cx: x + cell / 2, cy: y + cell / 2, c, count: d.contributionCount, lvl });
      }
    }
  }

  // Pick 3 real well-spaced brightest contribution squares
  const byCount = [...activeCells].sort((a, b) => b.count - a.count);
  const prey = [];
  for (const cand of byCount) {
    if (prey.length >= 3) break;
    if (prey.every((p) => Math.abs(p.c - cand.c) >= 6)) prey.push(cand);
  }
  while (prey.length < 3 && activeCells.length > 0) {
    prey.push(activeCells[Math.min(activeCells.length - 1, prey.length)]);
  }
  if (!prey.length) {
    prey.push({ x: gridX + 200, y: gridY + 30, cx: gridX + 205.7, cy: gridY + 35.7, count: 5, lvl: 4 });
  }

  const slotDur = 5.4;
  const totalDur = prey.length * slotDur;
  const spX = [];
  const spY = [];
  const spRot = [];
  const spKt = [];
  const spScale = [];

  const huntLayers = prey
    .map((p, idx) => {
      const base = idx * slotDur;
      const kt = (offset) => Number(Math.min(0.9995, Math.max(0.0005, (base + offset) / totalDur)).toFixed(4));

      const kStart = kt(0.01);
      const kShoot = kt(0.45);
      const kArrive = kt(1.25);
      const kGrab = kt(1.60);
      const kNest = kt(2.70);
      const kEat1 = kt(3.05);
      const kEat2 = kt(3.40);
      const kEat3 = kt(3.75);
      const kDone = kt(4.15);
      const kRegrow = kt(5.25);

      const dx = p.cx - nestX;
      const dy = p.cy - nestY;
      const angOut = Number(((Math.atan2(dy, dx) * 180) / Math.PI + 90).toFixed(1));
      const angIn = Number((angOut + 180).toFixed(1));

      // Spider locomotion + visible eating chew/swell inside Web Nest!
      spKt.push(kStart, kShoot, kArrive, kGrab, kNest, kEat1, kEat2, kEat3, kDone, kRegrow);
      spX.push(nestX, nestX, p.cx, p.cx, nestX, nestX, nestX, nestX, nestX, nestX);
      spY.push(nestY, nestY, p.cy, p.cy, nestY, nestY, nestY, nestY, nestY, nestY);
      spRot.push(angOut, angOut, angOut, angIn, angOut, angOut, angOut, angOut, angOut, angOut);
      spScale.push(1.0, 1.0, 1.0, 1.06, 1.08, 1.24, 1.04, 1.22, 1.02, 1.0);

      // Cause & effect: hollow dark slot appears over the source square while prey is taken,
      // then gently fades away as the square "comes back out on its own"!
      const hollowMask = `<rect x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" width="${cell}" height="${cell}" rx="3" fill="${t.inset}" stroke="${t.goldBright}" stroke-width="0.9" stroke-dasharray="2 2" opacity="0">
        <animate attributeName="opacity" values="0;0;1;1;1;0;0" keyTimes="0;${kArrive};${kGrab};${kDone};${kt(4.65)};${kRegrow};1" dur="${totalDur}s" repeatCount="indefinite" />
      </rect>`;

      // Re-bloom glow ring when the square returns on its own!
      const respawnRing = `<circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="5" fill="none" stroke="${t.cyanBright}" stroke-width="1.4" opacity="0">
        <animate attributeName="r" values="5;5;15;15;5" keyTimes="0;${kt(4.60)};${kRegrow};${kt(5.32)};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.9;0;0" keyTimes="0;${kt(4.60)};${kRegrow};${kt(5.32)};1" dur="${totalDur}s" repeatCount="indefinite" />
      </circle>`;

      // Energy crumbs bursting outward from nest as spider eats the prey!
      const crumbAngles = [0, 72, 144, 216, 288];
      const crumbs = crumbAngles
        .map((ang) => {
          const rad = (ang * Math.PI) / 180;
          const ex = (nestX + Math.cos(rad) * 24).toFixed(1);
          const ey = (nestY + Math.sin(rad) * 24).toFixed(1);
          return `<circle cx="${nestX}" cy="${nestY}" r="2.2" fill="${t.goldBright}" opacity="0">
            <animate attributeName="cx" values="${nestX};${nestX};${ex};${nestX};${nestX}" keyTimes="0;${kNest};${kEat2};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
            <animate attributeName="cy" values="${nestY};${nestY};${ey};${nestY};${nestY}" keyTimes="0;${kNest};${kEat2};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0;0.95;0;0" keyTimes="0;${kNest};${kEat1};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
          </circle>`;
        })
        .join('');

      return `
      ${hollowMask}
      ${respawnRing}
      <!-- Silk dragline shooting out & reeling prey home -->
      <line x1="${nestX}" y1="${nestY}" x2="${nestX}" y2="${nestY}" stroke="${t.silk}" stroke-width="1.45" stroke-dasharray="3 1" stroke-linecap="round">
        <animate attributeName="x2" values="${nestX};${nestX};${p.cx.toFixed(1)};${p.cx.toFixed(1)};${nestX};${nestX};${nestX}" keyTimes="0;${kStart};${kShoot};${kGrab};${kNest};${kEat1};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="y2" values="${nestY};${nestY};${p.cy.toFixed(1)};${p.cy.toFixed(1)};${nestY};${nestY};${nestY}" keyTimes="0;${kStart};${kShoot};${kGrab};${kNest};${kEat1};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.9;0.95;0.9;0;0" keyTimes="0;${kStart};${kShoot};${kGrab};${kNest};${kEat1};1" dur="${totalDur}s" repeatCount="indefinite" />
      </line>
      <!-- Grab capture ring -->
      <circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="5" fill="none" stroke="${t.goldBright}" stroke-width="1.6" opacity="0">
        <animate attributeName="r" values="5;5;16;16;5" keyTimes="0;${kArrive};${kGrab};${kt(2.05)};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.92;0;0" keyTimes="0;${kArrive};${kGrab};${kt(2.05)};1" dur="${totalDur}s" repeatCount="indefinite" />
      </circle>
      <!-- Cocooned prey dragged back AND visibly shrinking as spider eats it! -->
      <g opacity="0">
        <animateTransform attributeName="transform" type="translate" values="${p.cx.toFixed(1)} ${p.cy.toFixed(1)};${p.cx.toFixed(1)} ${p.cy.toFixed(1)};${p.cx.toFixed(1)} ${p.cy.toFixed(1)};${nestX} ${nestY};${nestX} ${nestY};${nestX} ${nestY}" keyTimes="0;${kArrive};${kGrab};${kNest};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${kArrive};${kGrab};${kEat3};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
        <g>
          <animateTransform attributeName="transform" type="scale" values="1;1;1;0.78;0.52;0.18;0;0" keyTimes="0;${kGrab};${kNest};${kEat1};${kEat2};${kEat3};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
          <rect x="-6.8" y="-6.8" width="13.6" height="13.6" rx="3.5" fill="${t.goldBright}" stroke="${t.red}" stroke-width="1.4" />
          <path d="M -5 -3.5 L 5 3.5 M -5 3.5 L 5 -3.5" stroke="${t.silk}" stroke-width="1.15" />
        </g>
      </g>
      <!-- Nest eating pulse ripple + energy crumbs -->
      <circle cx="${nestX}" cy="${nestY}" r="10" fill="none" stroke="${t.redBright}" stroke-width="1.6" opacity="0">
        <animate attributeName="r" values="10;10;29;12;10" keyTimes="0;${kNest};${kEat2};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.9;0;0" keyTimes="0;${kNest};${kEat1};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
      </circle>
      ${crumbs}
      <!-- Subtle status label inside nest during eating -->
      <text x="${nestX}" y="${card.y + 162}" text-anchor="middle" font-family="${FONT_MONO}" font-size="7.8" font-weight="700" letter-spacing="0.06em" fill="${t.redBright}" opacity="0">
        CONSUMING
        <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${kNest};${kEat1};${kEat3};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
      </text>`;
    })
    .join('\n');

  // Strict monotonic keyTimes with explicit 0 and 1 endpoints
  const ktAll = [0, ...spKt, 1];
  for (let i = 1; i < ktAll.length; i++) {
    if (ktAll[i] <= ktAll[i - 1]) ktAll[i] = Math.min(1, ktAll[i - 1] + 0.0002);
  }
  const padArr = (arr) => [arr[0], ...arr, arr[arr.length - 1]];
  const posVals = padArr(spX.map((x, i) => `${x.toFixed(1)} ${spY[i].toFixed(1)}`)).join(';');
  const rotVals = padArr(spRot).join(';');
  const scaleVals = padArr(spScale).join(';');
  const ktStr = ktAll.join(';');

  const lx = card.x + card.w - 134;
  const ly = card.y + 18;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sp-t sp-d">
  <title id="sp-t">Animated Spider-Web Contribution Matrix</title>
  <desc id="sp-d">52-week GitHub contribution grid where an animated spider shoots silk, captures top contribution squares, drags them back, consumes them in its nest, and watches each square bloom back on its own.</desc>
  <style>
    @keyframes scurry { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.84); } }
    .spider-legs { transform-box: fill-box; transform-origin: center; animation: scurry 0.28s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .hunt-anim { display: none; }
      .spider-legs { animation: none !important; }
      .static-spider { display: inline !important; }
    }
    .static-spider { display: none; }
  </style>
  <defs>${svDefs(tn, t)}</defs>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  ${cardFrame(card.x, card.y, card.w, card.h, 16, tn, t, `
    <rect x="${card.x}" y="${card.y}" width="${card.w}" height="${card.h}" fill="url(#meshRed-${tn})" opacity="0.45" />
    ${radialWeb(card.x, card.y + card.h / 2, 118, t.silk, tn === 'dark' ? '0.34' : '0.32', 'bl')}
    ${radialWeb(card.x, card.y + card.h / 2, 118, t.silk, tn === 'dark' ? '0.34' : '0.32', 'tl')}
    ${radialWeb(card.x + card.w, card.y + card.h, 74, t.silk, tn === 'dark' ? '0.22' : '0.22', 'br')}
    <rect x="${card.x}" y="${card.y}" width="${card.w}" height="3" fill="url(#classicGrad-${tn})" />
  `)}

  <circle cx="${nestX}" cy="${nestY}" r="20" fill="${t.red}" fill-opacity="0.10" stroke="${t.silk}" stroke-opacity="0.35" stroke-dasharray="3 3" />
  <circle cx="${nestX}" cy="${nestY}" r="10" fill="${t.card}" stroke="${t.goldBright}" stroke-opacity="0.55" stroke-width="1" />
  <text x="${nestX}" y="${card.y + 175}" text-anchor="middle" font-family="${FONT_MONO}" font-size="8" font-weight="700" letter-spacing="0.08em" fill="${t.goldBright}">WEB NEST</text>

  ${icon('web', card.x + 20, card.y + 15, 16, t.redBright, 2)}
  <text x="${card.x + 42}" y="${card.y + 27}" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" letter-spacing="0.1em" fill="${t.text}">CONTRIBUTION WEB</text>
  <text x="${card.x + 190}" y="${card.y + 27}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">·  ${model.totalContributions} CONTRIBUTIONS  ·  CAPTURE → CONSUME → RESPAWN</text>

  <text x="${lx - 8}" y="${ly + 9}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">Less</text>
  ${t.heat.map((c, i) => `<rect x="${lx + i * 13}" y="${ly}" width="10" height="10" rx="2.5" fill="${c}" />`).join('')}
  <text x="${lx + 69}" y="${ly + 9}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">More</text>

  ${months}
  ${rects.join('\n  ')}

  <g class="hunt-anim">
    ${huntLayers}
    <g>
      <animateTransform attributeName="transform" type="translate" values="${posVals}" keyTimes="${ktStr}" dur="${totalDur}s" repeatCount="indefinite" />
      <g>
        <animateTransform attributeName="transform" type="rotate" values="${rotVals}" keyTimes="${ktStr}" dur="${totalDur}s" repeatCount="indefinite" />
        <g>
          <animateTransform attributeName="transform" type="scale" values="${scaleVals}" keyTimes="${ktStr}" dur="${totalDur}s" repeatCount="indefinite" />
          ${spiderSprite(t, 1.05)}
        </g>
      </g>
    </g>
  </g>

  <g class="static-spider" transform="translate(${nestX}, ${nestY}) rotate(90)">
    ${spiderSprite(t, 1.0)}
  </g>
</svg>`;
}

// ---------------------------------------------------------------------------
// 3. FULL-WIDTH STACKED SYSTEM ARCHITECTURES (920 x 540 — spacious, ZERO clipping!)
// ---------------------------------------------------------------------------
function wideNode(x, y, w, h, title, sub, iconName, accent, t) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${t.node}" stroke="${accent}" stroke-opacity="0.60" stroke-width="1.2" />
    <rect x="${x}" y="${y}" width="${w}" height="3.5" rx="1.75" fill="${accent}" opacity="0.92" />
    ${icon(iconName, x + 14, y + 16, 17, accent, 1.9)}
    <text x="${x + 38}" y="${y + 29}" font-family="${FONT_SANS}" font-size="13.2" font-weight="700" fill="${t.text}">${esc(title)}</text>
    <text x="${x + 14}" y="${y + 49}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${esc(sub)}</text>
  </g>`;
}

function fastPacket(pathD, color, dur, begin) {
  return `<path d="${pathD}" fill="none" stroke="${color}" stroke-width="1.9" stroke-opacity="0.48" stroke-dasharray="5 4" />
  <circle r="4.2" fill="${color}" class="sv-pkt"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${pathD}" /></circle>`;
}

function renderArch(tn, t, model) {
  const W = 920;
  const cX = 16;
  const cW = 888;
  const cH = 240;
  const gap = 18;
  const topY = 44;
  const agY = topY;
  const mvY = topY + cH + gap;
  const H = mvY + cH + 16; // 558

  const byName = new Map(model.publicNonForkRepos.map((r) => [r.name.toLowerCase(), r]));
  const ag = byName.get('agiletrack') || { stargazerCount: 1, forkCount: 1, pushedAt: '2026-10-10T00:00:00Z' };
  const mv = byName.get('medvault') || { stargazerCount: 1, forkCount: 0, pushedAt: '2026-10-10T00:00:00Z' };

  const pills = (x, y, items, accent, color) => {
    let cx = x;
    return items
      .map((lbl) => {
        const pw = lbl.length * 6.8 + 26;
        const s = spiderTag(cx, y, pw, 23, lbl, accent, color, t, { fontSize: 9.0, fontWeight: 600 });
        cx += pw + 10;
        return s;
      })
      .join('');
  };

  // Horizontal spacious 4-stage pipeline inside each 888px card!
  // Stage: x = 36..884 (width 848, h = 112)
  const stageX = cX + 20;
  const stageW = cW - 40; // 848
  const nY1 = 104;
  const nH = 64;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sva-t sva-d">
  <title id="sva-t">System Architectures — AgileTrack and MedVault</title>
  <desc id="sva-d">Full-width animated request-flow architecture diagrams for AgileTrack and MedVault with zero text clipping.</desc>
  <style>@media (prefers-reduced-motion: reduce) { .sv-pkt { display: none; } }</style>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  <text x="20" y="28" font-family="${FONT_MONO}" font-size="10.4" font-weight="700" letter-spacing="0.11em" fill="${t.redBright}">SYSTEM ARCHITECTURES</text>
  <text x="${W - 20}" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">FULL-WIDTH LIVE FLOWS  ·  PRODUCTION DEPLOYED</text>

  <!-- CARD 1: AGILETRACK (FULL WIDTH, IRON SPIDER RED & GOLD) -->
  ${cardFrame(cX, agY, cW, cH, 16, tn, t, `
    <rect x="${cX}" y="${agY}" width="${cW}" height="${cH}" fill="url(#meshGold-${tn})" opacity="0.55" />
    ${radialWeb(cX + cW, agY, 150, t.goldBright, tn === 'dark' ? '0.15' : '0.13', 'tr')}
    <rect x="${cX}" y="${agY}" width="${cW}" height="3.5" fill="url(#ironGrad-${tn})" />
  `)}
  <text x="${cX + 24}" y="${agY + 34}" font-family="${FONT_SANS}" font-size="22" font-weight="800" fill="${t.text}">AgileTrack</text>
  <text x="${cX + 148}" y="${agY + 32}" font-family="${FONT_SANS}" font-size="13" fill="${t.muted}">Multi-tenant workspace, dependency &amp; release-readiness platform</text>
  ${spiderTag(cX + cW - 128, agY + 16, 104, 24, 'LIVE DEMO', t.goldBright, t.pillGold, t, { fill: t.gold, dot: true, textX: cX + cW - 102, textAnchor: 'start', fontSize: 9.1 })}

  <rect x="${stageX}" y="${agY + 52}" width="${stageW}" height="122" rx="12" fill="${t.inset}" stroke="${t.border}" />
  ${fastPacket(`M ${stageX + 188} ${agY + 113} L ${stageX + 226} ${agY + 113}`, t.redBright, 1.3, 0)}
  ${fastPacket(`M ${stageX + 412} ${agY + 113} L ${stageX + 450} ${agY + 113}`, t.goldBright, 1.3, 0.35)}
  ${fastPacket(`M ${stageX + 636} ${agY + 113} L ${stageX + 672} ${agY + 113}`, t.cyanBright, 1.3, 0.7)}
  ${wideNode(stageX + 16, agY + nY1 - 24, 172, nH, 'React + TypeScript', 'Vite SPA · Protected UI', 'web', t.redBright, t)}
  ${wideNode(stageX + 226, agY + nY1 - 24, 186, nH, 'Spring Boot API', 'Workspace-scoped RBAC', 'server', t.goldBright, t)}
  ${wideNode(stageX + 450, agY + nY1 - 24, 186, nH, 'BFS & Readiness', 'Cycle check · Release gate', 'layers', t.goldBright, t)}
  ${wideNode(stageX + 672, agY + nY1 - 24, 160, nH, 'PostgreSQL', '@Version → HTTP 409', 'db', t.cyanBright, t)}

  ${pills(cX + 24, agY + 193, ['Spring Boot', 'Workspace RBAC', 'BFS Cycle Check', 'Optimistic Lock', 'Flyway'], t.gold, t.pillGold)}
  <circle cx="${cX + cW - 224}" cy="${agY + 205}" r="4.5" fill="#b07219" />
  <text x="${cX + cW - 213}" y="${agY + 209}" font-family="${FONT_MONO}" font-size="10.8" fill="${t.text}">Java</text>
  ${icon('star', cX + cW - 170, agY + 198, 13, t.muted, 2)}
  <text x="${cX + cW - 154}" y="${agY + 209}" font-family="${FONT_MONO}" font-size="10.8" fill="${t.muted}">${ag.stargazerCount}</text>
  ${icon('fork', cX + cW - 134, agY + 198, 13, t.muted, 2)}
  <text x="${cX + cW - 118}" y="${agY + 209}" font-family="${FONT_MONO}" font-size="10.8" fill="${t.muted}">${ag.forkCount}</text>
  <text x="${cX + cW - 24}" y="${agY + 209}" text-anchor="end" font-family="${FONT_MONO}" font-size="10.2" fill="${t.subtle}">Updated ${esc(formatMonthYear(ag.pushedAt))}</text>

  <!-- CARD 2: MEDVAULT (FULL WIDTH, FUTURE FOUNDATION × 2099) -->
  ${cardFrame(cX, mvY, cW, cH, 16, tn, t, `
    <rect x="${cX}" y="${mvY}" width="${cW}" height="${cH}" fill="url(#meshCyan-${tn})" opacity="0.55" />
    <rect x="${cX}" y="${mvY}" width="${cW}" height="${cH}" fill="url(#ffHex-${tn})" opacity="0.80" />
    <rect x="${cX}" y="${mvY}" width="${cW}" height="3.5" fill="url(#ffGrad-${tn})" />
  `)}
  <text x="${cX + 24}" y="${mvY + 34}" font-family="${FONT_SANS}" font-size="22" font-weight="800" fill="${t.text}">MedVault</text>
  <text x="${cX + 138}" y="${mvY + 32}" font-family="${FONT_SANS}" font-size="13" fill="${t.muted}">Role-based clinical records, real-time JWT revocation &amp; audit trail</text>
  ${spiderTag(cX + cW - 128, mvY + 16, 104, 24, 'LIVE DEMO', t.cyanBright, t.pillCyan, t, { fill: t.cyan, dot: true, textX: cX + cW - 102, textAnchor: 'start', fontSize: 9.1 })}

  <rect x="${stageX}" y="${mvY + 52}" width="${stageW}" height="122" rx="12" fill="${t.inset}" stroke="${t.border}" />
  ${fastPacket(`M ${stageX + 188} ${mvY + 113} L ${stageX + 226} ${mvY + 113}`, t.pearlPure, 1.3, 0.2)}
  ${fastPacket(`M ${stageX + 412} ${mvY + 113} L ${stageX + 450} ${mvY + 113}`, t.cyanBright, 1.3, 0.55)}
  ${fastPacket(`M ${stageX + 636} ${mvY + 113} L ${stageX + 672} ${mvY + 113}`, t.blueBright, 1.3, 0.9)}
  ${wideNode(stageX + 16, mvY + nY1 - 24, 172, nH, 'React 18 + Query', 'Role-specific portals', 'globe', t.pearlPure, t)}
  ${wideNode(stageX + 226, mvY + nY1 - 24, 186, nH, 'JWT Auth Filter', 'DB isActive() check', 'sense', t.cyanBright, t)}
  ${wideNode(stageX + 450, mvY + nY1 - 24, 186, nH, 'IDOR & Tx Layer', 'Ownership · Atomic audit', 'shield', t.blueBright, t)}
  ${wideNode(stageX + 672, mvY + nY1 - 24, 160, nH, 'PostgreSQL 15', 'Flyway 10 · Audit log', 'db', t.pearlPure, t)}

  ${pills(cX + 24, mvY + 193, ['Java 21', 'Spring Sec 6', 'JWT Revoke', 'IDOR Guard', 'Docker Compose'], t.cyan, t.pillCyan)}
  <circle cx="${cX + cW - 224}" cy="${mvY + 205}" r="4.5" fill="#b07219" />
  <text x="${cX + cW - 213}" y="${mvY + 209}" font-family="${FONT_MONO}" font-size="10.8" fill="${t.text}">Java</text>
  ${icon('star', cX + cW - 170, mvY + 198, 13, t.muted, 2)}
  <text x="${cX + cW - 154}" y="${mvY + 209}" font-family="${FONT_MONO}" font-size="10.8" fill="${t.muted}">${mv.stargazerCount}</text>
  ${icon('fork', cX + cW - 134, mvY + 198, 13, t.muted, 2)}
  <text x="${cX + cW - 118}" y="${mvY + 209}" font-family="${FONT_MONO}" font-size="10.8" fill="${t.muted}">${mv.forkCount}</text>
  <text x="${cX + cW - 24}" y="${mvY + 209}" text-anchor="end" font-family="${FONT_MONO}" font-size="10.2" fill="${t.subtle}">Updated ${esc(formatMonthYear(mv.pushedAt))}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 4. AUTO-SYNCED ADDITIONAL PROJECTS (only shows repos NOT already in Architecture!)
//    When 0 extra repos exist yet, renders a sleek "Next Project Slot · Auto-Syncs on Push"
//    instead of duplicating plain AgileTrack / MedVault boxes!
// ---------------------------------------------------------------------------
function renderProjects(tn, t, model) {
  const W = 920;
  const padX = 16;
  const showcased = new Set(['agiletrack', 'medvault']);
  const extraRepos = model.featuredRepos.filter((r) => !showcased.has(r.name.toLowerCase()));

  if (extraRepos.length === 0) {
    const H = 104;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="np-t np-d">
      <title id="np-t">Additional Projects — Auto-Sync Ready</title>
      <desc id="np-d">Any newly created or pinned public repository automatically appears here without manual edits.</desc>
      <defs>${svDefs(tn, t)}</defs>
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
      ${cardFrame(padX, 14, W - padX * 2, 76, 14, tn, t, `
        <rect x="${padX}" y="14" width="${W - padX * 2}" height="76" fill="url(#ffHex-${tn})" opacity="0.55" />
        ${radialWeb(padX, 14, 72, t.silk, tn === 'dark' ? '0.20' : '0.20', 'tl')}
        ${radialWeb(W - padX, 90, 72, t.silk, tn === 'dark' ? '0.20' : '0.20', 'br')}
        <rect x="${padX}" y="14" width="${W - padX * 2}" height="2" fill="url(#classicGrad-${tn})" opacity="0.7" />
      `)}
      ${icon('web', padX + 24, 39, 24, t.cyanBright, 1.8)}
      <text x="${padX + 60}" y="47" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${t.text}">More Projects — Auto-Sync Armed</text>
      <text x="${padX + 60}" y="66" font-family="${FONT_SANS}" font-size="11.8" fill="${t.muted}">AgileTrack &amp; MedVault are showcased above. Any new public or pinned repo you push appears here automatically.</text>
      ${spiderTag(W - padX - 156, 39, 132, 26, 'AUTO-SYNC ON', t.cyanBright, t.pillCyan, t, { fill: t.cyan, dot: true, textX: W - padX - 130, textAnchor: 'start', fontSize: 9.0 })}
    </svg>`;
  }

  const cols = 2;
  const gap = 16;
  const cardW = (W - padX * 2 - gap) / cols;
  const cardH = 148;
  const topY = 44;
  const rows = Math.max(1, Math.ceil(extraRepos.length / cols));
  const H = topY + rows * cardH + (rows - 1) * gap + 16;
  const suits = [
    { a: t.redBright, soft: t.red, txt: t.pillRed, mesh: 'meshRed' },
    { a: t.goldBright, soft: t.gold, txt: t.pillGold, mesh: 'meshGold' },
    { a: t.pearlPure, soft: t.stealth, txt: t.pillPearl, mesh: 'meshCyan' },
    { a: t.cyanBright, soft: t.cyan, txt: t.pillCyan, mesh: 'meshBlue' },
  ];

  const cards = extraRepos
    .slice(0, 6)
    .map((repo, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = padX + col * (cardW + gap);
      const y = topY + row * (cardH + gap);
      const s = suits[i % suits.length];
      const badge = repo.homepageUrl ? 'LIVE DEMO' : model.usingPinned ? 'PINNED' : 'PUBLIC';
      const badgeW = badge.length * 6.8 + 20;
      const bx = x + cardW - 18 - badgeW;
      const desc = model.config.featuredOverrides?.[repo.name]?.shortDesc || repo.description || 'Public repository on GitHub.';
      const lines = wrapText(desc, 56, 3);
      const linesSvg = lines.map((ln, li) => `<text x="${x + 22}" y="${y + 62 + li * 17}" font-family="${FONT_SANS}" font-size="12.2" fill="${t.muted}">${esc(ln)}</text>`).join('\n');
      const lang = repo.primaryLanguage?.name || 'Code';
      const langColor = repo.primaryLanguage?.color || t.langFallback;

      return `${cardFrame(x, y, cardW, cardH, 16, tn, t, `
        <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" fill="url(#${s.mesh}-${tn})" opacity="0.52" />
        ${radialWeb(x + cardW, y, 80, s.a, tn === 'dark' ? '0.13' : '0.12', 'tr')}
        <rect x="${x}" y="${y}" width="${cardW}" height="2.5" fill="${s.a}" opacity="0.92" />
      `)}
      <text x="${x + 22}" y="${y + 34}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.text}">${esc(repo.name)}</text>
      ${spiderTag(bx - 6, y + 18, badgeW + 6, 21, badge, s.a, s.txt, t, { fill: s.soft, fontSize: 8.8 })}
      ${linesSvg}
      <line x1="${x + 22}" y1="${y + cardH - 35}" x2="${x + cardW - 22}" y2="${y + cardH - 35}" stroke="${t.border}" opacity="0.75" />
      <circle cx="${x + 27}" cy="${y + cardH - 19}" r="4.2" fill="${esc(langColor)}" />
      <text x="${x + 37}" y="${y + cardH - 15}" font-family="${FONT_MONO}" font-size="10.5" fill="${t.text}">${esc(lang)}</text>
      ${icon('star', x + 118, y + cardH - 25, 12, t.muted, 2)}
      <text x="${x + 133}" y="${y + cardH - 15}" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">${repo.stargazerCount}</text>
      ${icon('fork', x + 158, y + cardH - 25, 12, t.muted, 2)}
      <text x="${x + 173}" y="${y + cardH - 15}" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">${repo.forkCount}</text>
      <text x="${x + cardW - 22}" y="${y + cardH - 15}" text-anchor="end" font-family="${FONT_MONO}" font-size="10" fill="${t.subtle}">Updated ${esc(formatMonthYear(repo.pushedAt || repo.updatedAt))}</text>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="svp-t svp-d">
  <title id="svp-t">More Public Projects — Auto-Synced</title>
  <desc id="svp-d">Automatically displays newly added or pinned repositories.</desc>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  <text x="20" y="28" font-family="${FONT_MONO}" font-size="10.4" font-weight="700" letter-spacing="0.11em" fill="${t.goldBright}">MORE PROJECTS  ·  AUTO-SYNCED</text>
  <text x="${W - 20}" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">Pin or push any repo to add it automatically</text>
  ${cards}
</svg>`;
}

// ---------------------------------------------------------------------------
// 5. FULL-WIDTH VERTICAL SILK-WEB TIMELINE + MATCHED ABILITIES (920 x 452)
//    - Single downward silk web thread holding BOTH shipped projects & experience!
//    - Auto-inserts any newly created public non-fork repo at the top of the thread!
//    - Spacious 4-card Engineering Strengths row with accurate Spider-Man analogies!
// ---------------------------------------------------------------------------
function renderExperience(tn, t, model) {
  const W = 920;
  const padX = 16;
  const cW = W - padX * 2; // 888

  // Build chronological timeline entries (auto-pulled repos + internships)
  const repoEvents = (model?.publicNonForkRepos || [])
    .slice(0, 4)
    .map((r) => ({
      date: formatMonthYear(r.pushedAt || r.updatedAt).toUpperCase(),
      kind: 'PROJECT',
      title: r.name,
      role: r.homepageUrl ? 'Shipped Full-Stack · Live Demo' : 'Public Repository',
      detail: model?.config?.featuredOverrides?.[r.name]?.label || r.description || 'Software project on GitHub.',
      color: r.name.toLowerCase() === 'agiletrack' ? t.goldBright : r.name.toLowerCase() === 'medvault' ? t.cyanBright : t.redBright,
      sortKey: new Date(r.pushedAt || r.updatedAt || '2026-01-01').getTime(),
    }));

  const workEvents = [
    {
      date: 'OCT – DEC 2025',
      kind: 'EXPERIENCE',
      title: 'Infosys Springboard',
      role: 'Backend Developer Trainee',
      detail: 'Built JWT-secured Spring Boot REST APIs with RBAC, @ControllerAdvice error handling, and agile sprint delivery.',
      color: t.redBright,
      sortKey: new Date('2025-12-01').getTime(),
    },
    {
      date: 'JUL – AUG 2025',
      kind: 'EXPERIENCE',
      title: 'IBM SkillsBuild (WBCEP)',
      role: 'Virtual Web Development Intern',
      detail: 'Delivered a MERN food-ordering app with MongoDB schema validation, Postman API contracts, and Git branch flow.',
      color: t.blueBright,
      sortKey: new Date('2025-08-01').getTime(),
    },
  ];

  const events = [...repoEvents, ...workEvents].sort((a, b) => b.sortKey - a.sortKey);
  const rowH = 62;
  const tlCardH = 68 + events.length * rowH;
  const strCardY = 16 + tlCardH + 16;
  const strCardH = 148;
  const H = strCardY + strCardH + 16;

  // Single downward silk web thread at x = 64
  const webX = padX + 46;
  const webTopY = 56;
  const webBotY = 16 + tlCardH - 28;

  const eventsSvg = events
    .map((ev, idx) => {
      const ey = 16 + 76 + idx * rowH;
      const badgeW = ev.kind === 'PROJECT' ? 68 : 84;
      const bx = padX + cW - 24 - badgeW;
      return `
      <!-- Horizontal silk tether connecting milestone to downward web thread -->
      <line x1="${webX}" y1="${ey}" x2="${webX + 28}" y2="${ey}" stroke="${ev.color}" stroke-width="1.5" stroke-opacity="0.7" />
      <circle cx="${webX}" cy="${ey}" r="7" fill="${t.card}" stroke="${ev.color}" stroke-width="2.2" />
      <circle cx="${webX}" cy="${ey}" r="2.8" fill="${ev.color}" />
      <text x="${webX + 38}" y="${ey - 3}" font-family="${FONT_SANS}" font-size="14.5" font-weight="800" fill="${t.text}">${esc(ev.title)}</text>
      <text x="${webX + 38}" y="${ey + 13}" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="${ev.color}">${esc(ev.role)}</text>
      <text x="${webX + 38}" y="${ey + 29}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">${esc(ev.detail)}</text>
      ${spiderTag(bx - 6, ey - 16, badgeW + 6, 20, ev.kind, ev.color, ev.color, t, { fontSize: 8.2 })}
      <text x="${padX + cW - 24}" y="${ey + 20}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.6" fill="${t.subtle}">${esc(ev.date)}</text>`;
    })
    .join('\n');

  // Spacious 4-card Engineering Strengths (exact analogy → matching tech!)
  const strengths = [
    { title: 'Iron Armor', sub: 'Protection & Access', tech: 'JWT · RBAC · IDOR', icon: 'shield', c: t.goldBright },
    { title: 'Web Schema', sub: 'Connected Data', tech: 'PostgreSQL · JPA · Flyway', icon: 'web', c: t.redBright },
    { title: 'Spider-Sense', sub: 'Conflict Detection', tech: 'Optimistic Lock · Audit Log', icon: 'sense', c: t.cyanBright },
    { title: 'Web Slinging', sub: 'Fast Full-Stack Ship', tech: 'React 18 · TS · Docker', icon: 'bolt', c: t.pearlPure },
  ];
  const sGap = 14;
  const sCardW = (cW - 40 - sGap * 3) / 4; // 201.5
  const sSvg = strengths
    .map((s, idx) => {
      const sx = padX + 20 + idx * (sCardW + sGap);
      const sy = strCardY + 50;
      return `<rect x="${sx.toFixed(1)}" y="${sy}" width="${sCardW.toFixed(1)}" height="78" rx="12" fill="${t.inset}" stroke="${s.c}" stroke-opacity="0.34" />
      <rect x="${sx.toFixed(1)}" y="${sy}" width="${sCardW.toFixed(1)}" height="2.5" rx="1.25" fill="${s.c}" opacity="0.85" />
      ${icon(s.icon, sx + 14, sy + 14, 20, s.c, 1.9)}
      <text x="${sx + 42}" y="${sy + 26}" font-family="${FONT_SANS}" font-size="13.5" font-weight="800" fill="${t.text}">${esc(s.title)}</text>
      <text x="${sx + 14}" y="${sy + 48}" font-family="${FONT_SANS}" font-size="10.8" font-weight="600" fill="${s.c}">${esc(s.sub)}</text>
      <text x="${sx + 14}" y="${sy + 64}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.muted}">${esc(s.tech)}</text>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sve-t sve-d">
  <title id="sve-t">Web Timeline and Engineering Strengths</title>
  <desc id="sve-d">Downward silk-web timeline connecting shipped projects and internships, plus four clearly mapped engineering strengths.</desc>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />

  <!-- CARD 1: SINGLE DOWNWARD SILK-WEB TIMELINE -->
  ${cardFrame(padX, 16, cW, tlCardH, 16, tn, t, `
    <rect x="${padX}" y="16" width="${cW}" height="${tlCardH}" fill="url(#meshRed-${tn})" opacity="0.32" />
    ${radialWeb(webX, 16, 78, t.silk, tn === 'dark' ? '0.38' : '0.34', 'bl')}
    ${radialWeb(webX, 16, 78, t.silk, tn === 'dark' ? '0.38' : '0.34', 'br')}
    ${radialWeb(padX + cW, 16, 118, t.silk, tn === 'dark' ? '0.24' : '0.22', 'tr')}
    ${radialWeb(padX + cW, 16 + tlCardH, 92, t.silk, tn === 'dark' ? '0.20' : '0.20', 'br')}
    <rect x="${padX}" y="16" width="${cW}" height="3" fill="url(#classicGrad-${tn})" />
  `)}
  <text x="${padX + 24}" y="44" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" letter-spacing="0.1em" fill="${t.redBright}">EXPERIENCE &amp; PROJECT TIMELINE</text>
  <text x="${padX + cW - 24}" y="44" text-anchor="end" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">SINGLE SILK THREAD · AUTO-UPDATES WITH NEW REPOS</text>

  <!-- Single sticky braided WHITE downward web strand (zero vertical-gradient bug!) -->
  <line x1="${webX}" y1="${webTopY}" x2="${webX}" y2="${webBotY}" stroke="${t.silk}" stroke-width="9" stroke-opacity="${tn === 'dark' ? '0.16' : '0.12'}" stroke-linecap="round" />
  <line x1="${webX}" y1="${webTopY}" x2="${webX}" y2="${webBotY}" stroke="${t.silk}" stroke-width="3.8" stroke-opacity="${tn === 'dark' ? '0.94' : '0.88'}" stroke-linecap="round" />
  <line x1="${webX}" y1="${webTopY}" x2="${webX}" y2="${webBotY}" stroke="${tn === 'dark' ? '#FFFFFF' : '#CBD5E1'}" stroke-width="1.3" stroke-dasharray="6 5" stroke-opacity="0.85" />
  <!-- Sticky silk anchor knots & top anchor -->
  <circle cx="${webX}" cy="${webTopY}" r="5.5" fill="${t.silk}" fill-opacity="0.95" />
  <circle cx="${webX}" cy="${webTopY}" r="10" fill="none" stroke="${t.silk}" stroke-width="1" stroke-opacity="0.45" />
  <polygon points="${webX - 5.5},${webBotY - 2} ${webX + 5.5},${webBotY - 2} ${webX},${webBotY + 9}" fill="${t.silk}" />
  ${eventsSvg}

  <!-- CARD 2: SPACIOUS ENGINEERING STRENGTHS -->
  ${cardFrame(padX, strCardY, cW, strCardH, 16, tn, t, `
    <rect x="${padX}" y="${strCardY}" width="${cW}" height="${strCardH}" fill="url(#ffHex-${tn})" opacity="0.55" />
    ${radialWeb(padX + cW, strCardY, 92, t.silk, tn === 'dark' ? '0.20' : '0.20', 'tr')}
    <rect x="${padX}" y="${strCardY}" width="${cW}" height="3" fill="url(#ffGrad-${tn})" />
  `)}
  <text x="${padX + 24}" y="${strCardY + 30}" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" letter-spacing="0.1em" fill="${t.pearlPure}">ENGINEERING STRENGTHS</text>
  <text x="${padX + cW - 24}" y="${strCardY + 30}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">ABILITY  →  MATCHED REAL TECH</text>
  ${sSvg}
</svg>`;
}

// ---------------------------------------------------------------------------
// 6. ENGINEERING DEEP-DIVE BLUEPRINT SVG (920 x 478)
//    Replaces plain Markdown bullet lists with sleek 4-quadrant visual blueprints!
// ---------------------------------------------------------------------------
function renderDeepDive(tn, t) {
  const W = 920;
  const padX = 16;
  const cW = W - padX * 2; // 888
  const cH = 204;
  const agY = 44;
  const mvY = agY + cH + 18;
  const H = mvY + cH + 16; // 486

  const renderCard = (y, name, subtitle, accent, soft, pillTxt, mesh, topGrad, items, stackLabel, webRight) => {
    const qGap = 12;
    const qW = (cW - 40 - qGap) / 2; // 418
    const qH = 56;
    const quads = items
      .map((it, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const qx = padX + 20 + col * (qW + qGap);
        const qy = y + 54 + row * (qH + 10);
        return `<rect x="${qx.toFixed(1)}" y="${qy}" width="${qW.toFixed(1)}" height="${qH}" rx="10" fill="${t.inset}" stroke="${accent}" stroke-opacity="0.28" />
        <line x1="${qx.toFixed(1)}" y1="${qy + 12}" x2="${qx.toFixed(1)}" y2="${qy + qH - 12}" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" />
        ${icon(it.icon, qx + 14, qy + 18, 17, accent, 1.9)}
        <text x="${qx + 40}" y="${qy + 24}" font-family="${FONT_SANS}" font-size="12.4" font-weight="700" fill="${t.text}">${esc(it.title)}</text>
        <text x="${qx + 40}" y="${qy + 42}" font-family="${FONT_MONO}" font-size="9.4" fill="${t.muted}">${esc(it.desc)}</text>`;
      })
      .join('\n');

    return `${cardFrame(padX, y, cW, cH, 16, tn, t, `
      <rect x="${padX}" y="${y}" width="${cW}" height="${cH}" fill="url(#${mesh}-${tn})" opacity="0.45" />
      ${webRight ? radialWeb(padX + cW, y, 128, accent, tn === 'dark' ? '0.15' : '0.13', 'tr') : `<rect x="${padX}" y="${y}" width="${cW}" height="${cH}" fill="url(#ffHex-${tn})" opacity="0.7" />`}
      <rect x="${padX}" y="${y}" width="${cW}" height="3" fill="url(#${topGrad}-${tn})" />
    `)}
    <text x="${padX + 24}" y="${y + 33}" font-family="${FONT_SANS}" font-size="18.5" font-weight="800" fill="${t.text}">${esc(name)}</text>
    <text x="${padX + 136}" y="${y + 32}" font-family="${FONT_SANS}" font-size="12.2" fill="${t.muted}">${esc(subtitle)}</text>
    ${spiderTag(padX + cW - 140, y + 16, 116, 22, 'BLUEPRINT', accent, pillTxt, t, { fill: soft, fontSize: 8.8 })}
    ${quads}
    <text x="${padX + 24}" y="${y + cH - 12}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">${esc(stackLabel)}</text>`;
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="dd-t dd-d">
  <title id="dd-t">Engineering Blueprints — AgileTrack and MedVault</title>
  <desc id="dd-d">Visual technical deep-dive cards summarizing key backend design choices in AgileTrack and MedVault.</desc>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  <text x="20" y="28" font-family="${FONT_MONO}" font-size="10.4" font-weight="700" letter-spacing="0.11em" fill="${t.cyanBright}">ENGINEERING BLUEPRINTS</text>
  <text x="${W - 20}" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">DESIGN DECISIONS  ·  SECURITY &amp; DATA INTEGRITY</text>

  ${renderCard(
    agY,
    'AgileTrack',
    'Multi-tenant project, dependency & release management',
    t.goldBright,
    t.gold,
    t.pillGold,
    'meshGold',
    'ironGrad',
    [
      { icon: 'shield', title: 'Workspace-Scoped RBAC', desc: 'WorkspaceService blocks cross-tenant reads & VIEWER edits' },
      { icon: 'layers', title: 'Cycle-Free Task Graphs', desc: 'Bounded BFS in DependencyCycleDetector rejects circular edges' },
      { icon: 'check', title: 'Dynamic Release Readiness', desc: 'ReadinessService blocks RELEASED unless verdict is READY' },
      { icon: 'db', title: 'Optimistic Concurrency', desc: 'JPA @Version maps stale writes to HTTP 409 + Flyway migrations' },
    ],
    'STACK  ·  Spring Boot · Spring Security · PostgreSQL · Flyway · React + TS · Docker Compose',
    true
  )}

  ${renderCard(
    mvY,
    'MedVault',
    'Secure role-based clinical record platform',
    t.cyanBright,
    t.cyan,
    t.pillCyan,
    'meshCyan',
    'ffGrad',
    [
      { icon: 'sense', title: 'Real-Time JWT Revocation', desc: 'Checks DB isActive() per request — deactivated users revoked live' },
      { icon: 'shield', title: 'IDOR & Role Isolation', desc: 'Ownership + active assignment checks; Admin blocked via @PreAuthorize' },
      { icon: 'bolt', title: 'Atomic Audit Trails', desc: 'Record, audit snapshot, notify & timeline in one @Transactional' },
      { icon: 'globe', title: 'Role-Specific Portals', desc: 'Patient, Doctor & Admin flows powered by React 18 + TanStack Query' },
    ],
    'STACK  ·  Java 21 · Spring Boot 3.2.5 · Spring Security 6 · PostgreSQL 15 · Flyway 10 · Tailwind',
    false
  )}
</svg>`;
}

// ---------------------------------------------------------------------------
// 7. CLICKABLE SPIDER-TECH ACTION BUTTONS (5 × 176 × 44 — replaces tiny shields.io!)
// ---------------------------------------------------------------------------
function renderActionButton(tn, t, cfg) {
  const W = 176;
  const H = 44;
  const cut = 9;
  const pts = `${cut},1 ${W - cut},1 ${W - 1},${H / 2} ${W - cut},${H - 1} ${cut},${H - 1} 1,${H / 2}`;
  const innerPts = `${cut + 1.5},3.5 ${W - cut - 1.5},3.5 ${W - 3.5},${H / 2} ${W - cut - 1.5},${H - 3.5} ${cut + 1.5},${H - 3.5} 3.5,${H / 2}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.title)} — ${esc(cfg.sub)}">
  <defs>
    <linearGradient id="bg-${cfg.id}-${tn}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.cardAlt}" />
      <stop offset="100%" stop-color="${t.card}" />
    </linearGradient>
    <radialGradient id="glow-${cfg.id}-${tn}" cx="20%" cy="50%" r="65%">
      <stop offset="0%" stop-color="${cfg.accent}" stop-opacity="${tn === 'dark' ? '0.26' : '0.13'}" />
      <stop offset="100%" stop-color="${cfg.accent}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <polygon points="${pts}" fill="url(#bg-${cfg.id}-${tn})" stroke="${cfg.accent}" stroke-opacity="0.72" stroke-width="1.3" />
  <polygon points="${pts}" fill="url(#glow-${cfg.id}-${tn})" />
  <polygon points="${innerPts}" fill="none" stroke="${t.borderHighlight}" stroke-opacity="${tn === 'dark' ? '0.10' : '0.55'}" stroke-width="0.7" />
  <circle cx="1" cy="${H / 2}" r="1.6" fill="${cfg.accent}" />
  <circle cx="${W - 1}" cy="${H / 2}" r="1.6" fill="${cfg.accent}" />
  ${icon(cfg.icon, 19, 13, 18, cfg.accent, 2)}
  <text x="45" y="20" font-family="${FONT_SANS}" font-size="12.5" font-weight="800" fill="${t.text}">${esc(cfg.title)}</text>
  <text x="45" y="34" font-family="${FONT_MONO}" font-size="8.6" font-weight="700" letter-spacing="0.06em" fill="${cfg.pillColor}">${esc(cfg.sub)}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 8. BESPOKE TECH STACK MATRIX (920 x 192 — replaces broken skillicons.dev!)
// ---------------------------------------------------------------------------
function renderTechStack(tn, t) {
  const W = 920;
  const H = 192;
  const padX = 16;
  const cW = W - padX * 2;
  const rows = [
    { label: 'BACKEND & AUTH', accent: t.goldBright, txt: t.pillGold, items: ['Java 21', 'Spring Boot 3', 'Spring Security 6', 'JPA / Hibernate', 'JWT', 'REST APIs', 'Node.js'] },
    { label: 'FRONTEND', accent: t.cyanBright, txt: t.pillCyan, items: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Axios', 'JavaScript'] },
    { label: 'DATA & DEVOPS', accent: t.redBright, txt: t.pillRed, items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Flyway', 'Docker', 'Compose', 'Maven', 'Git', 'Postman'] },
    { label: 'TESTING & CORE', accent: t.pearlPure, txt: t.pillPearl, items: ['JUnit 5', 'Mockito', 'MockMvc', 'DSA', 'OOP', 'DBMS', 'Operating Systems', 'Networks'] },
  ];

  const rowsSvg = rows
    .map((row, rIdx) => {
      const ry = 54 + rIdx * 32;
      let cx = padX + 148;
      const tags = row.items
        .map((item) => {
          const w = item.length * 6.0 + 22;
          const tag = spiderTag(cx, ry - 11, w, 22, item, row.accent, row.txt, t, { fill: t.inset, fillOp: '0.92', strokeOp: '0.45', fontSize: 8.6, fontWeight: 600 });
          cx += w + 8;
          return tag;
        })
        .join('');
      return `
      <line x1="${padX + 20}" y1="${ry}" x2="${padX + 26}" y2="${ry}" stroke="${row.accent}" stroke-width="2" />
      <text x="${padX + 32}" y="${ry + 3.5}" font-family="${FONT_MONO}" font-size="9" font-weight="700" letter-spacing="0.07em" fill="${row.accent}">${esc(row.label)}</text>
      ${tags}`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ts-t ts-d">
  <title id="ts-t">Technical Stack Matrix</title>
  <desc id="ts-d">Full backend, frontend, database, DevOps, testing, and CS fundamentals stack rendered as Spider-Tech HUD tags.</desc>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  ${cardFrame(padX, 12, cW, H - 24, 16, tn, t, `
    <rect x="${padX}" y="12" width="${cW}" height="${H - 24}" fill="url(#ffHex-${tn})" opacity="0.55" />
    ${radialWeb(padX + cW, 12, 118, t.silk, tn === 'dark' ? '0.24' : '0.22', 'tr')}
    ${radialWeb(padX, H - 12, 86, t.silk, tn === 'dark' ? '0.18' : '0.18', 'bl')}
    <rect x="${padX}" y="12" width="${cW}" height="3" fill="url(#classicGrad-${tn})" />
  `)}
  <text x="${padX + 22}" y="35" font-family="${FONT_MONO}" font-size="10" font-weight="700" letter-spacing="0.11em" fill="${t.text}">TECHNICAL ARSENAL</text>
  <text x="${padX + cW - 22}" y="35" text-anchor="end" font-family="${FONT_MONO}" font-size="8.8" fill="${t.subtle}">ZERO EXTERNAL ICON CDN · ALWAYS SHARP</text>
  ${rowsSvg}
</svg>`;
}

// ---------------------------------------------------------------------------
// 9. SPIDER-VERSE FOOTER BAR (920 x 72 — replaces raw markdown <sub> asterisks!)
// ---------------------------------------------------------------------------
function renderFooter(tn, t, model) {
  const W = 920;
  const H = 72;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ft-t ft-d">
  <title id="ft-t">Profile Footer — Auto-Sync Status</title>
  <desc id="ft-d">Auto-synced from GitHub GraphQL. Theme: Spider-Verse Edition. Last updated ${esc(model.updatedLabel)} UTC.</desc>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="${t.canvas}" stroke="${t.border}" />
  ${radialWeb(0, H, 68, t.silk, tn === 'dark' ? '0.22' : '0.20', 'bl')}
  ${radialWeb(W, H, 68, t.silk, tn === 'dark' ? '0.22' : '0.20', 'br')}
  <line x1="28" y1="22" x2="${W - 28}" y2="22" stroke="${t.silk}" stroke-width="6.5" stroke-opacity="${tn === 'dark' ? '0.16' : '0.12'}" stroke-linecap="round" />
  <line x1="28" y1="22" x2="${W - 28}" y2="22" stroke="${t.silk}" stroke-width="2.6" stroke-opacity="${tn === 'dark' ? '0.90' : '0.82'}" stroke-linecap="round" />
  <g transform="translate(${W / 2}, 22)">
    <circle cx="0" cy="0" r="10" fill="${t.canvas}" stroke="${t.goldBright}" stroke-opacity="0.55" stroke-width="1" />
    ${spiderSprite(t, 0.56)}
  </g>
  <text x="32" y="50" font-family="${FONT_MONO}" font-size="9.5" fill="${t.muted}">AUTO-SYNCED VIA <tspan fill="${t.text}" font-weight="700">GITHUB GRAPHQL</tspan> · EVERY 6H</text>
  <text x="${W / 2}" y="50" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-style="italic" fill="${t.subtle}">“Anyone can wear the mask.”</text>
  <text x="${W - 32}" y="50" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.muted}">UPDATED <tspan fill="${t.goldBright}" font-weight="700">${esc(model.updatedLabel.toUpperCase())} UTC</tspan></text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 10. UNIFIED PROJECT HUB CARDS (ONE complete card per project — ZERO duplication!)
//     Combines: Header + Live Tag + Animated Architecture Flow + 4-Quadrant Blueprint
//               + Chamfered Tech Tags + Live Repo Stats ALL INSIDE ONE GROUP!
// ---------------------------------------------------------------------------
function renderUnifiedProject(tn, t, spec, repoData) {
  const W = 920;
  const H = 372;
  const cX = 16;
  const cW = W - cX * 2; // 888
  const cY = 12;
  const cH = H - 24; // 348
  const stageX = cX + 20;
  const stageW = cW - 40; // 848
  const nY = cY + 66;
  const nH = 58;
  const qGap = 12;
  const qW = (cW - 40 - qGap * 3) / 4; // 203
  const qY = cY + 190;
  const qH = 92;

  const nodesSvg = spec.nodes
    .map((n, i) => {
      const nx = stageX + 16 + i * 210;
      const nw = 186;
      return wideNode(nx, nY, nw, nH, n.title, n.sub, n.icon, n.accent, t);
    })
    .join('\n');

  const packetsSvg = [
    fastPacket(`M ${stageX + 202} ${nY + 29} L ${stageX + 226} ${nY + 29}`, spec.packets[0], 1.25, 0),
    fastPacket(`M ${stageX + 412} ${nY + 29} L ${stageX + 436} ${nY + 29}`, spec.packets[1], 1.25, 0.35),
    fastPacket(`M ${stageX + 622} ${nY + 29} L ${stageX + 646} ${nY + 29}`, spec.packets[2], 1.25, 0.7),
  ].join('\n');

  const blueprintSvg = spec.blueprints
    .map((bp, i) => {
      const bx = cX + 20 + i * (qW + qGap);
      return `<rect x="${bx.toFixed(1)}" y="${qY}" width="${qW.toFixed(1)}" height="${qH}" rx="11" fill="${t.inset}" stroke="${spec.accent}" stroke-opacity="0.30" />
      <rect x="${bx.toFixed(1)}" y="${qY}" width="${qW.toFixed(1)}" height="2.5" rx="1.25" fill="${spec.accent}" opacity="0.85" />
      ${icon(bp.icon, bx + 13, qY + 14, 16, spec.accent, 1.9)}
      <text x="${bx + 36}" y="${qY + 26}" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="${t.text}">${esc(bp.title)}</text>
      ${wrapText(bp.desc, 29, 2).map((ln, li) => `<text x="${bx + 13}" y="${qY + 50 + li * 16}" font-family="${FONT_MONO}" font-size="9.0" fill="${t.muted}">${esc(ln)}</text>`).join('')}`;
    })
    .join('\n');

  let tx = cX + 22;
  const tagSvg = spec.tags
    .map((lbl) => {
      const pw = lbl.length * 6.5 + 24;
      const out = spiderTag(tx, cY + 301, pw, 22, lbl, spec.accent, spec.pillText, t, { fontSize: 8.7, fontWeight: 600 });
      tx += pw + 10;
      return out;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="up-${spec.id}-t up-${spec.id}-d">
  <title id="up-${spec.id}-t">${esc(spec.name)} — Unified Project Hub</title>
  <desc id="up-${spec.id}-d">${esc(spec.subtitle)}. Includes live architecture flow and core engineering blueprints in one card.</desc>
  <style>@media (prefers-reduced-motion: reduce) { .sv-pkt { display: none; } }</style>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  ${cardFrame(cX, cY, cW, cH, 16, tn, t, `
    <rect x="${cX}" y="${cY}" width="${cW}" height="${cH}" fill="url(#${spec.mesh}-${tn})" opacity="0.50" />
    ${spec.hexBg ? `<rect x="${cX}" y="${cY}" width="${cW}" height="${cH}" fill="url(#ffHex-${tn})" opacity="0.72" />` : ''}
    ${radialWeb(cX + cW, cY, 138, t.silk, tn === 'dark' ? '0.24' : '0.22', 'tr')}
    ${radialWeb(cX, cY + cH, 86, t.silk, tn === 'dark' ? '0.18' : '0.18', 'bl')}
    <rect x="${cX}" y="${cY}" width="${cW}" height="3.5" fill="url(#${spec.topGrad}-${tn})" />
  `)}

  <text x="${cX + 24}" y="${cY + 34}" font-family="${FONT_SANS}" font-size="22" font-weight="800" fill="${t.text}">${esc(spec.name)}</text>
  <text x="${cX + spec.subX}" y="${cY + 32}" font-family="${FONT_SANS}" font-size="12.8" fill="${t.muted}">${esc(spec.subtitle)}</text>
  ${spiderTag(cX + cW - 128, cY + 15, 104, 24, 'LIVE DEMO', spec.accent, spec.pillText, t, { fill: spec.soft, dot: true, textX: cX + cW - 102, textAnchor: 'start', fontSize: 9.0 })}

  <!-- Architecture Pipeline Stage -->
  <rect x="${stageX}" y="${cY + 50}" width="${stageW}" height="122" rx="12" fill="${t.inset}" stroke="${t.border}" />
  <text x="${stageX + 16}" y="${cY + 62}" font-family="${FONT_MONO}" font-size="7.8" font-weight="700" letter-spacing="0.09em" fill="${t.subtle}">ARCHITECTURE FLOW</text>
  ${packetsSvg}
  ${nodesSvg}

  <!-- 4-Quadrant Blueprint Decisions (unified inside the same card!) -->
  ${blueprintSvg}

  <!-- Footer Tags & Live Stats -->
  <line x1="${cX + 22}" y1="${cY + 292}" x2="${cX + cW - 22}" y2="${cY + 292}" stroke="${t.border}" opacity="0.7" />
  ${tagSvg}
  <circle cx="${cX + cW - 224}" cy="${cY + 312}" r="4.5" fill="#b07219" />
  <text x="${cX + cW - 213}" y="${cY + 316}" font-family="${FONT_MONO}" font-size="10.6" fill="${t.text}">Java</text>
  ${icon('star', cX + cW - 170, cY + 305, 13, t.muted, 2)}
  <text x="${cX + cW - 154}" y="${cY + 316}" font-family="${FONT_MONO}" font-size="10.6" fill="${t.muted}">${repoData.stargazerCount}</text>
  ${icon('fork', cX + cW - 134, cY + 305, 13, t.muted, 2)}
  <text x="${cX + cW - 118}" y="${cY + 316}" font-family="${FONT_MONO}" font-size="10.6" fill="${t.muted}">${repoData.forkCount}</text>
  <text x="${cX + cW - 24}" y="${cY + 316}" text-anchor="end" font-family="${FONT_MONO}" font-size="10" fill="${t.subtle}">Updated ${esc(formatMonthYear(repoData.pushedAt))}</text>
</svg>`;
}

export function renderSpiderVerseTheme(model) {
  const cp = model.competitive;
  const byName = new Map(model.publicNonForkRepos.map((r) => [r.name.toLowerCase(), r]));
  const agData = byName.get('agiletrack') || { stargazerCount: 1, forkCount: 1, pushedAt: '2026-10-10T00:00:00Z' };
  const mvData = byName.get('medvault') || { stargazerCount: 1, forkCount: 0, pushedAt: '2026-10-10T00:00:00Z' };

  const actionButtons = [
    { id: 'linkedin', title: 'LinkedIn', sub: 'CONNECT', icon: 'globe', accent: '#3B82F6', pillColor: '#93C5FD' },
    { id: 'github', title: 'Repositories', sub: `${model.publicRepoCount} PUBLIC`, icon: 'code', accent: '#E2E8F0', pillColor: '#CBD5E1' },
    { id: 'leetcode', title: 'LeetCode', sub: `${cp.leetcode.rating} RATING`, icon: 'award', accent: '#F59E0B', pillColor: '#FDE68A' },
    { id: 'agiletrack', title: 'AgileTrack', sub: 'LIVE DEMO ↗', icon: 'layers', accent: '#EF4444', pillColor: '#FCA5A5' },
    { id: 'medvault', title: 'MedVault', sub: 'LIVE DEMO ↗', icon: 'shield', accent: '#22D3EE', pillColor: '#67E8F9' },
  ];
  const lightButtons = [
    { ...actionButtons[0], accent: '#1D4ED8', pillColor: '#1E40AF' },
    { ...actionButtons[1], accent: '#0F172A', pillColor: '#334155' },
    { ...actionButtons[2], accent: '#D97706', pillColor: '#92400E' },
    { ...actionButtons[3], accent: '#DC2626', pillColor: '#991B1B' },
    { ...actionButtons[4], accent: '#0284C7', pillColor: '#075985' },
  ];

  const files = {};
  for (const tn of ['dark', 'light']) {
    const t = SV_THEMES[tn];
    const agSpec = {
      id: 'agiletrack',
      name: 'AgileTrack',
      subX: 148,
      subtitle: 'Multi-tenant workspace, dependency & release-readiness platform',
      accent: t.goldBright,
      soft: t.gold,
      pillText: t.pillGold,
      mesh: 'meshGold',
      topGrad: 'ironGrad',
      hexBg: false,
      packets: [t.redBright, t.goldBright, t.cyanBright],
      nodes: [
        { title: 'React + TS', sub: 'Vite SPA · Protected UI', icon: 'web', accent: t.redBright },
        { title: 'Spring Boot API', sub: 'Workspace-scoped RBAC', icon: 'server', accent: t.goldBright },
        { title: 'BFS & Readiness', sub: 'Cycle check · Release gate', icon: 'layers', accent: t.goldBright },
        { title: 'PostgreSQL', sub: '@Version → HTTP 409', icon: 'db', accent: t.cyanBright },
      ],
      blueprints: [
        { icon: 'shield', title: 'Workspace RBAC', desc: 'Blocks cross-tenant reads & VIEWER edits' },
        { icon: 'layers', title: 'BFS Cycle Guard', desc: 'Rejects circular task dependencies' },
        { icon: 'check', title: 'Release Gate', desc: 'Blocks RELEASED unless READY' },
        { icon: 'db', title: 'Optimistic Lock', desc: '@Version → HTTP 409 + Flyway' },
      ],
      tags: ['Spring Boot', 'RBAC', 'BFS Graph', 'Optimistic Lock', 'Flyway', 'Docker'],
    };

    const mvSpec = {
      id: 'medvault',
      name: 'MedVault',
      subX: 138,
      subtitle: 'Role-based clinical records, real-time JWT revocation & audit trail',
      accent: t.cyanBright,
      soft: t.cyan,
      pillText: t.pillCyan,
      mesh: 'meshCyan',
      topGrad: 'ffGrad',
      hexBg: true,
      packets: [t.pearlPure, t.cyanBright, t.blueBright],
      nodes: [
        { title: 'React 18 + Query', sub: 'Role-specific portals', icon: 'globe', accent: t.pearlPure },
        { title: 'JWT Auth Filter', sub: 'DB isActive() check', icon: 'sense', accent: t.cyanBright },
        { title: 'IDOR & Tx Layer', sub: 'Ownership · Atomic audit', icon: 'shield', accent: t.blueBright },
        { title: 'PostgreSQL 15', sub: 'Flyway 10 · Audit log', icon: 'db', accent: t.pearlPure },
      ],
      blueprints: [
        { icon: 'sense', title: 'Live JWT Revoke', desc: 'Checks DB isActive() every request' },
        { icon: 'shield', title: 'IDOR Isolation', desc: 'Assigned only · Admin barred' },
        { icon: 'bolt', title: 'Atomic Audits', desc: 'Single @Transactional boundary' },
        { icon: 'globe', title: 'Role Portals', desc: 'Patient, Doctor & Admin UI' },
      ],
      tags: ['Java 21', 'Spring Sec 6', 'JWT Revoke', 'IDOR Guard', 'Tailwind', 'Docker'],
    };

    files[`bento-hero-${tn}.svg`] = renderHero(tn, t, model);
    files[`snake-${tn}.svg`] = renderSpiderPrey(tn, t, model);
    files[`project-agiletrack-${tn}.svg`] = renderUnifiedProject(tn, t, agSpec, agData);
    files[`project-medvault-${tn}.svg`] = renderUnifiedProject(tn, t, mvSpec, mvData);
    files[`projects-bento-${tn}.svg`] = renderProjects(tn, t, model);
    files[`experience-bento-${tn}.svg`] = renderExperience(tn, t, model);
    files[`tech-stack-${tn}.svg`] = renderTechStack(tn, t);
    files[`footer-${tn}.svg`] = renderFooter(tn, t, model);
    const btns = tn === 'dark' ? actionButtons : lightButtons;
    for (const btn of btns) {
      files[`btn-${btn.id}-${tn}.svg`] = renderActionButton(tn, t, btn);
    }
    // Clean source-link compact buttons for each unified project card
    files[`btn-agiletrack-src-${tn}.svg`] = renderActionButton(tn, t, {
      id: 'ag-src', title: 'View Source', sub: 'AGILETRACK · GIT ↗', icon: 'code',
      accent: tn === 'dark' ? '#FCD34D' : '#B45309', pillColor: tn === 'dark' ? '#FDE68A' : '#92400E',
    });
    files[`btn-medvault-src-${tn}.svg`] = renderActionButton(tn, t, {
      id: 'mv-src', title: 'View Source', sub: 'MEDVAULT · GIT ↗', icon: 'code',
      accent: tn === 'dark' ? '#60A5FA' : '#1D4ED8', pillColor: tn === 'dark' ? '#93C5FD' : '#1E40AF',
    });
  }
  return files;
}
