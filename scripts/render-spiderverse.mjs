// Original Spider-Verse Suit-Inspired Theme
// Variants: Classic Red/Blue · Iron Spider (Red/Gold) · Future Foundation (Pearl/Obsidian)
//           Amazing (Cobalt/Crimson) · Spider-Man 2099 (Neon Cyan/Crimson) · Stealth (Bio-Cyan)
// Zero copyrighted logos/faces — pure original geometric webs, silk physics & suit palettes.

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
    // Classic Red & Blue
    red: '#EF4444',
    redDeep: '#B91C1C',
    redBright: '#FB7185',
    blue: '#2563EB',
    blueBright: '#60A5FA',
    // Iron Spider (Red & Molten Gold)
    gold: '#F59E0B',
    goldBright: '#FCD34D',
    // Future Foundation (Stealth Pearl & Obsidian)
    pearl: '#E2E8F0',
    pearlPure: '#F8FAFC',
    stealth: '#1E293B',
    // 2099 / Bio-Electric Cyan
    cyan: '#06B6D4',
    cyanBright: '#22D3EE',
    silk: '#E2E8F0',
    silkGlow: '#67E8F9',
    // Pills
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
    silkGlow: '#0284C7',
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

// Corner radial spider-web canopy (quadrant: 'tr', 'tl', 'br', 'bl')
function radialWeb(cx, cy, maxR, stroke, opacity, quad = 'tr') {
  const baseAngles = {
    tr: [185, 204, 223, 242, 261],
    tl: [95, 114, 133, 152, 171],
    bl: [5, 24, 43, 62, 81],
    br: [275, 294, 313, 332, 351],
  }[quad];
  let out = '';
  for (const a of baseAngles) {
    const p = polar(cx, cy, maxR, a);
    out += `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${stroke}" stroke-width="0.9" stroke-opacity="${opacity}" />`;
  }
  for (const frac of [0.26, 0.48, 0.70, 0.92]) {
    const r = maxR * frac;
    let d = '';
    baseAngles.forEach((a, i) => {
      const p = polar(cx, cy, r, a);
      const mid = polar(cx, cy, r * 0.87, a - 9.5);
      d += i === 0
        ? `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
        : ` Q ${mid.x.toFixed(1)} ${mid.y.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    });
    out += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="0.8" stroke-opacity="${opacity}" />`;
  }
  return out;
}

// Minimalist articulated geometric spider (zero copyrighted mark — sleek tech silhouette)
function spiderSprite(t, scale = 1) {
  return `<g transform="scale(${scale})">
    <!-- 8 articulated Iron-Spider-inspired legs -->
    <g fill="none" stroke="${t.spiderAccent}" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" class="spider-legs">
      <path d="M -2 -3 L -9 -9 L -15 -5" />
      <path d="M -3 -1 L -12 -4 L -16 1" />
      <path d="M -3 1 L -11 5 L -14 10" />
      <path d="M -2 3 L -7 9 L -9 14" />
      <path d="M 2 -3 L 9 -9 L 15 -5" />
      <path d="M 3 -1 L 12 -4 L 16 1" />
      <path d="M 3 1 L 11 5 L 14 10" />
      <path d="M 2 3 L 7 9 L 9 14" />
    </g>
    <!-- Sleek armor body -->
    <ellipse cx="0" cy="-3.5" rx="4.6" ry="5.6" fill="${t.spiderBody}" stroke="${t.spiderAccent}" stroke-width="0.9" />
    <circle cx="0" cy="4" r="3.4" fill="${t.card}" stroke="${t.spiderAccent}" stroke-width="0.9" />
    <!-- Expressive glowing eyes -->
    <path d="M -2.3 3.2 L -0.7 4.7 L -2.3 5.2 Z" fill="${t.spiderEye}" />
    <path d="M 2.3 3.2 L 0.7 4.7 L 2.3 5.2 Z" fill="${t.spiderEye}" />
    <!-- Tiny golden emblem dot -->
    <circle cx="0" cy="-3.5" r="1.4" fill="${t.spiderAccent}" />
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
    @keyframes spinFast { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes sensePing { 0% { opacity: 0.9; transform: scale(0.75); } 100% { opacity: 0; transform: scale(1.9); } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.42; } }
    @keyframes lineDraw { from { stroke-dashoffset: 620; } to { stroke-dashoffset: 0; } }
    .spin-hud { transform-box: fill-box; transform-origin: center; animation: spinFast 14s linear infinite; }
    .sense-ring { transform-box: fill-box; transform-origin: center; animation: sensePing 1.9s cubic-bezier(0.2, 0.8, 0.4, 1) infinite; }
    .pulse { animation: pulse 1.9s ease-in-out infinite; }
    .spark-anim { stroke-dasharray: 620; animation: lineDraw 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    @media (prefers-reduced-motion: reduce) {
      .spin-hud, .sense-ring, .pulse, .spark-anim { animation: none !important; }
      .spark-anim { stroke-dashoffset: 0 !important; }
      .sense-ring { opacity: 0.35 !important; }
    }`;
}

function cardFrame(x, y, w, h, rx, tn, t, inner = '') {
  return `
  <clipPath id="sc-${x}-${y}-${w}-${tn}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" /></clipPath>
  <g clip-path="url(#sc-${x}-${y}-${w}-${tn})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sheen-${tn})" />
    ${inner}
  </g>
  <rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="${rx}" fill="none" stroke="url(#glass-${tn})" stroke-width="1" />`;
}

// ---------------------------------------------------------------------------
// 1. SPIDER-VERSE SUIT BENTO HERO (920 x 462)
// ---------------------------------------------------------------------------
function renderHero(tn, t, model) {
  const W = 920;
  const H = 462;
  const hero = { x: 16, y: 16, w: 560, h: 196 };
  const iron = { x: 592, y: 16, w: 312, h: 196 };
  const ff = { x: 16, y: 228, w: 268, h: 218 };
  const amazing = { x: 300, y: 228, w: 320, h: 218 };
  const s2099 = { x: 636, y: 228, w: 268, h: 218 };

  // Iron Spider Core + 4 subtle articulated mechanical waldo arcs
  const rcx = iron.x + 88;
  const rcy = iron.y + 110;
  let coreSegs = '';
  for (let i = 0; i < 8; i++) {
    const s = i * 45 + 6;
    const lit = i < Math.max(3, Math.round(Math.min(1, model.totalContributions / 450) * 8));
    coreSegs += `<path d="${arcPath(rcx, rcy, 54, s, s + 33)}" fill="none" stroke="${lit ? (i % 2 === 0 ? t.goldBright : t.redBright) : t.inset}" stroke-width="8" />`;
  }
  const streakEnd = 360 * Math.min(1, Math.max(0.2, model.streaks.longest / 30));
  const waldos = `
    <path d="M ${iron.x + 16} ${iron.y + 62} Q ${iron.x + 36} ${iron.y + 42} ${rcx - 42} ${rcy - 42}" fill="none" stroke="${t.goldBright}" stroke-width="2" stroke-opacity="0.45" stroke-linecap="round" />
    <path d="M ${iron.x + 16} ${iron.y + 158} Q ${iron.x + 36} ${iron.y + 174} ${rcx - 42} ${rcy + 42}" fill="none" stroke="${t.goldBright}" stroke-width="2" stroke-opacity="0.45" stroke-linecap="round" />`;

  // Future Foundation Donut
  const dcx = ff.x + 76;
  const dcy = ff.y + 125;
  const langs = model.topLanguages.slice(0, 4);
  const totPct = langs.reduce((a, l) => a + l.pct, 0) || 100;
  let curA = 0;
  const ffColors = [t.pearl, t.cyanBright, t.red, t.goldBright];
  const donutArcs = langs
    .map((l, idx) => {
      const c = idx === 0 ? t.pearlPure : l.color || ffColors[idx % ffColors.length];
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

  // Amazing Spider-Man Web-Swing Velocity
  const weekly = model.weeks.slice(-26).map((w) => (w.contributionDays || []).reduce((s, d) => s + d.contributionCount, 0));
  const peak = Math.max(0, ...weekly);
  const peakIdx = weekly.indexOf(peak);
  const { line, area, pts } = smoothAreaPaths(weekly, amazing.x + 18, amazing.y + 74, amazing.w - 36, 82);
  const peakPt = pts[peakIdx] || { x: amazing.x + 160, y: amazing.y + 100 };

  // Spider-Man 2099 Power Rank
  const cp = model.competitive;
  const barW = s2099.w - 40;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="svh-t svh-d">
  <title id="svh-t">${esc(model.config.displayName)} — Spider-Verse Suit Edition</title>
  <desc id="svh-d">With great power comes great responsibility. Original Spider-Verse suit-inspired developer dashboard spanning Classic Red/Blue, Iron Spider, Future Foundation, Amazing, and 2099 themes.</desc>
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

  <!-- CARD A: CLASSIC SPIDER-MAN IDENTITY + MOTTO -->
  ${cardFrame(
    hero.x, hero.y, hero.w, hero.h, 16, tn, t,
    `<rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#meshRed-${tn})" />
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#meshBlue-${tn})" />
     ${radialWeb(hero.x + hero.w, hero.y, 178, t.silk, tn === 'dark' ? '0.16' : '0.20', 'tr')}
     ${radialWeb(hero.x, hero.y + hero.h, 108, t.blueBright, tn === 'dark' ? '0.12' : '0.14', 'bl')}
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="3.5" fill="url(#classicGrad-${tn})" />`
  )}
  <!-- Spider-sense arcs beside handle -->
  <text x="${hero.x + 28}" y="${hero.y + 34}" font-family="${FONT_MONO}" font-size="9.8" font-weight="700" letter-spacing="0.11em" fill="${t.redBright}">CLASSIC SUIT  <tspan fill="${t.blueBright}">·</tspan>  0-YUVRAJSINGH</text>
  <g transform="translate(${hero.x + hero.w - 166}, ${hero.y + 18})">
    <rect width="142" height="23" rx="11.5" fill="${t.red}" fill-opacity="${t.badgeBgOp}" stroke="${t.redBright}" stroke-opacity="${t.badgeStrokeOp}" />
    <circle cx="15" cy="11.5" r="3.5" fill="${t.redBright}" class="sense-ring" />
    <circle cx="15" cy="11.5" r="3.5" fill="${t.goldBright}" class="pulse" />
    <text x="26" y="15" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" letter-spacing="0.06em" fill="${t.pillRed}">${esc(model.config.statusLabel)}</text>
  </g>

  <text x="${hero.x + 26}" y="${hero.y + 88}" font-family="${FONT_SANS}" font-size="47" font-weight="800" letter-spacing="-0.03em" fill="url(#svName-${tn})">${esc(model.config.displayName)}</text>
  <text x="${hero.x + 28}" y="${hero.y + 114}" font-family="${FONT_SANS}" font-size="15.2" font-weight="600" fill="${t.sub}">${esc(model.config.role)}  <tspan fill="${t.redBright}">·</tspan>  ${esc(model.config.stackLine)}</text>

  <!-- Spider-Man Motto (editorial italic accent) -->
  <line x1="${hero.x + 28}" y1="${hero.y + 127}" x2="${hero.x + 31}" y2="${hero.y + 143}" stroke="${t.redBright}" stroke-width="2.5" stroke-linecap="round" />
  <text x="${hero.x + 39}" y="${hero.y + 139.5}" font-family="${FONT_SANS}" font-size="12" font-style="italic" fill="${t.sub}">“With great power comes great responsibility.”</text>

  <!-- Pills row (strictly non-overlapping) -->
  <rect x="${hero.x + 28}" y="${hero.y + 157}" width="108" height="22" rx="11" fill="${t.inset}" stroke="${t.border}" />
  ${icon('pin', hero.x + 36, hero.y + 162, 12, t.redBright, 2)}
  <text x="${hero.x + 51}" y="${hero.y + 171.5}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.sub}">${esc(model.config.location)}</text>

  <rect x="${hero.x + 143}" y="${hero.y + 157}" width="94" height="22" rx="11" fill="${t.inset}" stroke="${t.border}" />
  ${icon('grad', hero.x + 151, hero.y + 162, 12, t.goldBright, 2)}
  <text x="${hero.x + 166}" y="${hero.y + 171.5}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.sub}">AKGEC · CS</text>

  <rect x="${hero.x + 244}" y="${hero.y + 157}" width="140" height="22" rx="11" fill="${t.blue}" fill-opacity="${t.badgeBgOp}" stroke="${t.blueBright}" stroke-opacity="${t.badgeStrokeOp}" />
  ${icon('award', hero.x + 252, hero.y + 162, 12, t.blueBright, 2)}
  <text x="${hero.x + 267}" y="${hero.y + 171.5}" font-family="${FONT_MONO}" font-size="9.2" font-weight="600" fill="${t.pillBlue}">GATE 2026 Qualified</text>

  <text x="${hero.x + hero.w - 20}" y="${hero.y + 171.5}" text-anchor="end" font-family="${FONT_MONO}" font-size="7.4" letter-spacing="0.03em" fill="${t.subtle}">SPIDER-VERSE EDITION</text>

  <!-- CARD B: IRON SPIDER (RED & GOLD) CORE -->
  ${cardFrame(
    iron.x, iron.y, iron.w, iron.h, 16, tn, t,
    `<rect x="${iron.x}" y="${iron.y}" width="${iron.w}" height="${iron.h}" fill="url(#meshGold-${tn})" />
     <rect x="${iron.x}" y="${iron.y}" width="${iron.w}" height="${iron.h}" fill="url(#meshRed-${tn})" opacity="0.55" />
     ${waldos}
     <rect x="${iron.x}" y="${iron.y}" width="${iron.w}" height="3.5" fill="url(#ironGrad-${tn})" />`
  )}
  <text x="${iron.x + 20}" y="${iron.y + 30}" font-family="${FONT_MONO}" font-size="9.6" font-weight="700" letter-spacing="0.1em" fill="${t.goldBright}">IRON SPIDER CORE</text>
  <text x="${iron.x + iron.w - 20}" y="${iron.y + 30}" text-anchor="end" font-family="${FONT_MONO}" font-size="8.8" fill="${t.redBright}">RED &amp; GOLD</text>

  <circle cx="${rcx}" cy="${rcy}" r="66" fill="none" stroke="${t.goldBright}" stroke-opacity="0.30" stroke-width="1" stroke-dasharray="5 5" class="spin-hud" />
  <circle cx="${rcx}" cy="${rcy}" r="54" fill="none" stroke="${t.inset}" stroke-width="8" />
  ${coreSegs}
  <circle cx="${rcx}" cy="${rcy}" r="41" fill="none" stroke="${t.inset}" stroke-width="5.5" />
  <path d="${arcPath(rcx, rcy, 41, 0, streakEnd)}" fill="none" stroke="${t.cyanBright}" stroke-width="5.5" stroke-linecap="round" />
  <circle cx="${rcx}" cy="${rcy}" r="33" fill="${t.red}" fill-opacity="0.12" stroke="${t.goldBright}" stroke-opacity="0.40" stroke-width="1" />
  <text x="${rcx}" y="${rcy + 5}" text-anchor="middle" font-family="${FONT_SANS}" font-size="22" font-weight="800" fill="${t.text}">${model.totalContributions}</text>
  <text x="${rcx}" y="${rcy + 19}" text-anchor="middle" font-family="${FONT_MONO}" font-size="7.5" font-weight="700" letter-spacing="0.06em" fill="${t.goldBright}">CONTRIBUTIONS</text>

  <text x="${iron.x + 174}" y="${iron.y + 72}" font-family="${FONT_MONO}" font-size="8.8" letter-spacing="0.07em" fill="${t.subtle}">LONGEST STREAK</text>
  <text x="${iron.x + 174}" y="${iron.y + 90}" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="${t.goldBright}">${model.streaks.longest} days</text>
  <text x="${iron.x + 174}" y="${iron.y + 115}" font-family="${FONT_MONO}" font-size="8.8" letter-spacing="0.07em" fill="${t.subtle}">ACTIVE DAYS</text>
  <text x="${iron.x + 174}" y="${iron.y + 133}" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="${t.text}">${model.streaks.activeDays}</text>
  <text x="${iron.x + 174}" y="${iron.y + 157}" font-family="${FONT_MONO}" font-size="8.5" letter-spacing="0.05em" fill="${t.subtle}">REPOS · STARS · FORKS</text>
  <text x="${iron.x + 174}" y="${iron.y + 174}" font-family="${FONT_MONO}" font-size="12" font-weight="700" fill="${t.cyanBright}">${model.publicRepoCount} · ${model.totalStars} · ${model.totalForks}</text>

  <!-- CARD C: FUTURE FOUNDATION STEALTH STACK DONUT -->
  ${cardFrame(
    ff.x, ff.y, ff.w, ff.h, 16, tn, t,
    `<rect x="${ff.x}" y="${ff.y}" width="${ff.w}" height="${ff.h}" fill="url(#ffHex-${tn})" opacity="0.9" />
     <rect x="${ff.x}" y="${ff.y}" width="${ff.w}" height="3" fill="url(#ffGrad-${tn})" />`
  )}
  ${icon('hex', ff.x + 18, ff.y + 18, 15, t.pearlPure, 2)}
  <text x="${ff.x + 39}" y="${ff.y + 30}" font-family="${FONT_SANS}" font-size="12.6" font-weight="700" fill="${t.text}">Future Stack</text>
  <text x="${ff.x + ff.w - 18}" y="${ff.y + 30}" text-anchor="end" font-family="${FONT_MONO}" font-size="8.4" fill="${t.muted}">FOUNDATION</text>

  <polygon points="${hexPolygon(dcx, dcy, 62)}" fill="none" stroke="${t.pearl}" stroke-opacity="0.28" stroke-width="1" />
  <circle cx="${dcx}" cy="${dcy}" r="47" fill="none" stroke="${t.inset}" stroke-width="10.5" />
  ${donutArcs}
  <text x="${dcx}" y="${dcy + 2}" text-anchor="middle" font-family="${FONT_SANS}" font-size="19" font-weight="800" fill="${t.text}">${topLang.pct.toFixed(0)}%</text>
  <text x="${dcx}" y="${dcy + 16}" text-anchor="middle" font-family="${FONT_MONO}" font-size="8.4" font-weight="700" fill="${t.muted}">${esc(topLang.name.toUpperCase())}</text>
  ${langRows}

  <!-- CARD D: AMAZING SPIDER-MAN WEB-SWING VELOCITY -->
  ${cardFrame(
    amazing.x, amazing.y, amazing.w, amazing.h, 16, tn, t,
    `<rect x="${amazing.x}" y="${amazing.y}" width="${amazing.w}" height="${amazing.h}" fill="url(#meshBlue-${tn})" opacity="0.55" />
     ${radialWeb(amazing.x + amazing.w, amazing.y, 96, t.redBright, tn === 'dark' ? '0.18' : '0.14', 'tr')}
     <rect x="${amazing.x}" y="${amazing.y}" width="${amazing.w}" height="3" fill="url(#classicGrad-${tn})" />`
  )}
  ${icon('web', amazing.x + 18, amazing.y + 18, 15, t.redBright, 2)}
  <text x="${amazing.x + 39}" y="${amazing.y + 30}" font-family="${FONT_SANS}" font-size="12.6" font-weight="700" fill="${t.text}">Web Velocity</text>
  <rect x="${amazing.x + amazing.w - 102}" y="${amazing.y + 16}" width="82" height="20" rx="10" fill="${t.red}" fill-opacity="${t.badgeBgOp}" stroke="${t.redBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <text x="${amazing.x + amazing.w - 61}" y="${amazing.y + 29.5}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${t.pillRed}">Peak ${peak}/wk</text>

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

  <!-- CARD E: SPIDER-MAN 2099 POWER RANK -->
  ${cardFrame(
    s2099.x, s2099.y, s2099.w, s2099.h, 16, tn, t,
    `<rect x="${s2099.x}" y="${s2099.y}" width="${s2099.w}" height="${s2099.h}" fill="url(#meshCyan-${tn})" />
     <rect x="${s2099.x}" y="${s2099.y}" width="${s2099.w}" height="3" fill="url(#s2099Grad-${tn})" />`
  )}
  ${icon('sense', s2099.x + 18, s2099.y + 18, 15, t.cyanBright, 2)}
  <text x="${s2099.x + 39}" y="${s2099.y + 30}" font-family="${FONT_SANS}" font-size="12.6" font-weight="700" fill="${t.text}">Rank 2099</text>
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
// 2. SIGNATURE SHOWSTOPPER: SPIDER DRAGGING CONTRIBUTIONS ON WEBS LIKE PREY!
//    (Saved as snake-dark.svg / snake-light.svg so README works across all themes)
// ---------------------------------------------------------------------------
function renderSpiderPrey(tn, t, model) {
  const W = 920;
  const H = 208;
  const card = { x: 16, y: 12, w: 888, h: 184 };
  const nestX = card.x + 56;
  const nestY = card.y + 106;

  const weeks = model.weeks.slice(-53);
  const cols = weeks.length;
  const cell = 11.4;
  const step = 14.3;
  const gridX = card.x + 114;
  const gridY = card.y + 60;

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

  // Pick 3 real, well-spaced brightest contribution squares to hunt as "prey"!
  const byCount = [...activeCells].sort((a, b) => b.count - a.count);
  const prey = [];
  for (const cand of byCount) {
    if (prey.length >= 3) break;
    if (prey.every((p) => Math.abs(p.c - cand.c) >= 6)) prey.push(cand);
  }
  while (prey.length < 3 && activeCells.length > 0) {
    prey.push(activeCells[Math.min(activeCells.length - 1, prey.length)]);
  }
  if (prey.length === 0) {
    prey.push({ x: gridX + 200, y: gridY + 30, cx: gridX + 205.7, cy: gridY + 35.7, count: 5, lvl: 4 });
  }

  // Build sequential hunting keyframes across 12 seconds (3 × 4s hunts)
  const totalDur = prey.length * 4;
  const silkAnims = [];
  const preyAnims = [];
  const spX = [];
  const spY = [];
  const spKeyTimes = [];
  const spRot = [];

  prey.forEach((p, idx) => {
    const startT = idx * 4;
    const t0 = startT / totalDur;
    const tShoot = (startT + 0.55) / totalDur;
    const tArrive = (startT + 1.45) / totalDur;
    const tGrab = (startT + 1.85) / totalDur;
    const tReel = (startT + 3.45) / totalDur;
    const tEnd = Math.min(1, (startT + 3.98) / totalDur);

    const dx = p.cx - nestX;
    const dy = p.cy - nestY;
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    const angBack = ang + 180;

    // Spider position along dragline
    spKeyTimes.push(t0, tShoot, tArrive, tGrab, tReel, tEnd);
    spX.push(nestX, nestX, p.cx, p.cx, nestX + 12, nestX);
    spY.push(nestY, nestY, p.cy, p.cy, nestY, nestY);
    spRot.push(ang, ang, ang, angBack, angBack, ang);

    // Silk dragline shooting out to prey, then reeling back with it
    silkAnims.push(`
    <line x1="${nestX}" y1="${nestY}" x2="${nestX}" y2="${nestY}" stroke="${t.silk}" stroke-width="1.35" stroke-opacity="0.88" stroke-linecap="round">
      <animate attributeName="x2" values="${nestX};${p.cx.toFixed(1)};${p.cx.toFixed(1)};${nestX + 12};${nestX};${nestX}" keyTimes="0;${(tShoot - t0 + 0.001).toFixed(3)};${(tGrab - t0).toFixed(3)};${(tReel - t0).toFixed(3)};${(tEnd - t0).toFixed(3)};1" dur="4s" begin="${startT}s" repeatCount="indefinite" calcMode="linear" />
      <animate attributeName="y2" values="${nestY};${p.cy.toFixed(1)};${p.cy.toFixed(1)};${nestY};${nestY};${nestY}" keyTimes="0;${(tShoot - t0 + 0.001).toFixed(3)};${(tGrab - t0).toFixed(3)};${(tReel - t0).toFixed(3)};${(tEnd - t0).toFixed(3)};1" dur="4s" begin="${startT}s" repeatCount="indefinite" calcMode="linear" />
      <animate attributeName="opacity" values="0;0.95;0.95;0.95;0;0" keyTimes="0;0.08;0.48;0.84;0.92;1" dur="${totalDur}s" begin="${startT}s" repeatCount="indefinite" />
    </line>`);
  });

  // Clean per-prey silk + dragged cocooned contribution tile + capture ripple
  const huntLayers = prey
    .map((p, idx) => {
      const startFrac = (idx * 4) / totalDur;
      const dur = 4;
      const beginStr = `${idx * 4}s`;
      // Because repeatCount loops every `totalDur`, use full totalDur keyTimes for perfect sync!
      const kt = (offsetSec) => ((idx * 4 + offsetSec) / totalDur).toFixed(4);
      const pts = [
        [0, 0],
        [kt(0.01), 0],
        [kt(0.55), 1],
        [kt(1.85), 1],
        [kt(3.45), 1],
        [kt(3.62), 0],
        [1, 0],
      ];
      // Ensure strictly monotonic keyTimes & safe bounds
      const a0 = Number(kt(0.01));
      const a1 = Number(kt(0.55));
      const a2 = Number(kt(1.45));
      const a3 = Number(kt(1.85));
      const a4 = Number(kt(3.45));
      const a5 = Math.min(0.999, Number(kt(3.75)));
      void beginStr; void dur; void startFrac; void pts;

      return `
      <!-- Silk line from nest to prey #${idx + 1} -->
      <line x1="${nestX}" y1="${nestY}" x2="${nestX}" y2="${nestY}" stroke="${t.silk}" stroke-width="1.4" stroke-dasharray="3 1" stroke-linecap="round">
        <animate attributeName="x2" values="${nestX};${nestX};${p.cx.toFixed(1)};${p.cx.toFixed(1)};${nestX + 8};${nestX};${nestX}" keyTimes="0;${a0};${a1};${a3};${a4};${a5};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="y2" values="${nestY};${nestY};${p.cy.toFixed(1)};${p.cy.toFixed(1)};${nestY};${nestY};${nestY}" keyTimes="0;${a0};${a1};${a3};${a4};${a5};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.88;0.95;0.9;0;0" keyTimes="0;${a0};${a1};${a3};${a4};${a5};1" dur="${totalDur}s" repeatCount="indefinite" />
      </line>
      <!-- Target Spider-Sense capture ring -->
      <circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="6" fill="none" stroke="${t.goldBright}" stroke-width="1.5" opacity="0">
        <animate attributeName="r" values="6;6;17;17;6;6" keyTimes="0;${a2};${a3};${a4};${a5};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.9;0;0;0" keyTimes="0;${a2};${a3};${a4};${a5};1" dur="${totalDur}s" repeatCount="indefinite" />
      </circle>
      <!-- Cocooned contribution prey dragged back to the nest! -->
      <g opacity="0">
        <animateTransform attributeName="transform" type="translate" values="${p.cx.toFixed(1)} ${p.cy.toFixed(1)};${p.cx.toFixed(1)} ${p.cy.toFixed(1)};${p.cx.toFixed(1)} ${p.cy.toFixed(1)};${(nestX + 8).toFixed(1)} ${nestY.toFixed(1)};${nestX} ${nestY};${p.cx.toFixed(1)} ${p.cy.toFixed(1)}" keyTimes="0;${a2};${a3};${a4};${a5};1" dur="${totalDur}s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${a2};${a3};${a4};${a5};1" dur="${totalDur}s" repeatCount="indefinite" />
        <rect x="-6.5" y="-6.5" width="13" height="13" rx="3.5" fill="${t.goldBright}" stroke="${t.red}" stroke-width="1.4" />
        <path d="M -5 -3 L 5 3 M -5 3 L 5 -3" stroke="${t.silk}" stroke-width="1.1" opacity="0.9" />
      </g>`;
    })
    .join('\n');

  // Monotonic keyTimes for the spider body travel
  const ktFixed = spKeyTimes.map((v, i) => (i === 0 ? 0 : i === spKeyTimes.length - 1 ? 1 : Number(v.toFixed(4))));
  for (let i = 1; i < ktFixed.length; i++) {
    if (ktFixed[i] <= ktFixed[i - 1]) ktFixed[i] = Math.min(1, ktFixed[i - 1] + 0.0005);
  }
  const xVals = spX.map((v) => v.toFixed(1)).join(';');
  const yVals = spY.map((v) => v.toFixed(1)).join(';');
  const rotVals = spRot.map((v) => v.toFixed(1)).join(';');
  const ktStr = ktFixed.join(';');

  const lx = card.x + card.w - 134;
  const ly = card.y + 18;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sp-t sp-d">
  <title id="sp-t">Animated Spider Dragging GitHub Contributions Like Prey</title>
  <desc id="sp-d">52-week GitHub contribution web matrix with an animated geometric spider shooting silk threads to capture and drag ${model.totalContributions} contributions back to its nest.</desc>
  <style>
    @keyframes scurry { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.88); } }
    .spider-legs { transform-box: fill-box; transform-origin: center; animation: scurry 0.34s ease-in-out infinite; }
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
    ${radialWeb(card.x, card.y + card.h / 2, 108, t.silk, tn === 'dark' ? '0.28' : '0.32', 'bl')}
    ${radialWeb(card.x, card.y + card.h / 2, 108, t.silk, tn === 'dark' ? '0.28' : '0.32', 'tl')}
    <rect x="${card.x}" y="${card.y}" width="${card.w}" height="3" fill="url(#classicGrad-${tn})" />
  `)}

  <!-- Corner Web Nest / Lair -->
  <circle cx="${nestX}" cy="${nestY}" r="18" fill="${t.red}" fill-opacity="0.10" stroke="${t.silk}" stroke-opacity="0.35" stroke-dasharray="3 3" />
  <circle cx="${nestX}" cy="${nestY}" r="9" fill="${t.card}" stroke="${t.goldBright}" stroke-opacity="0.55" stroke-width="1" />
  <text x="${nestX}" y="${card.y + 165}" text-anchor="middle" font-family="${FONT_MONO}" font-size="8.2" font-weight="700" letter-spacing="0.08em" fill="${t.goldBright}">WEB NEST</text>

  <!-- Header -->
  ${icon('web', card.x + 20, card.y + 15, 16, t.redBright, 2)}
  <text x="${card.x + 42}" y="${card.y + 27}" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" letter-spacing="0.1em" fill="${t.text}">CONTRIBUTION HUNT</text>
  <text x="${card.x + 196}" y="${card.y + 27}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">·  ${model.totalContributions} CONTRIBUTIONS  ·  REELING TOP COMMITS LIKE PREY</text>

  <text x="${lx - 8}" y="${ly + 9}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">Less</text>
  ${t.heat.map((c, i) => `<rect x="${lx + i * 13}" y="${ly}" width="10" height="10" rx="2.5" fill="${c}" />`).join('')}
  <text x="${lx + 69}" y="${ly + 9}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">More</text>

  ${months}
  ${rects.join('\n  ')}

  <!-- Animated prey hunting & spider locomotion -->
  <g class="hunt-anim">
    ${huntLayers}
    <g>
      <animateTransform attributeName="transform" type="translate" values="${xVals.split(';').map((x, i) => `${x} ${yVals.split(';')[i]}`).join(';')}" keyTimes="${ktStr}" dur="${totalDur}s" repeatCount="indefinite" />
      <g>
        <animateTransform attributeName="transform" type="rotate" values="${rotVals}" keyTimes="${ktStr}" dur="${totalDur}s" repeatCount="indefinite" />
        ${spiderSprite(t, 1.0)}
      </g>
    </g>
  </g>

  <!-- Static spider fallback for reduced-motion users -->
  <g class="static-spider" transform="translate(${nestX}, ${nestY}) rotate(90)">
    ${spiderSprite(t, 1.0)}
  </g>
</svg>`;
}

// ---------------------------------------------------------------------------
// 3. SUIT-THEMED ANIMATED ARCHITECTURES (920 x 368)
// ---------------------------------------------------------------------------
function archNode(x, y, w, h, title, sub, iconName, accent, t) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${t.node}" stroke="${accent}" stroke-opacity="0.58" stroke-width="1" />
    <rect x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="${accent}" opacity="0.92" />
    ${icon(iconName, x + 10, y + 12, 14, accent, 1.9)}
    <text x="${x + 29}" y="${y + 23}" font-family="${FONT_SANS}" font-size="10.8" font-weight="700" fill="${t.text}">${esc(title)}</text>
    <text x="${x + 10}" y="${y + 40}" font-family="${FONT_MONO}" font-size="8.6" fill="${t.muted}">${esc(sub)}</text>
  </g>`;
}

function fastPacket(pathD, color, dur, begin) {
  return `<path d="${pathD}" fill="none" stroke="${color}" stroke-width="1.6" stroke-opacity="0.48" stroke-dasharray="4 3" />
  <circle r="3.6" fill="${color}" class="sv-pkt"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${pathD}" /></circle>`;
}

function renderArch(tn, t, model) {
  const W = 920;
  const H = 368;
  const cW = 436;
  const cH = 308;
  const cY = 44;
  const lx = 16;
  const rx = lx + cW + 16;
  const byName = new Map(model.publicNonForkRepos.map((r) => [r.name.toLowerCase(), r]));
  const ag = byName.get('agiletrack') || { stargazerCount: 1, forkCount: 1, pushedAt: '2026-10-10T00:00:00Z' };
  const mv = byName.get('medvault') || { stargazerCount: 1, forkCount: 0, pushedAt: '2026-10-10T00:00:00Z' };

  const pills = (x, y, items, accent, color) => {
    let cx = x;
    return items
      .map((lbl) => {
        const pw = lbl.length * 6.3 + 18;
        const s = `<rect x="${cx}" y="${y}" width="${pw.toFixed(1)}" height="21" rx="10.5" fill="${accent}" fill-opacity="${t.badgeBgOp}" stroke="${accent}" stroke-opacity="${t.badgeStrokeOp}" />
        <text x="${(cx + pw / 2).toFixed(1)}" y="${y + 13.8}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" font-weight="600" fill="${color}">${esc(lbl)}</text>`;
        cx += pw + 8;
        return s;
      })
      .join('');
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sva-t sva-d">
  <title id="sva-t">Spider-Verse System Architectures — AgileTrack and MedVault</title>
  <desc id="sva-d">Animated architecture diagrams themed after Iron Spider (AgileTrack) and Future Foundation x 2099 (MedVault).</desc>
  <style>@media (prefers-reduced-motion: reduce) { .sv-pkt { display: none; } }</style>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  <text x="20" y="28" font-family="${FONT_MONO}" font-size="10.4" font-weight="700" letter-spacing="0.11em" fill="${t.redBright}">LIVE SYSTEM ARCHITECTURES</text>
  <text x="${W - 20}" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">IRON SPIDER  ·  FUTURE FOUNDATION × 2099</text>

  <!-- AGILETRACK (IRON SPIDER — RED & GOLD) -->
  ${cardFrame(lx, cY, cW, cH, 16, tn, t, `
    <rect x="${lx}" y="${cY}" width="${cW}" height="${cH}" fill="url(#meshGold-${tn})" opacity="0.65" />
    ${radialWeb(lx + cW, cY, 118, t.goldBright, tn === 'dark' ? '0.16' : '0.14', 'tr')}
    <rect x="${lx}" y="${cY}" width="${cW}" height="3.5" fill="url(#ironGrad-${tn})" />
  `)}
  <text x="${lx + 22}" y="${cY + 34}" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="${t.text}">AgileTrack</text>
  <rect x="${lx + cW - 122}" y="${cY + 17}" width="100" height="22" rx="11" fill="${t.gold}" fill-opacity="${t.badgeBgOp}" stroke="${t.goldBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <circle cx="${lx + cW - 109}" cy="${cY + 28}" r="3" fill="${t.goldBright}" />
  <text x="${lx + cW - 99}" y="${cY + 31.5}" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${t.pillGold}">IRON SPIDER</text>
  <text x="${lx + 22}" y="${cY + 54}" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">Multi-tenant workspace, dependency &amp; release readiness engine</text>

  <rect x="${lx + 16}" y="${cY + 70}" width="${cW - 32}" height="162" rx="12" fill="${t.inset}" stroke="${t.border}" />
  ${fastPacket(`M ${lx + 114} ${cY + 128} L ${lx + 150} ${cY + 128}`, t.redBright, 1.3, 0)}
  ${fastPacket(`M ${lx + 266} ${cY + 128} C ${lx + 286} ${cY + 128}, ${lx + 280} ${cY + 104}, ${lx + 302} ${cY + 104}`, t.goldBright, 1.5, 0.25)}
  ${fastPacket(`M ${lx + 266} ${cY + 128} C ${lx + 286} ${cY + 128}, ${lx + 280} ${cY + 166}, ${lx + 302} ${cY + 166}`, t.redBright, 1.5, 0.75)}
  ${fastPacket(`M ${lx + 208} ${cY + 156} L ${lx + 208} ${cY + 188}`, t.cyanBright, 1.2, 0.45)}
  ${archNode(lx + 24, cY + 102, 90, 52, 'React TS', 'Web UI SPA', 'web', t.redBright, t)}
  ${archNode(lx + 150, cY + 102, 116, 52, 'Spring API', 'Workspace RBAC', 'server', t.goldBright, t)}
  ${archNode(lx + 302, cY + 78, 112, 50, 'BFS Guard', 'Cycle detector', 'layers', t.goldBright, t)}
  ${archNode(lx + 302, cY + 140, 112, 50, 'Readiness', 'Blocks RELEASED', 'check', t.redBright, t)}
  ${archNode(lx + 150, cY + 188, 116, 36, 'PostgreSQL', '@Version -> 409', 'db', t.cyanBright, t)}

  ${pills(lx + 20, cY + 248, ['Spring Boot', 'BFS Graph', 'Optimistic Lock', 'Flyway'], t.gold, t.pillGold)}
  <line x1="${lx + 20}" y1="${cY + 281}" x2="${lx + cW - 20}" y2="${cY + 281}" stroke="${t.border}" opacity="0.7" />
  <circle cx="${lx + 26}" cy="${cY + 294}" r="4" fill="#b07219" />
  <text x="${lx + 36}" y="${cY + 298}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.text}">Java</text>
  ${icon('star', lx + 82, cY + 288, 12, t.muted, 2)}
  <text x="${lx + 97}" y="${cY + 298}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${ag.stargazerCount}</text>
  ${icon('fork', lx + 120, cY + 288, 12, t.muted, 2)}
  <text x="${lx + 135}" y="${cY + 298}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${ag.forkCount}</text>
  <text x="${lx + cW - 20}" y="${cY + 298}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.8" fill="${t.subtle}">Updated ${esc(formatMonthYear(ag.pushedAt))}</text>

  <!-- MEDVAULT (FUTURE FOUNDATION × 2099) -->
  ${cardFrame(rx, cY, cW, cH, 16, tn, t, `
    <rect x="${rx}" y="${cY}" width="${cW}" height="${cH}" fill="url(#meshCyan-${tn})" opacity="0.65" />
    <rect x="${rx}" y="${cY}" width="${cW}" height="${cH}" fill="url(#ffHex-${tn})" opacity="0.85" />
    <rect x="${rx}" y="${cY}" width="${cW}" height="3.5" fill="url(#ffGrad-${tn})" />
  `)}
  <text x="${rx + 22}" y="${cY + 34}" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="${t.text}">MedVault</text>
  <rect x="${rx + cW - 122}" y="${cY + 17}" width="100" height="22" rx="11" fill="${t.cyan}" fill-opacity="${t.badgeBgOp}" stroke="${t.cyanBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <circle cx="${rx + cW - 109}" cy="${cY + 28}" r="3" fill="${t.cyanBright}" />
  <text x="${rx + cW - 99}" y="${cY + 31.5}" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${t.pillCyan}">SUIT 2099</text>
  <text x="${rx + 22}" y="${cY + 54}" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">Role-based clinical records, instant JWT revoke &amp; audit trail</text>

  <rect x="${rx + 16}" y="${cY + 70}" width="${cW - 32}" height="162" rx="12" fill="${t.inset}" stroke="${t.border}" />
  ${fastPacket(`M ${rx + 114} ${cY + 128} L ${rx + 150} ${cY + 128}`, t.pearlPure, 1.3, 0.15)}
  ${fastPacket(`M ${rx + 266} ${cY + 128} C ${rx + 286} ${cY + 128}, ${rx + 280} ${cY + 104}, ${rx + 302} ${cY + 104}`, t.cyanBright, 1.5, 0.4)}
  ${fastPacket(`M ${rx + 266} ${cY + 128} C ${rx + 286} ${cY + 128}, ${rx + 280} ${cY + 166}, ${rx + 302} ${cY + 166}`, t.blueBright, 1.5, 0.9)}
  ${fastPacket(`M ${rx + 208} ${cY + 156} L ${rx + 208} ${cY + 188}`, t.pearlPure, 1.2, 0.6)}
  ${archNode(rx + 24, cY + 102, 90, 52, 'React 18', 'Query + TS', 'globe', t.pearlPure, t)}
  ${archNode(rx + 150, cY + 102, 116, 52, 'JWT Filter', 'DB isActive()', 'sense', t.cyanBright, t)}
  ${archNode(rx + 302, cY + 78, 112, 50, 'IDOR Guard', 'Assigned only', 'shield', t.blueBright, t)}
  ${archNode(rx + 302, cY + 140, 112, 50, 'Atomic Tx', 'Audit + Notify', 'bolt', t.cyanBright, t)}
  ${archNode(rx + 150, cY + 188, 116, 36, 'PostgreSQL', 'Flyway 10 · v15', 'db', t.pearlPure, t)}

  ${pills(rx + 20, cY + 248, ['Java 21', 'Spring Sec 6', 'Audit Snapshots', 'Docker'], t.cyan, t.pillCyan)}
  <line x1="${rx + 20}" y1="${cY + 281}" x2="${rx + cW - 20}" y2="${cY + 281}" stroke="${t.border}" opacity="0.7" />
  <circle cx="${rx + 26}" cy="${cY + 294}" r="4" fill="#b07219" />
  <text x="${rx + 36}" y="${cY + 298}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.text}">Java</text>
  ${icon('star', rx + 82, cY + 288, 12, t.muted, 2)}
  <text x="${rx + 97}" y="${cY + 298}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${mv.stargazerCount}</text>
  ${icon('fork', rx + 120, cY + 288, 12, t.muted, 2)}
  <text x="${rx + 135}" y="${cY + 298}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${mv.forkCount}</text>
  <text x="${rx + cW - 20}" y="${cY + 298}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.8" fill="${t.subtle}">Updated ${esc(formatMonthYear(mv.pushedAt))}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 4. SPIDER-VERSE SUIT REPO CARDS (920 x dynamic)
// ---------------------------------------------------------------------------
function renderProjects(tn, t, model) {
  const W = 920;
  const cols = 2;
  const padX = 16;
  const gap = 16;
  const cardW = (W - padX * 2 - gap) / cols;
  const cardH = 148;
  const topY = 44;
  const repos = model.featuredRepos.slice(0, 6);
  const rows = Math.max(1, Math.ceil(repos.length / cols));
  const H = topY + rows * cardH + (rows - 1) * gap + 16;

  const suits = [
    { a: t.redBright, soft: t.red, txt: t.pillRed, mesh: 'meshRed', tag: 'CLASSIC' },
    { a: t.goldBright, soft: t.gold, txt: t.pillGold, mesh: 'meshGold', tag: 'IRON SPIDER' },
    { a: t.pearlPure, soft: t.stealth, txt: t.pillPearl, mesh: 'meshCyan', tag: 'FOUNDATION' },
    { a: t.cyanBright, soft: t.cyan, txt: t.pillCyan, mesh: 'meshBlue', tag: '2099' },
    { a: t.blueBright, soft: t.blue, txt: t.pillBlue, mesh: 'meshBlue', tag: 'AMAZING' },
    { a: t.redBright, soft: t.red, txt: t.pillRed, mesh: 'meshRed', tag: 'STEALTH' },
  ];

  const cards = repos
    .map((repo, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = padX + col * (cardW + gap);
      const y = topY + row * (cardH + gap);
      const s = suits[i % suits.length];
      const badge = repo.homepageUrl ? 'LIVE' : model.usingPinned ? 'PINNED' : s.tag;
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
      <rect x="${bx}" y="${y + 18}" width="${badgeW.toFixed(1)}" height="21" rx="10.5" fill="${s.soft}" fill-opacity="${t.badgeBgOp}" stroke="${s.a}" stroke-opacity="${t.badgeStrokeOp}" />
      <text x="${(bx + badgeW / 2).toFixed(1)}" y="${y + 31.8}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9" font-weight="700" letter-spacing="0.06em" fill="${s.txt}">${badge}</text>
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

  const label = model.usingPinned ? 'PINNED SUITS' : 'FEATURED REPOSITORIES';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="svp-t svp-d">
  <title id="svp-t">${esc(label)} — Spider-Verse Edition</title>
  <desc id="svp-d">Auto-synced repository cards cycling through Classic, Iron Spider, Future Foundation, 2099, and Amazing suit palettes.</desc>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  <text x="20" y="28" font-family="${FONT_MONO}" font-size="10.4" font-weight="700" letter-spacing="0.11em" fill="${t.goldBright}">${esc(label)}  ·  AUTO-SYNCED</text>
  <text x="${W - 20}" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">Pin any repo on GitHub to weave it here</text>
  ${cards}
</svg>`;
}

// ---------------------------------------------------------------------------
// 5. ORIGIN STORY & SPIDER-SENSE ABILITIES (920 x 216)
// ---------------------------------------------------------------------------
function renderExperience(tn, t) {
  const W = 920;
  const H = 216;
  const left = { x: 16, y: 16, w: 520, h: 184 };
  const right = { x: 552, y: 16, w: 352, h: 184 };

  const abilities = [
    { x: right.x + 18, y: right.y + 52, title: 'Iron Armor', sub: 'JWT · RBAC · IDOR', icon: 'shield', c: t.goldBright },
    { x: right.x + 182, y: right.y + 52, title: 'Web Graph', sub: 'Postgres · Flyway', icon: 'web', c: t.redBright },
    { x: right.x + 18, y: right.y + 114, title: 'Spider-Sense', sub: 'Locks · Audit Logs', icon: 'sense', c: t.cyanBright },
    { x: right.x + 182, y: right.y + 114, title: 'Future Tech', sub: 'React 18 · Docker', icon: 'hex', c: t.pearlPure },
  ];

  const aSvg = abilities
    .map(
      (a) => `<rect x="${a.x}" y="${a.y}" width="152" height="52" rx="11" fill="${t.inset}" stroke="${a.c}" stroke-opacity="0.34" />
      ${icon(a.icon, a.x + 13, a.y + 16, 18, a.c, 1.9)}
      <text x="${a.x + 39}" y="${a.y + 23}" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="${t.text}">${esc(a.title)}</text>
      <text x="${a.x + 39}" y="${a.y + 39}" font-family="${FONT_MONO}" font-size="9" fill="${t.muted}">${esc(a.sub)}</text>`
    )
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sve-t sve-d">
  <title id="sve-t">Origin Story and Engineering Abilities</title>
  <desc id="sve-d">Infosys Springboard and IBM SkillsBuild experience timeline paired with four Spider-Verse engineering pillars.</desc>
  <defs>${svDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />

  ${cardFrame(left.x, left.y, left.w, left.h, 16, tn, t, `
    <rect x="${left.x}" y="${left.y}" width="${left.w}" height="${left.h}" fill="url(#meshRed-${tn})" opacity="0.45" />
    <rect x="${left.x}" y="${left.y}" width="${left.w}" height="2.5" fill="url(#classicGrad-${tn})" />
  `)}
  <text x="${left.x + 22}" y="${left.y + 32}" font-family="${FONT_MONO}" font-size="10" font-weight="700" letter-spacing="0.1em" fill="${t.redBright}">ORIGIN TIMELINE</text>
  <line x1="${left.x + 32}" y1="${left.y + 62}" x2="${left.x + 32}" y2="${left.y + 144}" stroke="url(#ironGrad-${tn})" stroke-width="2" stroke-opacity="0.75" />

  <circle cx="${left.x + 32}" cy="${left.y + 62}" r="6" fill="${t.goldBright}" stroke="${t.card}" stroke-width="2" />
  <text x="${left.x + 50}" y="${left.y + 62}" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${t.text}">Infosys Springboard</text>
  <text x="${left.x + left.w - 22}" y="${left.y + 62}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.goldBright}">OCT – DEC 2025</text>
  <text x="${left.x + 50}" y="${left.y + 79}" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="${t.sub}">Backend Developer Trainee</text>
  <text x="${left.x + 50}" y="${left.y + 96}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">JWT-secured Spring Boot APIs, RBAC, @ControllerAdvice &amp; agile sprints.</text>

  <circle cx="${left.x + 32}" cy="${left.y + 132}" r="6" fill="${t.redBright}" stroke="${t.card}" stroke-width="2" />
  <text x="${left.x + 50}" y="${left.y + 132}" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${t.text}">IBM SkillsBuild (WBCEP)</text>
  <text x="${left.x + left.w - 22}" y="${left.y + 132}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.redBright}">JUL – AUG 2025</text>
  <text x="${left.x + 50}" y="${left.y + 149}" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="${t.sub}">Virtual Web Development Intern</text>
  <text x="${left.x + 50}" y="${left.y + 166}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">MERN ordering app, MongoDB validation, Postman contracts &amp; Git flow.</text>

  ${cardFrame(right.x, right.y, right.w, right.h, 16, tn, t, `
    <rect x="${right.x}" y="${right.y}" width="${right.w}" height="${right.h}" fill="url(#ffHex-${tn})" opacity="0.7" />
    <rect x="${right.x}" y="${right.y}" width="${right.w}" height="2.5" fill="url(#ffGrad-${tn})" />
  `)}
  <text x="${right.x + 20}" y="${right.y + 32}" font-family="${FONT_MONO}" font-size="10" font-weight="700" letter-spacing="0.1em" fill="${t.pearlPure}">SUIT ABILITIES</text>
  ${aSvg}
</svg>`;
}

export function renderSpiderVerseTheme(model) {
  const files = {};
  for (const tn of ['dark', 'light']) {
    const t = SV_THEMES[tn];
    files[`bento-hero-${tn}.svg`] = renderHero(tn, t, model);
    files[`snake-${tn}.svg`] = renderSpiderPrey(tn, t, model);
    files[`arch-showcase-${tn}.svg`] = renderArch(tn, t, model);
    files[`projects-bento-${tn}.svg`] = renderProjects(tn, t, model);
    files[`experience-bento-${tn}.svg`] = renderExperience(tn, t);
  }
  return files;
}
