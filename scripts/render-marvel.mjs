// Original superhero-energy inspired theme (Stark HUD, Chaos Hex, Web-Line, Storm/Bifrost)
// Zero copyrighted logos/faces — pure abstract geometric motifs & energy palettes.

const MARVEL_THEMES = {
  dark: {
    canvas: '#06070B',
    card: '#0D1018',
    cardAlt: '#131826',
    inset: '#080A11',
    node: '#111622',
    border: '#1F2638',
    borderHighlight: '#FFFFFF',
    borderHighlightOp: '0.18',
    borderFadeOp: '0.03',
    text: '#F8FAFC',
    sub: '#CBD5E1',
    muted: '#94A3B8',
    subtle: '#64748B',
    scarlet: '#E11D48',       // Wanda / Chaos Magic
    scarletBright: '#FB7185',
    gold: '#F59E0B',          // Iron Man / Stark Armor
    goldBright: '#FCD34D',
    arc: '#06B6D4',           // Arc Reactor Cyan
    arcBright: '#22D3EE',
    storm: '#3B82F6',         // Thor / Spider-Man Suit Blue
    stormBright: '#60A5FA',
    webRed: '#EF4444',        // Spider-Man Red
    violet: '#8B5CF6',        // Bifrost accent
    badgeBgOp: '0.16',
    badgeStrokeOp: '0.50',
    heat: ['#12151F', '#4A1123', '#B91C1C', '#F59E0B', '#22D3EE'],
    heatStroke: '#1D2333',
    trail: ['#22D3EE', '#FCD34D', '#FB7185', '#60A5FA'],
    pillScarlet: '#FDA4AF',
    pillGold: '#FDE68A',
    pillArc: '#67E8F9',
    pillStorm: '#93C5FD',
    langFallback: '#64748B',
  },
  light: {
    canvas: '#F5F6FA',
    card: '#FFFFFF',
    cardAlt: '#F8F9FC',
    inset: '#EEF1F6',
    node: '#F8FAFC',
    border: '#D5DCE8',
    borderHighlight: '#FFFFFF',
    borderHighlightOp: '0.92',
    borderFadeOp: '0.2',
    text: '#0F172A',
    sub: '#1E293B',
    muted: '#475569',
    subtle: '#64748B',
    scarlet: '#BE123C',
    scarletBright: '#E11D48',
    gold: '#B45309',
    goldBright: '#D97706',
    arc: '#0369A1',
    arcBright: '#0284C7',
    storm: '#1D4ED8',
    stormBright: '#2563EB',
    webRed: '#DC2626',
    violet: '#6D28D9',
    badgeBgOp: '0.11',
    badgeStrokeOp: '0.40',
    heat: ['#E8ECF3', '#FECDD3', '#FB7185', '#F59E0B', '#0284C7'],
    heatStroke: '#D5DCE8',
    trail: ['#0284C7', '#D97706', '#E11D48', '#2563EB'],
    pillScarlet: '#9F1239',
    pillGold: '#92400E',
    pillArc: '#075985',
    pillStorm: '#1E40AF',
    langFallback: '#64748B',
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
  web: '<circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />',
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

function cornerWeb(cx, cy, maxR, stroke, opacity) {
  const angles = [100, 118, 136, 154, 172];
  let out = '';
  for (const a of angles) {
    const p = polar(cx, cy, maxR, a);
    out += `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${stroke}" stroke-width="0.9" stroke-opacity="${opacity}" />`;
  }
  for (const frac of [0.3, 0.55, 0.8]) {
    const r = maxR * frac;
    let d = '';
    angles.forEach((a, i) => {
      const p = polar(cx, cy, r, a);
      d += i === 0 ? `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}` : ` Q ${(cx + (p.x - cx) * 0.88).toFixed(1)} ${(cy + (p.y - cy) * 0.88).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    });
    out += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="0.8" stroke-opacity="${opacity}" />`;
  }
  return out;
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

function marvelDefs(tn, t) {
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
    <linearGradient id="bifrost-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.scarletBright}" />
      <stop offset="28%" stop-color="${t.goldBright}" />
      <stop offset="56%" stop-color="${t.arcBright}" />
      <stop offset="80%" stop-color="${t.stormBright}" />
      <stop offset="100%" stop-color="${t.violet}" />
    </linearGradient>
    <linearGradient id="starkGrad-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.goldBright}" />
      <stop offset="100%" stop-color="${t.scarletBright}" />
    </linearGradient>
    <linearGradient id="webGrad-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.webRed}" />
      <stop offset="55%" stop-color="${t.stormBright}" />
      <stop offset="100%" stop-color="${t.arcBright}" />
    </linearGradient>
    <linearGradient id="stormGrad-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.arcBright}" />
      <stop offset="100%" stop-color="${t.stormBright}" />
    </linearGradient>
    <linearGradient id="chaosGrad-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.scarletBright}" />
      <stop offset="100%" stop-color="${t.violet}" />
    </linearGradient>
    <radialGradient id="meshChaos-${tn}" cx="14%" cy="18%" r="65%">
      <stop offset="0%" stop-color="${t.scarlet}" stop-opacity="${tn === 'dark' ? '0.26' : '0.14'}" />
      <stop offset="100%" stop-color="${t.scarlet}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="meshArc-${tn}" cx="82%" cy="15%" r="62%">
      <stop offset="0%" stop-color="${t.arc}" stop-opacity="${tn === 'dark' ? '0.24' : '0.13'}" />
      <stop offset="100%" stop-color="${t.arc}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="meshGold-${tn}" cx="75%" cy="88%" r="58%">
      <stop offset="0%" stop-color="${t.gold}" stop-opacity="${tn === 'dark' ? '0.18' : '0.11'}" />
      <stop offset="100%" stop-color="${t.gold}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="meshStorm-${tn}" cx="50%" cy="15%" r="65%">
      <stop offset="0%" stop-color="${t.storm}" stop-opacity="${tn === 'dark' ? '0.22' : '0.12'}" />
      <stop offset="100%" stop-color="${t.storm}" stop-opacity="0" />
    </radialGradient>
    <pattern id="hexGrid-${tn}" width="32" height="27.7" patternUnits="userSpaceOnUse">
      <path d="M16 0 L32 8 L32 20 L16 28 L0 20 L0 8 Z" fill="none" stroke="${t.scarletBright}" stroke-width="0.6" stroke-opacity="${tn === 'dark' ? '0.10' : '0.09'}" />
    </pattern>`;
}

function marvelCss() {
  return `
    @keyframes reactorSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes reactorPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
    @keyframes lineDraw { from { stroke-dashoffset: 620; } to { stroke-dashoffset: 0; } }
    @keyframes sparkFlash { 0%, 88%, 100% { opacity: 0.25; } 92% { opacity: 1; } 95% { opacity: 0.5; } 97% { opacity: 0.95; } }
    .spin-slow { transform-box: fill-box; transform-origin: center; animation: reactorSpin 26s linear infinite; }
    .pulse { animation: reactorPulse 2.3s ease-in-out infinite; }
    .spark-anim { stroke-dasharray: 620; animation: lineDraw 1.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .bolt-flash { animation: sparkFlash 5.5s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .spin-slow, .pulse, .spark-anim, .bolt-flash { animation: none !important; }
      .spark-anim { stroke-dashoffset: 0 !important; }
    }`;
}

function cardFrame(x, y, w, h, rx, tn, t, inner = '') {
  return `
  <clipPath id="mc-${x}-${y}-${w}-${tn}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" /></clipPath>
  <g clip-path="url(#mc-${x}-${y}-${w}-${tn})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sheen-${tn})" />
    ${inner}
  </g>
  <rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="${rx}" fill="none" stroke="url(#glass-${tn})" stroke-width="1" />`;
}

// 1. MARVEL BENTO HERO (920 x 452)
function renderHero(tn, t, model) {
  const W = 920;
  const H = 452;
  const hero = { x: 16, y: 16, w: 560, h: 186 };
  const reactor = { x: 592, y: 16, w: 312, h: 186 };
  const hexCard = { x: 16, y: 218, w: 268, h: 218 };
  const webCard = { x: 300, y: 218, w: 320, h: 218 };
  const thorCard = { x: 636, y: 218, w: 268, h: 218 };

  // Iron Man Arc Reactor segments (10 glowing wedges around cx/cy)
  const rcx = reactor.x + 88;
  const rcy = reactor.y + 105;
  let reactorSegs = '';
  for (let i = 0; i < 10; i++) {
    const start = i * 36 + 5;
    const end = start + 26;
    const lit = i < Math.max(3, Math.round(Math.min(1, model.totalContributions / 450) * 10));
    reactorSegs += `<path d="${arcPath(rcx, rcy, 54, start, end)}" fill="none" stroke="${lit ? t.arcBright : t.inset}" stroke-width="8" stroke-linecap="butt" opacity="${lit ? '0.95' : '0.85'}" />`;
  }
  const streakArcEnd = 360 * Math.min(1, Math.max(0.2, model.streaks.longest / 30));

  // Wanda Chaos Hex Donut
  const dcx = hexCard.x + 76;
  const dcy = hexCard.y + 125;
  const langs = model.topLanguages.slice(0, 4);
  const totalPct = langs.reduce((a, l) => a + l.pct, 0) || 100;
  let curA = 0;
  const heroColors = [t.goldBright, t.arcBright, t.scarletBright, t.stormBright];
  const donutArcs = langs
    .map((l, idx) => {
      const c = l.color || heroColors[idx % heroColors.length];
      const sw = Math.max(6, (l.pct / totalPct) * 360 - 5);
      const d = arcPath(dcx, dcy, 47, curA + 2.5, curA + 2.5 + sw);
      curA += (l.pct / totalPct) * 360;
      return `<path d="${d}" fill="none" stroke="${esc(c)}" stroke-width="10.5" stroke-linecap="round" />`;
    })
    .join('');
  const topLang = langs[0] || { name: 'Java', pct: 0 };

  const langRows = langs
    .map((l, i) => {
      const ly = hexCard.y + 84 + i * 31;
      const bw = 96;
      const fw = Math.max(5, (l.pct / 100) * bw);
      return `<circle cx="${hexCard.x + 148}" cy="${ly - 4}" r="3.5" fill="${esc(l.color)}" />
      <text x="${hexCard.x + 157}" y="${ly}" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="${t.text}">${esc(l.name)}</text>
      <text x="${hexCard.x + hexCard.w - 18}" y="${ly}" text-anchor="end" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${l.pct.toFixed(0)}%</text>
      <rect x="${hexCard.x + 148}" y="${ly + 6}" width="${bw + 6}" height="4" rx="2" fill="${t.inset}" />
      <rect x="${hexCard.x + 148}" y="${ly + 6}" width="${Math.min(bw + 6, fw).toFixed(1)}" height="4" rx="2" fill="${esc(l.color)}" />`;
    })
    .join('');

  // Spider-Man Web Velocity Sparkline
  const weekly = model.weeks.slice(-26).map((w) => (w.contributionDays || []).reduce((s, d) => s + d.contributionCount, 0));
  const peak = Math.max(0, ...weekly);
  const peakIdx = weekly.indexOf(peak);
  const { line, area, pts } = smoothAreaPaths(weekly, webCard.x + 18, webCard.y + 74, webCard.w - 36, 82);
  const peakPt = pts[peakIdx] || { x: webCard.x + 160, y: webCard.y + 100 };

  // Thor Power Ranking
  const cp = model.competitive;
  const barW = thorCard.w - 40;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="mh-t mh-d">
  <title id="mh-t">${esc(model.config.displayName)} — Avengers Bento Showcase</title>
  <desc id="mh-d">Original superhero-energy inspired developer showcase blending Stark HUD, Chaos Hex, Web-Line, and Storm/Bifrost motifs. ${model.totalContributions} contributions, ${cp.totalSolved}+ problems solved, GATE 2026 Qualified.</desc>
  <style>${marvelCss()}</style>
  <defs>
    ${marvelDefs(tn, t)}
    <linearGradient id="nameMv-${tn}" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="${t.text}" />
      <stop offset="60%" stop-color="${t.goldBright}" />
      <stop offset="100%" stop-color="${t.scarletBright}" />
    </linearGradient>
    <linearGradient id="webFill-${tn}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.webRed}" stop-opacity="0.34" />
      <stop offset="65%" stop-color="${t.storm}" stop-opacity="0.10" />
      <stop offset="100%" stop-color="${t.arc}" stop-opacity="0.01" />
    </linearGradient>
  </defs>

  <clipPath id="outerMv-${tn}"><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" /></clipPath>
  <g clip-path="url(#outerMv-${tn})">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${t.canvas}" />
    <ellipse cx="140" cy="80" rx="340" ry="200" fill="${t.scarlet}" opacity="${tn === 'dark' ? '0.10' : '0.06'}" />
    <ellipse cx="780" cy="80" rx="310" ry="200" fill="${t.arc}" opacity="${tn === 'dark' ? '0.10' : '0.06'}" />
    <ellipse cx="460" cy="410" rx="350" ry="180" fill="${t.storm}" opacity="${tn === 'dark' ? '0.09' : '0.05'}" />
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="none" stroke="${t.border}" />

  <!-- CARD A: WANDA × STARK × SPIDEY × THOR HERO -->
  ${cardFrame(
    hero.x, hero.y, hero.w, hero.h, 16, tn, t,
    `<rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#meshChaos-${tn})" />
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#meshGold-${tn})" />
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#hexGrid-${tn})" />
     ${cornerWeb(hero.x + hero.w, hero.y, 128, t.stormBright, tn === 'dark' ? '0.18' : '0.16')}
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="3.5" fill="url(#bifrost-${tn})" />`
  )}
  <text x="${hero.x + 28}" y="${hero.y + 34}" font-family="${FONT_MONO}" font-size="10" font-weight="700" letter-spacing="0.11em" fill="${t.goldBright}">STARK HUD  <tspan fill="${t.scarletBright}">·</tspan>  0-YUVRAJSINGH</text>
  <rect x="${hero.x + hero.w - 150}" y="${hero.y + 18}" width="124" height="23" rx="11.5" fill="${t.scarlet}" fill-opacity="${t.badgeBgOp}" stroke="${t.scarletBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <circle cx="${hero.x + hero.w - 136}" cy="${hero.y + 29.5}" r="3.5" fill="${t.arcBright}" class="pulse" />
  <text x="${hero.x + hero.w - 126}" y="${hero.y + 33}" font-family="${FONT_MONO}" font-size="9.3" font-weight="700" letter-spacing="0.06em" fill="${t.pillScarlet}">${esc(model.config.statusLabel)}</text>

  <text x="${hero.x + 26}" y="${hero.y + 89}" font-family="${FONT_SANS}" font-size="46" font-weight="800" letter-spacing="-0.03em" fill="url(#nameMv-${tn})">${esc(model.config.displayName)}</text>
  <text x="${hero.x + 28}" y="${hero.y + 115}" font-family="${FONT_SANS}" font-size="15.2" font-weight="600" fill="${t.sub}">${esc(model.config.role)}  <tspan fill="${t.arcBright}">·</tspan>  ${esc(model.config.stackLine)}</text>
  <text x="${hero.x + 28}" y="${hero.y + 136}" font-family="${FONT_SANS}" font-size="12.2" fill="${t.muted}">${esc(model.config.tagline)}</text>

  <rect x="${hero.x + 28}" y="${hero.y + 149}" width="108" height="22" rx="11" fill="${t.inset}" stroke="${t.border}" />
  ${icon('pin', hero.x + 36, hero.y + 154, 12, t.webRed, 2)}
  <text x="${hero.x + 51}" y="${hero.y + 163.5}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.sub}">${esc(model.config.location)}</text>

  <rect x="${hero.x + 143}" y="${hero.y + 149}" width="94" height="22" rx="11" fill="${t.inset}" stroke="${t.border}" />
  ${icon('grad', hero.x + 151, hero.y + 154, 12, t.goldBright, 2)}
  <text x="${hero.x + 166}" y="${hero.y + 163.5}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.sub}">AKGEC · CS</text>

  <rect x="${hero.x + 244}" y="${hero.y + 149}" width="140" height="22" rx="11" fill="${t.storm}" fill-opacity="${t.badgeBgOp}" stroke="${t.stormBright}" stroke-opacity="${t.badgeStrokeOp}" />
  ${icon('bolt', hero.x + 252, hero.y + 154, 12, t.arcBright, 2)}
  <text x="${hero.x + 267}" y="${hero.y + 163.5}" font-family="${FONT_MONO}" font-size="9.2" font-weight="600" fill="${t.pillStorm}">GATE 2026 Qualified</text>

  <!-- Subtle Bifrost hero legend -->
  <text x="${hero.x + hero.w - 22}" y="${hero.y + 163.5}" text-anchor="end" font-family="${FONT_MONO}" font-size="7.6" letter-spacing="0.03em" fill="${t.subtle}">WANDA · SPIDEY · THOR · STARK</text>

  <!-- CARD B: IRON MAN ARC REACTOR CORE -->
  ${cardFrame(
    reactor.x, reactor.y, reactor.w, reactor.h, 16, tn, t,
    `<rect x="${reactor.x}" y="${reactor.y}" width="${reactor.w}" height="${reactor.h}" fill="url(#meshArc-${tn})" />
     <rect x="${reactor.x}" y="${reactor.y}" width="${reactor.w}" height="3" fill="url(#starkGrad-${tn})" />`
  )}
  <text x="${reactor.x + 20}" y="${reactor.y + 30}" font-family="${FONT_MONO}" font-size="9.8" font-weight="700" letter-spacing="0.1em" fill="${t.arcBright}">ARC REACTOR</text>
  <text x="${reactor.x + reactor.w - 20}" y="${reactor.y + 30}" text-anchor="end" font-family="${FONT_MONO}" font-size="9" fill="${t.goldBright}">MK-85 · 1Y</text>

  <!-- Concentric spinning reticle -->
  <circle cx="${rcx}" cy="${rcy}" r="66" fill="none" stroke="${t.arcBright}" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="6 6" class="spin-slow" />
  <circle cx="${rcx}" cy="${rcy}" r="54" fill="none" stroke="${t.inset}" stroke-width="8" />
  ${reactorSegs}
  <circle cx="${rcx}" cy="${rcy}" r="41" fill="none" stroke="${t.inset}" stroke-width="5.5" />
  <path d="${arcPath(rcx, rcy, 41, 0, streakArcEnd)}" fill="none" stroke="${t.goldBright}" stroke-width="5.5" stroke-linecap="round" />
  <circle cx="${rcx}" cy="${rcy}" r="33" fill="${t.arc}" fill-opacity="0.10" stroke="${t.arcBright}" stroke-opacity="0.35" stroke-width="1" />
  <text x="${rcx}" y="${rcy + 5}" text-anchor="middle" font-family="${FONT_SANS}" font-size="22" font-weight="800" fill="${t.text}">${model.totalContributions}</text>
  <text x="${rcx}" y="${rcy + 19}" text-anchor="middle" font-family="${FONT_MONO}" font-size="7.6" font-weight="700" letter-spacing="0.06em" fill="${t.arcBright}">CORE OUTPUT</text>

  <text x="${reactor.x + 174}" y="${reactor.y + 68}" font-family="${FONT_MONO}" font-size="8.8" letter-spacing="0.07em" fill="${t.subtle}">LONGEST STREAK</text>
  <text x="${reactor.x + 174}" y="${reactor.y + 86}" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="${t.goldBright}">${model.streaks.longest} days</text>
  <text x="${reactor.x + 174}" y="${reactor.y + 111}" font-family="${FONT_MONO}" font-size="8.8" letter-spacing="0.07em" fill="${t.subtle}">ACTIVE DAYS</text>
  <text x="${reactor.x + 174}" y="${reactor.y + 129}" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="${t.text}">${model.streaks.activeDays}</text>
  <text x="${reactor.x + 174}" y="${reactor.y + 153}" font-family="${FONT_MONO}" font-size="8.5" letter-spacing="0.05em" fill="${t.subtle}">REPOS · STARS · FORKS</text>
  <text x="${reactor.x + 174}" y="${reactor.y + 170}" font-family="${FONT_MONO}" font-size="12" font-weight="700" fill="${t.arcBright}">${model.publicRepoCount} · ${model.totalStars} · ${model.totalForks}</text>

  <!-- CARD C: SCARLET WITCH CHAOS HEX STACK MIX -->
  ${cardFrame(
    hexCard.x, hexCard.y, hexCard.w, hexCard.h, 16, tn, t,
    `<rect x="${hexCard.x}" y="${hexCard.y}" width="${hexCard.w}" height="${hexCard.h}" fill="url(#meshChaos-${tn})" />
     <rect x="${hexCard.x}" y="${hexCard.y}" width="${hexCard.w}" height="${hexCard.h}" fill="url(#hexGrid-${tn})" opacity="0.8" />
     <rect x="${hexCard.x}" y="${hexCard.y}" width="${hexCard.w}" height="2.5" fill="url(#chaosGrad-${tn})" />`
  )}
  ${icon('hex', hexCard.x + 18, hexCard.y + 18, 15, t.scarletBright, 2)}
  <text x="${hexCard.x + 39}" y="${hexCard.y + 30}" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">Chaos Stack</text>
  <text x="${hexCard.x + hexCard.w - 18}" y="${hexCard.y + 30}" text-anchor="end" font-family="${FONT_MONO}" font-size="9" fill="${t.pillScarlet}">HEX MIX</text>

  <polygon points="${hexPolygon(dcx, dcy, 62)}" fill="none" stroke="${t.scarletBright}" stroke-opacity="0.30" stroke-width="1" />
  <circle cx="${dcx}" cy="${dcy}" r="47" fill="none" stroke="${t.inset}" stroke-width="10.5" />
  ${donutArcs}
  <text x="${dcx}" y="${dcy + 2}" text-anchor="middle" font-family="${FONT_SANS}" font-size="19" font-weight="800" fill="${t.text}">${topLang.pct.toFixed(0)}%</text>
  <text x="${dcx}" y="${dcy + 16}" text-anchor="middle" font-family="${FONT_MONO}" font-size="8.4" font-weight="600" fill="${t.pillScarlet}">${esc(topLang.name.toUpperCase())}</text>
  ${langRows}

  <!-- CARD D: SPIDER-MAN WEB VELOCITY -->
  ${cardFrame(
    webCard.x, webCard.y, webCard.w, webCard.h, 16, tn, t,
    `<rect x="${webCard.x}" y="${webCard.y}" width="${webCard.w}" height="${webCard.h}" fill="url(#meshStorm-${tn})" opacity="0.6" />
     ${cornerWeb(webCard.x + webCard.w, webCard.y, 92, t.webRed, tn === 'dark' ? '0.20' : '0.15')}
     <rect x="${webCard.x}" y="${webCard.y}" width="${webCard.w}" height="2.5" fill="url(#webGrad-${tn})" />`
  )}
  ${icon('web', webCard.x + 18, webCard.y + 18, 15, t.webRed, 2)}
  <text x="${webCard.x + 39}" y="${webCard.y + 30}" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">Web Velocity</text>
  <rect x="${webCard.x + webCard.w - 102}" y="${webCard.y + 16}" width="82" height="20" rx="10" fill="${t.webRed}" fill-opacity="${t.badgeBgOp}" stroke="${t.scarletBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <text x="${webCard.x + webCard.w - 61}" y="${webCard.y + 29.5}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${t.pillScarlet}">Peak ${peak}/wk</text>

  <line x1="${webCard.x + 18}" y1="${webCard.y + 74}" x2="${webCard.x + webCard.w - 18}" y2="${webCard.y + 74}" stroke="${t.border}" stroke-dasharray="3 4" />
  <line x1="${webCard.x + 18}" y1="${webCard.y + 115}" x2="${webCard.x + webCard.w - 18}" y2="${webCard.y + 115}" stroke="${t.border}" stroke-dasharray="3 4" />
  <line x1="${webCard.x + 18}" y1="${webCard.y + 156}" x2="${webCard.x + webCard.w - 18}" y2="${webCard.y + 156}" stroke="${t.border}" />
  <path d="${area}" fill="url(#webFill-${tn})" />
  <path d="${line}" fill="none" stroke="url(#webGrad-${tn})" stroke-width="2.6" stroke-linecap="round" class="spark-anim" />
  <circle cx="${peakPt.x.toFixed(1)}" cy="${peakPt.y.toFixed(1)}" r="8" fill="${t.webRed}" fill-opacity="0.22" class="pulse" />
  <circle cx="${peakPt.x.toFixed(1)}" cy="${peakPt.y.toFixed(1)}" r="3.6" fill="${t.goldBright}" stroke="${t.card}" stroke-width="1.5" />

  <text x="${webCard.x + 22}" y="${webCard.y + 178}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.06em" fill="${t.subtle}">COMMITS</text>
  <text x="${webCard.x + 22}" y="${webCard.y + 199}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.text}">${model.commits}</text>
  <line x1="${webCard.x + 108}" y1="${webCard.y + 168}" x2="${webCard.x + 108}" y2="${webCard.y + 203}" stroke="${t.border}" />
  <text x="${webCard.x + 122}" y="${webCard.y + 178}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.06em" fill="${t.subtle}">PULL REQS</text>
  <text x="${webCard.x + 122}" y="${webCard.y + 199}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.stormBright}">${model.prs}</text>
  <line x1="${webCard.x + 214}" y1="${webCard.y + 168}" x2="${webCard.x + 214}" y2="${webCard.y + 203}" stroke="${t.border}" />
  <text x="${webCard.x + 228}" y="${webCard.y + 178}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.06em" fill="${t.subtle}">PRIVATE</text>
  <text x="${webCard.x + 228}" y="${webCard.y + 199}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.webRed}">${model.restricted}</text>

  <!-- CARD E: THOR ASGARDIAN POWER RANK -->
  ${cardFrame(
    thorCard.x, thorCard.y, thorCard.w, thorCard.h, 16, tn, t,
    `<rect x="${thorCard.x}" y="${thorCard.y}" width="${thorCard.w}" height="${thorCard.h}" fill="url(#meshStorm-${tn})" />
     <path d="M ${thorCard.x + 235} ${thorCard.y + 12} L ${thorCard.x + 218} ${thorCard.y + 48} L ${thorCard.x + 232} ${thorCard.y + 48} L ${thorCard.x + 212} ${thorCard.y + 92}" fill="none" stroke="${t.arcBright}" stroke-width="1.8" stroke-linecap="round" class="bolt-flash" />
     <rect x="${thorCard.x}" y="${thorCard.y}" width="${thorCard.w}" height="2.5" fill="url(#stormGrad-${tn})" />`
  )}
  ${icon('bolt', thorCard.x + 18, thorCard.y + 18, 15, t.arcBright, 2)}
  <text x="${thorCard.x + 39}" y="${thorCard.y + 30}" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">Power Rank</text>
  <text x="${thorCard.x + 20}" y="${thorCard.y + 68}" font-family="${FONT_SANS}" font-size="36" font-weight="800" letter-spacing="-0.03em" fill="url(#starkGrad-${tn})">${cp.totalSolved}+</text>
  <text x="${thorCard.x + 114}" y="${thorCard.y + 56}" font-family="${FONT_MONO}" font-size="9" font-weight="700" letter-spacing="0.08em" fill="${t.goldBright}">SOLVED</text>
  <text x="${thorCard.x + 114}" y="${thorCard.y + 70}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">DSA &amp; Contests</text>

  <text x="${thorCard.x + 20}" y="${thorCard.y + 101}" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="${t.text}">LeetCode</text>
  <text x="${thorCard.x + thorCard.w - 20}" y="${thorCard.y + 101}" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${t.goldBright}">${cp.leetcode.rating}</text>
  <rect x="${thorCard.x + 20}" y="${thorCard.y + 109}" width="${barW}" height="7" rx="3.5" fill="${t.inset}" />
  <rect x="${thorCard.x + 20}" y="${thorCard.y + 109}" width="${((barW * Math.min(100, (cp.leetcode.rating / 2200) * 100)) / 100).toFixed(1)}" height="7" rx="3.5" fill="url(#starkGrad-${tn})" />
  <text x="${thorCard.x + 20}" y="${thorCard.y + 130}" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">${cp.leetcode.solved}+ solved · ${cp.leetcode.contests} contests</text>

  <text x="${thorCard.x + 20}" y="${thorCard.y + 155}" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="${t.text}">CodeChef</text>
  <text x="${thorCard.x + thorCard.w - 20}" y="${thorCard.y + 155}" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${t.stormBright}">${cp.codechef.rating}</text>
  <rect x="${thorCard.x + 20}" y="${thorCard.y + 163}" width="${barW}" height="7" rx="3.5" fill="${t.inset}" />
  <rect x="${thorCard.x + 20}" y="${thorCard.y + 163}" width="${((barW * Math.min(100, (cp.codechef.rating / 2200) * 100)) / 100).toFixed(1)}" height="7" rx="3.5" fill="url(#stormGrad-${tn})" />
  <text x="${thorCard.x + 20}" y="${thorCard.y + 184}" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">${cp.codechef.solved}+ solved · peak ${cp.codechef.maxRating}</text>
  <text x="${thorCard.x + 20}" y="${thorCard.y + 202}" font-family="${FONT_MONO}" font-size="8.9" fill="${t.arcBright}">ALLIES: ${model.followers}  ·  ${esc(model.updatedLabel.toUpperCase())}</text>
</svg>`;
}

// 2. BIFROST CONTRIBUTION MATRIX / SNAKE (920 x 192)
function renderSnake(tn, t, model) {
  const W = 920;
  const H = 192;
  const card = { x: 16, y: 12, w: 888, h: 168 };
  const weeks = model.weeks.slice(-53);
  const cols = weeks.length;
  const cell = 12.2;
  const step = 15.2;
  const gridW = (cols - 1) * step + cell;
  const gridX = card.x + (card.w - gridW) / 2;
  const gridY = card.y + 52;

  let lastM = -1;
  let months = '';
  const rects = [];
  const pts = [];
  for (let c = 0; c < cols; c++) {
    const first = weeks[c]?.contributionDays?.[0];
    if (first) {
      const m = new Date(first.date + 'T00:00:00Z').getUTCMonth();
      if (m !== lastM && c <= cols - 3) {
        lastM = m;
        months += `<text x="${(gridX + c * step).toFixed(1)}" y="${gridY - 9}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">${MONTH_NAMES[m]}</text>\n`;
      }
    }
    const map = new Map();
    for (const d of weeks[c]?.contributionDays || []) map.set(d.weekday, d.contributionCount);
    const rows = c % 2 === 0 ? [0, 1, 2, 3, 4, 5, 6] : [6, 5, 4, 3, 2, 1, 0];
    for (const r of rows) {
      if (!map.has(r)) continue;
      const x = gridX + c * step;
      const y = gridY + r * step;
      pts.push({ x: x + cell / 2, y: y + cell / 2 });
      rects.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cell}" height="${cell}" rx="3.2" fill="${t.heat[heatLevel(map.get(r))]}" stroke="${t.heatStroke}" stroke-width="0.6" />`);
    }
  }
  const stride = Math.max(1, Math.floor(pts.length / 100));
  const sampled = pts.filter((_, i) => i % stride === 0);
  if (pts.length) sampled.push(pts[pts.length - 1]);
  const pathD = sampled.length > 1
    ? `M ${sampled[0].x.toFixed(1)} ${sampled[0].y.toFixed(1)} ` + sampled.slice(1).map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
    : `M ${gridX} ${gridY}`;

  const segs = [
    { r: 8.2, op: 0.25, c: t.trail[0], lag: 0 },
    { r: 5.8, op: 1.0, c: t.trail[0], lag: 0 },
    { r: 5.0, op: 0.9, c: t.trail[1], lag: 0.14 },
    { r: 4.3, op: 0.78, c: t.trail[2], lag: 0.28 },
    { r: 3.6, op: 0.62, c: t.trail[3], lag: 0.42 },
    { r: 2.8, op: 0.40, c: t.trail[3], lag: 0.56 },
  ]
    .map((n) => `<circle r="${n.r}" fill="${n.c}" fill-opacity="${n.op}"><animateMotion dur="25s" begin="-${n.lag}s" repeatCount="indefinite" path="${pathD}" /></circle>`)
    .join('\n');

  const lx = card.x + card.w - 134;
  const ly = card.y + 18;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ms-t ms-d">
  <title id="ms-t">Bifrost Contribution Matrix &amp; Energy Snake</title>
  <desc id="ms-d">52-week GitHub contribution calendar in Scarlet, Gold, and Arc-Cyan with an animated hero-energy trail across ${model.totalContributions} contributions.</desc>
  <style>@media (prefers-reduced-motion: reduce) { .mv-snake { display: none; } }</style>
  <defs>${marvelDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  ${cardFrame(card.x, card.y, card.w, card.h, 16, tn, t, `<rect x="${card.x}" y="${card.y}" width="${card.w}" height="3" fill="url(#bifrost-${tn})" />`)}
  <circle cx="${card.x + 26}" cy="${card.y + 24}" r="4" fill="${t.arcBright}" />
  <text x="${card.x + 38}" y="${card.y + 28}" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" letter-spacing="0.1em" fill="${t.text}">BIFROST MATRIX</text>
  <text x="${card.x + 172}" y="${card.y + 28}" font-family="${FONT_MONO}" font-size="9.4" fill="${t.subtle}">·  ${model.totalContributions} CONTRIBUTIONS  ·  CHAOS → STARK → MJOLNIR</text>
  <text x="${lx - 8}" y="${ly + 9}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">Less</text>
  ${t.heat.map((c, i) => `<rect x="${lx + i * 13}" y="${ly}" width="10" height="10" rx="2.5" fill="${c}" />`).join('')}
  <text x="${lx + 69}" y="${ly + 9}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">More</text>
  ${months}
  ${rects.join('\n  ')}
  <g class="mv-snake">
    <path d="${pathD}" fill="none" stroke="${t.goldBright}" stroke-width="0.9" stroke-opacity="0.09" />
    ${segs}
  </g>
</svg>`;
}

// 3. AVENGERS SYSTEM ARCHITECTURES (920 x 364)
function node(x, y, w, h, title, sub, iconName, accent, t) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${t.node}" stroke="${accent}" stroke-opacity="0.58" stroke-width="1" />
    <rect x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="${accent}" opacity="0.9" />
    ${icon(iconName, x + 10, y + 12, 14, accent, 1.9)}
    <text x="${x + 29}" y="${y + 23}" font-family="${FONT_SANS}" font-size="10.8" font-weight="700" fill="${t.text}">${esc(title)}</text>
    <text x="${x + 10}" y="${y + 40}" font-family="${FONT_MONO}" font-size="8.6" fill="${t.muted}">${esc(sub)}</text>
  </g>`;
}

function packet(pathD, color, dur, begin) {
  return `<path d="${pathD}" fill="none" stroke="${color}" stroke-width="1.6" stroke-opacity="0.45" stroke-dasharray="4 4" />
  <circle r="3.5" fill="${color}" class="mv-pkt"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${pathD}" /></circle>`;
}

function renderArch(tn, t, model) {
  const W = 920;
  const H = 364;
  const cW = 436;
  const cH = 304;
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

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ma-t ma-d">
  <title id="ma-t">Assembled System Architectures — AgileTrack and MedVault</title>
  <desc id="ma-d">Animated request flow diagrams for AgileTrack (Iron Man x Spider-Man theme) and MedVault (Scarlet Witch x Thor theme).</desc>
  <style>@media (prefers-reduced-motion: reduce) { .mv-pkt { display: none; } }</style>
  <defs>${marvelDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  <text x="20" y="28" font-family="${FONT_MONO}" font-size="10.4" font-weight="700" letter-spacing="0.11em" fill="${t.goldBright}">ASSEMBLED SYSTEM ARCHITECTURES</text>
  <text x="${W - 20}" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">STARK × WEB-LINE  ·  CHAOS × MJOLNIR</text>

  <!-- AGILETRACK (IRON MAN × SPIDER-MAN) -->
  ${cardFrame(lx, cY, cW, cH, 16, tn, t, `
    <rect x="${lx}" y="${cY}" width="${cW}" height="${cH}" fill="url(#meshGold-${tn})" />
    ${cornerWeb(lx + cW, cY, 108, t.webRed, tn === 'dark' ? '0.18' : '0.14')}
    <rect x="${lx}" y="${cY}" width="${cW}" height="3" fill="url(#starkGrad-${tn})" />
  `)}
  <text x="${lx + 22}" y="${cY + 34}" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="${t.text}">AgileTrack</text>
  <rect x="${lx + cW - 122}" y="${cY + 17}" width="100" height="22" rx="11" fill="${t.gold}" fill-opacity="${t.badgeBgOp}" stroke="${t.goldBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <circle cx="${lx + cW - 109}" cy="${cY + 28}" r="3" fill="${t.goldBright}" />
  <text x="${lx + cW - 99}" y="${cY + 31.5}" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${t.pillGold}">LIVE DEMO</text>
  <text x="${lx + 22}" y="${cY + 54}" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">Multi-tenant workspace, dependency &amp; release readiness engine</text>

  <rect x="${lx + 16}" y="${cY + 70}" width="${cW - 32}" height="162" rx="12" fill="${t.inset}" stroke="${t.border}" />
  ${packet(`M ${lx + 114} ${cY + 128} L ${lx + 150} ${cY + 128}`, t.webRed, 1.8, 0)}
  ${packet(`M ${lx + 266} ${cY + 128} C ${lx + 286} ${cY + 128}, ${lx + 280} ${cY + 104}, ${lx + 302} ${cY + 104}`, t.goldBright, 2.2, 0.35)}
  ${packet(`M ${lx + 266} ${cY + 128} C ${lx + 286} ${cY + 128}, ${lx + 280} ${cY + 166}, ${lx + 302} ${cY + 166}`, t.arcBright, 2.2, 1.0)}
  ${packet(`M ${lx + 208} ${cY + 156} L ${lx + 208} ${cY + 188}`, t.stormBright, 1.7, 0.6)}
  ${node(lx + 24, cY + 102, 90, 52, 'React TS', 'Web UI SPA', 'web', t.webRed, t)}
  ${node(lx + 150, cY + 102, 116, 52, 'Spring API', 'Workspace RBAC', 'server', t.goldBright, t)}
  ${node(lx + 302, cY + 78, 112, 50, 'BFS Guard', 'Cycle detector', 'layers', t.arcBright, t)}
  ${node(lx + 302, cY + 140, 112, 50, 'Readiness', 'Blocks RELEASED', 'check', t.goldBright, t)}
  ${node(lx + 150, cY + 188, 116, 36, 'PostgreSQL', '@Version -> 409', 'db', t.stormBright, t)}

  ${pills(lx + 20, cY + 246, ['Spring Boot', 'BFS Graph', 'Optimistic Lock', 'Flyway'], t.gold, t.pillGold)}
  <line x1="${lx + 20}" y1="${cY + 278}" x2="${lx + cW - 20}" y2="${cY + 278}" stroke="${t.border}" opacity="0.7" />
  <circle cx="${lx + 26}" cy="${cY + 291}" r="4" fill="#b07219" />
  <text x="${lx + 36}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.text}">Java</text>
  ${icon('star', lx + 82, cY + 285, 12, t.muted, 2)}
  <text x="${lx + 97}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${ag.stargazerCount}</text>
  ${icon('fork', lx + 120, cY + 285, 12, t.muted, 2)}
  <text x="${lx + 135}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${ag.forkCount}</text>
  <text x="${lx + cW - 20}" y="${cY + 295}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.8" fill="${t.subtle}">Updated ${esc(formatMonthYear(ag.pushedAt))}</text>

  <!-- MEDVAULT (SCARLET WITCH × THOR) -->
  ${cardFrame(rx, cY, cW, cH, 16, tn, t, `
    <rect x="${rx}" y="${cY}" width="${cW}" height="${cH}" fill="url(#meshChaos-${tn})" />
    <rect x="${rx}" y="${cY}" width="${cW}" height="${cH}" fill="url(#hexGrid-${tn})" opacity="0.75" />
    <rect x="${rx}" y="${cY}" width="${cW}" height="3" fill="url(#chaosGrad-${tn})" />
  `)}
  <text x="${rx + 22}" y="${cY + 34}" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="${t.text}">MedVault</text>
  <rect x="${rx + cW - 122}" y="${cY + 17}" width="100" height="22" rx="11" fill="${t.scarlet}" fill-opacity="${t.badgeBgOp}" stroke="${t.scarletBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <circle cx="${rx + cW - 109}" cy="${cY + 28}" r="3" fill="${t.scarletBright}" />
  <text x="${rx + cW - 99}" y="${cY + 31.5}" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${t.pillScarlet}">LIVE DEMO</text>
  <text x="${rx + 22}" y="${cY + 54}" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">Role-based clinical records, instant JWT revoke &amp; audit trail</text>

  <rect x="${rx + 16}" y="${cY + 70}" width="${cW - 32}" height="162" rx="12" fill="${t.inset}" stroke="${t.border}" />
  ${packet(`M ${rx + 114} ${cY + 128} L ${rx + 150} ${cY + 128}`, t.scarletBright, 1.8, 0.2)}
  ${packet(`M ${rx + 266} ${cY + 128} C ${rx + 286} ${cY + 128}, ${rx + 280} ${cY + 104}, ${rx + 302} ${cY + 104}`, t.arcBright, 2.2, 0.55)}
  ${packet(`M ${rx + 266} ${cY + 128} C ${rx + 286} ${cY + 128}, ${rx + 280} ${cY + 166}, ${rx + 302} ${cY + 166}`, t.scarletBright, 2.2, 1.25)}
  ${packet(`M ${rx + 208} ${cY + 156} L ${rx + 208} ${cY + 188}`, t.stormBright, 1.7, 0.85)}
  ${node(rx + 24, cY + 102, 90, 52, 'React 18', 'Query + TS', 'globe', t.stormBright, t)}
  ${node(rx + 150, cY + 102, 116, 52, 'JWT Filter', 'DB isActive()', 'hex', t.scarletBright, t)}
  ${node(rx + 302, cY + 78, 112, 50, 'IDOR Guard', 'Assigned only', 'shield', t.arcBright, t)}
  ${node(rx + 302, cY + 140, 112, 50, 'Atomic Tx', 'Audit + Notify', 'bolt', t.scarletBright, t)}
  ${node(rx + 150, cY + 188, 116, 36, 'PostgreSQL', 'Flyway 10 · v15', 'db', t.arcBright, t)}

  ${pills(rx + 20, cY + 246, ['Java 21', 'Spring Sec 6', 'Audit Snapshots', 'Docker'], t.scarlet, t.pillScarlet)}
  <line x1="${rx + 20}" y1="${cY + 278}" x2="${rx + cW - 20}" y2="${cY + 278}" stroke="${t.border}" opacity="0.7" />
  <circle cx="${rx + 26}" cy="${cY + 291}" r="4" fill="#b07219" />
  <text x="${rx + 36}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.text}">Java</text>
  ${icon('star', rx + 82, cY + 285, 12, t.muted, 2)}
  <text x="${rx + 97}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${mv.stargazerCount}</text>
  ${icon('fork', rx + 120, cY + 285, 12, t.muted, 2)}
  <text x="${rx + 135}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${mv.forkCount}</text>
  <text x="${rx + cW - 20}" y="${cY + 295}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.8" fill="${t.subtle}">Updated ${esc(formatMonthYear(mv.pushedAt))}</text>
</svg>`;
}

// 4. ASSEMBLED REPOSITORIES (920 x dynamic)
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

  const accents = [
    { a: t.goldBright, soft: t.gold, txt: t.pillGold, mesh: 'meshGold', tag: 'STARK' },
    { a: t.scarletBright, soft: t.scarlet, txt: t.pillScarlet, mesh: 'meshChaos', tag: 'CHAOS' },
    { a: t.webRed, soft: t.webRed, txt: t.pillScarlet, mesh: 'meshStorm', tag: 'WEB' },
    { a: t.arcBright, soft: t.storm, txt: t.pillArc, mesh: 'meshArc', tag: 'STORM' },
  ];

  const cards = repos
    .map((repo, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = padX + col * (cardW + gap);
      const y = topY + row * (cardH + gap);
      const style = accents[i % accents.length];
      const badge = repo.homepageUrl ? 'LIVE' : model.usingPinned ? 'PINNED' : style.tag;
      const badgeW = badge.length * 7 + 20;
      const bx = x + cardW - 18 - badgeW;
      const desc = model.config.featuredOverrides?.[repo.name]?.shortDesc || repo.description || 'Public repository on GitHub.';
      const lines = wrapText(desc, 56, 3);
      const linesSvg = lines.map((ln, li) => `<text x="${x + 22}" y="${y + 62 + li * 17}" font-family="${FONT_SANS}" font-size="12.2" fill="${t.muted}">${esc(ln)}</text>`).join('\n');
      const lang = repo.primaryLanguage?.name || 'Code';
      const langColor = repo.primaryLanguage?.color || t.langFallback;

      return `${cardFrame(x, y, cardW, cardH, 16, tn, t, `
        <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" fill="url(#${style.mesh}-${tn})" opacity="0.55" />
        <rect x="${x}" y="${y}" width="${cardW}" height="2.5" fill="${style.a}" opacity="0.9" />
      `)}
      <text x="${x + 22}" y="${y + 34}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.text}">${esc(repo.name)}</text>
      <rect x="${bx}" y="${y + 18}" width="${badgeW}" height="21" rx="10.5" fill="${style.soft}" fill-opacity="${t.badgeBgOp}" stroke="${style.a}" stroke-opacity="${t.badgeStrokeOp}" />
      <text x="${bx + badgeW / 2}" y="${y + 31.8}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" letter-spacing="0.06em" fill="${style.txt}">${badge}</text>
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

  const label = model.usingPinned ? 'PINNED REPOSITORIES' : 'FEATURED REPOSITORIES';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="mp-t mp-d">
  <title id="mp-t">${esc(label)} — Auto-Synced</title>
  <desc id="mp-d">Auto-synced repository cards in Stark, Chaos, Web, and Storm accents.</desc>
  <defs>${marvelDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  <text x="20" y="28" font-family="${FONT_MONO}" font-size="10.4" font-weight="700" letter-spacing="0.11em" fill="${t.arcBright}">${esc(label)}  ·  AUTO-SYNCED</text>
  <text x="${W - 20}" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">Pin any repo on GitHub to assemble it here</text>
  ${cards}
</svg>`;
}

// 5. ORIGIN STORY & SUPERPOWERS (920 x 216)
function renderExperience(tn, t) {
  const W = 920;
  const H = 216;
  const left = { x: 16, y: 16, w: 520, h: 184 };
  const right = { x: 552, y: 16, w: 352, h: 184 };

  const pillars = [
    { x: right.x + 18, y: right.y + 52, title: 'Armor & Auth', sub: 'JWT · RBAC · IDOR', icon: 'shield', c: t.goldBright },
    { x: right.x + 182, y: right.y + 52, title: 'Chaos Data', sub: 'Postgres · Flyway', icon: 'hex', c: t.scarletBright },
    { x: right.x + 18, y: right.y + 114, title: 'Storm Uptime', sub: 'Locks · Audit Logs', icon: 'bolt', c: t.arcBright },
    { x: right.x + 182, y: right.y + 114, title: 'Web Stack', sub: 'React 18 · Docker', icon: 'web', c: t.webRed },
  ];

  const pSvg = pillars
    .map(
      (p) => `<rect x="${p.x}" y="${p.y}" width="152" height="52" rx="11" fill="${t.inset}" stroke="${p.c}" stroke-opacity="0.32" />
      ${icon(p.icon, p.x + 13, p.y + 16, 18, p.c, 1.9)}
      <text x="${p.x + 39}" y="${p.y + 23}" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="${t.text}">${esc(p.title)}</text>
      <text x="${p.x + 39}" y="${p.y + 39}" font-family="${FONT_MONO}" font-size="9" fill="${t.muted}">${esc(p.sub)}</text>`
    )
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="me-t me-d">
  <title id="me-t">Origin Story and Engineering Superpowers</title>
  <desc id="me-d">Infosys Springboard and IBM SkillsBuild experience timeline paired with four engineering focus areas.</desc>
  <defs>${marvelDefs(tn, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />

  ${cardFrame(left.x, left.y, left.w, left.h, 16, tn, t, `
    <rect x="${left.x}" y="${left.y}" width="${left.w}" height="${left.h}" fill="url(#meshGold-${tn})" opacity="0.45" />
    <rect x="${left.x}" y="${left.y}" width="${left.w}" height="2.5" fill="url(#bifrost-${tn})" />
  `)}
  <text x="${left.x + 22}" y="${left.y + 32}" font-family="${FONT_MONO}" font-size="10" font-weight="700" letter-spacing="0.1em" fill="${t.goldBright}">ORIGIN TIMELINE</text>
  <line x1="${left.x + 32}" y1="${left.y + 62}" x2="${left.x + 32}" y2="${left.y + 144}" stroke="url(#bifrost-${tn})" stroke-width="2" stroke-opacity="0.7" />

  <circle cx="${left.x + 32}" cy="${left.y + 62}" r="6" fill="${t.goldBright}" stroke="${t.card}" stroke-width="2" />
  <text x="${left.x + 50}" y="${left.y + 62}" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${t.text}">Infosys Springboard</text>
  <text x="${left.x + left.w - 22}" y="${left.y + 62}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.goldBright}">OCT – DEC 2025</text>
  <text x="${left.x + 50}" y="${left.y + 79}" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="${t.sub}">Backend Developer Trainee</text>
  <text x="${left.x + 50}" y="${left.y + 96}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">JWT-secured Spring Boot APIs, RBAC, @ControllerAdvice &amp; agile sprints.</text>

  <circle cx="${left.x + 32}" cy="${left.y + 132}" r="6" fill="${t.scarletBright}" stroke="${t.card}" stroke-width="2" />
  <text x="${left.x + 50}" y="${left.y + 132}" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${t.text}">IBM SkillsBuild (WBCEP)</text>
  <text x="${left.x + left.w - 22}" y="${left.y + 132}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.scarletBright}">JUL – AUG 2025</text>
  <text x="${left.x + 50}" y="${left.y + 149}" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="${t.sub}">Virtual Web Development Intern</text>
  <text x="${left.x + 50}" y="${left.y + 166}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">MERN ordering app, MongoDB validation, Postman contracts &amp; Git flow.</text>

  ${cardFrame(right.x, right.y, right.w, right.h, 16, tn, t, `
    <rect x="${right.x}" y="${right.y}" width="${right.w}" height="${right.h}" fill="url(#meshChaos-${tn})" opacity="0.65" />
    <rect x="${right.x}" y="${right.y}" width="${right.w}" height="2.5" fill="url(#chaosGrad-${tn})" />
  `)}
  <text x="${right.x + 20}" y="${right.y + 32}" font-family="${FONT_MONO}" font-size="10" font-weight="700" letter-spacing="0.1em" fill="${t.scarletBright}">ENGINEERING ARSENAL</text>
  ${pSvg}
</svg>`;
}

export function renderMarvelTheme(model) {
  const files = {};
  for (const tn of ['dark', 'light']) {
    const t = MARVEL_THEMES[tn];
    files[`bento-hero-${tn}.svg`] = renderHero(tn, t, model);
    files[`snake-${tn}.svg`] = renderSnake(tn, t, model);
    files[`arch-showcase-${tn}.svg`] = renderArch(tn, t, model);
    files[`projects-bento-${tn}.svg`] = renderProjects(tn, t, model);
    files[`experience-bento-${tn}.svg`] = renderExperience(tn, t);
  }
  return files;
}
