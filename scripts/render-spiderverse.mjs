// Clean Editorial Spider-Verse (Option A)
// Disciplined palette: Obsidian + Crimson + Iron Spider Gold + neutral ink (WCAG AA/AAA >= 4.5:1).
// Transparent root on every card except the opaque footer; cards float directly on GitHub's canvas.
// Strict >= 10.5px font floor, unified 24px editorial padding, clipped focal corner webs only.

const T = {
  dark: {
    card: '#11161F',
    inset: '#0B0F17',
    border: '#252F3F',
    text: '#F1F5F9',
    sub: '#CBD5E1',
    muted: '#94A3B8', // 6.6:1 on #11161F (AA+)
    accent: '#F87171', // Crimson text (6.4:1 on #11161F)
    accentStroke: '#EF4444',
    gold: '#FBBF24', // Iron Spider Gold text (10.7:1 on #11161F)
    goldStroke: '#F59E0B',
    silk: '#E2E8F0',
    badgeBgOp: '0.14',
    badgeStrokeOp: '0.52',
    heat: ['#161B24', '#4A1820', '#991B1B', '#DC2626', '#F59E0B'],
    heatStroke: '#334155',
    spiderBody: '#B91C1C',
    spiderAccent: '#FBBF24',
    spiderEye: '#F8FAFC',
  },
  light: {
    card: '#F8FAFC',
    inset: '#EEF2F7',
    border: '#CBD5E1',
    text: '#0F172A',
    sub: '#334155',
    muted: '#475569', // 7.4:1 on #F8FAFC (AAA)
    accent: '#B91C1C', // Crimson text (6.3:1 on #F8FAFC)
    accentStroke: '#DC2626',
    gold: '#92400E', // Gold text (7.0:1 on #F8FAFC)
    goldStroke: '#B45309',
    silk: '#64748B',
    badgeBgOp: '0.10',
    badgeStrokeOp: '0.42',
    heat: ['#E2E8F0', '#FECACA', '#F87171', '#DC2626', '#B45309'],
    heatStroke: '#94A3B8',
    spiderBody: '#991B1B',
    spiderAccent: '#B45309',
    spiderEye: '#FFFFFF',
  },
};

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif";
const FONT_MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const PAD = 24;

// Only icons that are actually drawn somewhere in the ten cards below.
const ICONS = {
  award: '<circle cx="12" cy="9" r="5" /><path d="m9.5 13.5-1.5 7 4-2 4 2-1.5-7" />',
  shield: '<path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" />',
  db: '<ellipse cx="12" cy="6" rx="7" ry="2.7" /><path d="M5 6v6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V6M5 12v6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7v-6" />',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />',
  layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" /><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />',
  server: '<rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /><path d="M7 7h.01M7 17h.01" />',
  globe: '<circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />',
  code: '<path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />',
  sense: '<path d="M4.5 12a7.5 7.5 0 0 1 15 0" /><path d="M7.5 12a4.5 4.5 0 0 1 9 0" /><circle cx="12" cy="12" r="1.4" />',
  web: '<circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.8" /><circle cx="12" cy="12" r="1.4" /><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />',
};

function icon(name, x, y, size, color, sw = 1.9) {
  const s = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${s.toFixed(4)})" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`;
}

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function plural(n, singular, pluralForm) {
  return Number(n) === 1 ? singular : pluralForm;
}

function fmtMonth(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function heatLevel(n) {
  return n <= 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : 4;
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

// Tasteful focal radial web (clipped inside cards, never behind dense text).
function focalWeb(cx, cy, maxR, stroke, opacity, quad = 'tr') {
  const angles = {
    tr: [186, 208, 230, 252],
    tl: [108, 130, 152, 174],
    bl: [8, 30, 52, 74],
    br: [286, 308, 330, 352],
  }[quad];
  let out = '';
  for (const a of angles) {
    const p = polar(cx, cy, maxR, a);
    out += `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${stroke}" stroke-width="1.25" stroke-opacity="${opacity}" stroke-linecap="round" />`;
  }
  for (const f of [0.28, 0.56, 0.84]) {
    const r = maxR * f;
    let d = '';
    angles.forEach((a, i) => {
      const p = polar(cx, cy, r, a);
      const mid = polar(cx, cy, r * 0.86, a - 11);
      d += i === 0 ? `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}` : ` Q ${mid.x.toFixed(1)} ${mid.y.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    });
    out += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="1.05" stroke-opacity="${(Number(opacity) * 0.82).toFixed(2)}" stroke-linecap="round" />`;
  }
  return out;
}

// Clean chamfered Spider-Tech badge.
function hexBadge(x, y, w, h, label, accent, textColor, t, opts = {}) {
  const cut = Math.min(h * 0.42, 9);
  const pts = `${(x + cut).toFixed(1)},${y.toFixed(1)} ${(x + w - cut).toFixed(1)},${y.toFixed(1)} ${(x + w).toFixed(1)},${(y + h / 2).toFixed(1)} ${(x + w - cut).toFixed(1)},${(y + h).toFixed(1)} ${(x + cut).toFixed(1)},${(y + h).toFixed(1)} ${x.toFixed(1)},${(y + h / 2).toFixed(1)}`;
  const fontSize = opts.fontSize ?? 11;
  const dot = opts.dot
    ? `<circle cx="${(x + cut + 6).toFixed(1)}" cy="${(y + h / 2).toFixed(1)}" r="3" fill="${opts.dotColor || accent}" class="${opts.pulse ? 'pulse' : ''}" />`
    : '';
  const tx = opts.textX ?? x + w / 2;
  const anchor = opts.textAnchor ?? 'middle';
  return `<polygon points="${pts}" fill="${opts.fill || accent}" fill-opacity="${opts.fillOp ?? t.badgeBgOp}" stroke="${accent}" stroke-opacity="${opts.strokeOp ?? t.badgeStrokeOp}" stroke-width="1.1" />${dot}<text x="${tx.toFixed(1)}" y="${(y + h / 2 + fontSize * 0.35).toFixed(1)}" text-anchor="${anchor}" font-family="${FONT_MONO}" font-size="${fontSize}" font-weight="700" letter-spacing="0.04em" fill="${textColor}">${esc(label)}</text>`;
}

function spiderSprite(t, scale = 1) {
  return `<g transform="scale(${scale})">
    <g fill="none" stroke="${t.spiderAccent}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="spider-legs">
      <path d="M -2 -3 L -9 -9 L -15 -5" /><path d="M -3 -1 L -12 -4 L -16 1" /><path d="M -3 1 L -11 5 L -14 10" /><path d="M -2 3 L -7 9 L -9 14" />
      <path d="M 2 -3 L 9 -9 L 15 -5" /><path d="M 3 -1 L 12 -4 L 16 1" /><path d="M 3 1 L 11 5 L 14 10" /><path d="M 2 3 L 7 9 L 9 14" />
    </g>
    <ellipse cx="0" cy="-3.5" rx="4.8" ry="5.9" fill="${t.spiderBody}" stroke="${t.spiderAccent}" stroke-width="0.9" />
    <circle cx="0" cy="4.2" r="3.6" fill="${t.card}" stroke="${t.spiderAccent}" stroke-width="0.9" />
    <path d="M -2.5 3.3 L -0.7 4.9 L -2.5 5.4 Z" fill="${t.spiderEye}" />
    <path d="M 2.5 3.3 L 0.7 4.9 L 2.5 5.4 Z" fill="${t.spiderEye}" />
    <circle cx="0" cy="-3.5" r="1.5" fill="${t.spiderAccent}" />
  </g>`;
}

function wrapText(text, maxChars, maxLines) {
  const cleaned = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return ['Public repository on GitHub.'];
  const words = cleaned.split(' ');
  const lines = [];
  let cur = '';
  let truncated = false;
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length <= maxChars) cur = next;
    else if (lines.length < maxLines - 1) {
      if (cur) lines.push(cur);
      cur = w;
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

function smoothAreaPaths(values, x0, y0, w, h) {
  const maxVal = Math.max(1, ...values);
  const stepX = values.length > 1 ? w / (values.length - 1) : w;
  const pts = values.map((v, i) => ({ x: x0 + i * stepX, y: y0 + h - (v / maxVal) * (h - 10), v }));
  if (!pts.length) return { line: '', area: '', pts };
  let line = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    line += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return {
    line,
    area: `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${(y0 + h).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(y0 + h).toFixed(1)} Z`,
    pts,
  };
}

function defs(tn, t) {
  return `
    <linearGradient id="accentRail-${tn}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.accentStroke}" />
      <stop offset="100%" stop-color="${t.goldStroke}" />
    </linearGradient>
    <radialGradient id="glowRed-${tn}" cx="85%" cy="15%" r="65%">
      <stop offset="0%" stop-color="${t.accentStroke}" stop-opacity="${tn === 'dark' ? '0.16' : '0.08'}" />
      <stop offset="100%" stop-color="${t.accentStroke}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowGold-${tn}" cx="15%" cy="85%" r="60%">
      <stop offset="0%" stop-color="${t.goldStroke}" stop-opacity="${tn === 'dark' ? '0.11' : '0.06'}" />
      <stop offset="100%" stop-color="${t.goldStroke}" stop-opacity="0" />
    </radialGradient>`;
}

function cardBg(x, y, w, h, rx, tn, t, extra = '') {
  const inner = String(extra).trim();
  return `<clipPath id="cl-${x}-${y}-${w}-${h}-${tn}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" /></clipPath>
  <g clip-path="url(#cl-${x}-${y}-${w}-${h}-${tn})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${t.card}" />${inner ? `\n    ${inner}` : ''}
  </g>
  <rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="${rx}" fill="none" stroke="${t.border}" stroke-width="1" />`;
}

// ---------------------------------------------------------------------------
// 1. CALM EDITORIAL HERO (920 x 216) — transparent root, 3-ring counter-rotating Activity Core.
// ---------------------------------------------------------------------------
function renderHero(tn, t, model) {
  const W = 920;
  const H = 216;
  const hW = 588;
  const rX = hW + 16; // 604
  const rW = W - rX; // 316
  const cfg = model.config;
  const { streaks } = model;

  const rcx = rX + 94;
  const rcy = 118;
  let outerSegs = '';
  for (let i = 0; i < 8; i++) {
    const s = i * 45 + 6;
    const lit = i < Math.max(4, Math.round(Math.min(1, model.totalContributions / 450) * 8));
    outerSegs += `<path d="${arcPath(0, 0, 62, s, s + 33)}" fill="none" stroke="${lit ? (i % 2 === 0 ? t.goldStroke : t.accentStroke) : t.inset}" stroke-width="7.5" stroke-linecap="round" />`;
  }
  const midEnd = 360 * Math.min(1, Math.max(0.32, streaks.longest / 30));
  const innerSegs = [0, 120, 240]
    .map((a) => `<path d="${arcPath(0, 0, 41, a + 10, a + 95)}" fill="none" stroke="${t.gold}" stroke-width="2.5" stroke-linecap="round" opacity="0.9" />`)
    .join('');
  const badgeW = 152;
  const badgeX = hW - PAD - badgeW;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="eh-t eh-d">
  <title id="eh-t">${esc(cfg.displayName)} — ${esc(cfg.role)}</title>
  <desc id="eh-d">${esc(cfg.motto)} ${model.totalContributions} contributions in the last year, a ${streaks.longest}-day longest streak, and ${streaks.activeDays} ${plural(streaks.activeDays, 'active day', 'active days')}.</desc>
  <style>
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
    .pulse { animation: pulse 2s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) { .pulse { animation: none !important; } .smil-rot { display: none; } }
  </style>
  <defs>${defs(tn, t)}</defs>

  <!-- LEFT: HERO IDENTITY -->
  ${cardBg(0, 0, hW, H, 16, tn, t, `
    <rect x="0" y="0" width="${hW}" height="${H}" fill="url(#glowRed-${tn})" />
    ${focalWeb(hW, 0, 180, t.silk, tn === 'dark' ? '0.26' : '0.22', 'tr')}
    <rect x="0" y="0" width="${hW}" height="3.5" fill="url(#accentRail-${tn})" />`)}

  <text x="${PAD}" y="38" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.accent}">@${esc(String(cfg.handle).toUpperCase())}</text>
  ${hexBadge(badgeX, 20, badgeW, 26, cfg.statusLabel, t.accentStroke, t.accent, t, { dot: true, pulse: true, dotColor: t.gold, textX: badgeX + 31, textAnchor: 'start', fontSize: 10.5 })}

  <text x="${PAD}" y="96" font-family="${FONT_SANS}" font-size="48" font-weight="800" letter-spacing="-0.03em" fill="${t.text}">${esc(cfg.displayName)}</text>
  <text x="${PAD}" y="126" font-family="${FONT_SANS}" font-size="16" font-weight="600" fill="${t.sub}">${esc(cfg.role)}  ·  ${esc(cfg.stackLine)}</text>
  <line x1="${PAD}" y1="142" x2="${PAD + 3}" y2="158" stroke="${t.accentStroke}" stroke-width="2.5" stroke-linecap="round" />
  <text x="${PAD + 12}" y="155" font-family="${FONT_SANS}" font-size="13" font-style="italic" fill="${t.muted}">“${esc(cfg.motto)}”</text>

  <text x="${PAD}" y="190" font-family="${FONT_MONO}" font-size="11.2" fill="${t.muted}">${esc(cfg.location)}   ·   <tspan fill="${t.gold}" font-weight="700">${esc(cfg.education)}</tspan></text>

  <!-- RIGHT: 3-RING COUNTER-ROTATING ACTIVITY CORE (outer CW 16s, middle CCW 11s, inner CW 7.5s) -->
  ${cardBg(rX, 0, rW, H, 16, tn, t, `
    <rect x="${rX}" y="0" width="${rW}" height="${H}" fill="url(#glowGold-${tn})" />
    <rect x="${rX}" y="0" width="${rW}" height="3.5" fill="url(#accentRail-${tn})" />`)}
  <text x="${rX + PAD}" y="34" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.gold}">ACTIVITY CORE</text>
  <text x="${rX + rW - PAD}" y="34" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">12 MO</text>

  <g transform="translate(${rcx}, ${rcy})">
    <!-- Outer segmented ring: CLOCKWISE (16s) -->
    <g>
      <circle cx="0" cy="0" r="62" fill="none" stroke="${t.inset}" stroke-width="7.5" />
      ${outerSegs}
      <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="16s" repeatCount="indefinite" class="smil-rot" />
    </g>
    <!-- Middle arc: COUNTER-CLOCKWISE (11s) -->
    <g>
      <circle cx="0" cy="0" r="50.5" fill="none" stroke="${t.inset}" stroke-width="5.5" />
      <path d="${arcPath(0, 0, 50.5, 0, midEnd)}" fill="none" stroke="${t.silk}" stroke-width="5.5" stroke-linecap="round" />
      <animateTransform attributeName="transform" type="rotate" from="360 0 0" to="0 0 0" dur="11s" repeatCount="indefinite" class="smil-rot" />
    </g>
    <!-- Inner core ring: CLOCKWISE (7.5s) -->
    <g>
      <circle cx="0" cy="0" r="41" fill="${t.inset}" stroke="${t.border}" stroke-width="1" />
      ${innerSegs}
      <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="7.5s" repeatCount="indefinite" class="smil-rot" />
    </g>
    <text x="0" y="6" text-anchor="middle" font-family="${FONT_SANS}" font-size="24" font-weight="800" fill="${t.text}">${model.totalContributions}</text>
    <text x="0" y="21" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.5" font-weight="600" fill="${t.gold}">1Y</text>
  </g>

  <text x="${rX + 186}" y="82" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">STREAK</text>
  <text x="${rX + 186}" y="104" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="${t.gold}">${streaks.longest}d</text>
  <text x="${rX + 186}" y="136" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">ACTIVE</text>
  <text x="${rX + 186}" y="158" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="${t.text}">${streaks.activeDays}d</text>
  <text x="${rX + 186}" y="186" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">${model.publicRepoCount} ${plural(model.publicRepoCount, 'repo', 'repos')} · ${model.totalStars}★</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 2. AIRY 3-COLUMN METRICS STRIP (920 x 192) — 24px padding, bottom baseline y = 170.
// ---------------------------------------------------------------------------
function renderMetricsStrip(tn, t, model) {
  const W = 920;
  const H = 192;
  const gap = 16;
  const cW = (W - gap * 2) / 3; // 296
  const x0 = 0;
  const x1 = cW + gap; // 312
  const x2 = x1 + cW + gap; // 624

  // Card 1: stack donut + rows
  const langs = model.topLanguages.slice(0, 3);
  const tot = langs.reduce((a, l) => a + l.pct, 0) || 100;
  const langCols = [t.goldStroke, t.accentStroke, t.silk];
  const dr = 42;
  const dcx = x0 + PAD + dr + 4.5;
  const dcy = 112;
  let ca = 0;
  const arcs = langs.map((l, i) => {
    const sw = Math.max(8, (l.pct / tot) * 360 - 6);
    const d = arcPath(dcx, dcy, dr, ca + 3, ca + 3 + sw);
    ca += (l.pct / tot) * 360;
    return `<path d="${d}" fill="none" stroke="${langCols[i % 3]}" stroke-width="9" stroke-linecap="round" />`;
  }).join('');
  const topL = langs[0] || { name: '—', pct: 0 };
  const langRows = langs.map((l, i) => {
    const ly = 98 + i * 36;
    return `<circle cx="${x0 + 134}" cy="${ly - 4}" r="4.5" fill="${langCols[i % 3]}" />
    <text x="${x0 + 146}" y="${ly}" font-family="${FONT_SANS}" font-size="13" font-weight="600" fill="${t.text}">${esc(l.name)}</text>
    <text x="${x0 + cW - PAD}" y="${ly}" text-anchor="end" font-family="${FONT_MONO}" font-size="12" fill="${t.muted}">${l.pct.toFixed(0)}%</text>`;
  }).join('\n');

  // Card 2: full 52/53-week velocity sparkline
  const weekly = model.weeks.slice(-53).map((w) => (w.contributionDays || []).reduce((s, d) => s + d.contributionCount, 0));
  const peak = weekly.length ? Math.max(...weekly) : 0;
  const peakIdx = weekly.indexOf(peak);
  const sparkX = x1 + PAD;
  const sparkW = cW - PAD * 2;
  const { line, area, pts } = smoothAreaPaths(weekly, sparkX, 62, sparkW, 76);
  const pk = pts[peakIdx];
  const pkDot = pk
    ? `<circle cx="${pk.x.toFixed(1)}" cy="${pk.y.toFixed(1)}" r="4.2" fill="${t.gold}" stroke="${t.card}" stroke-width="1.5" />`
    : '';

  // Card 3: problem solving
  const cp = model.competitive;
  const barW = cW - PAD * 2;
  const lcPct = Math.min(100, (cp.leetcode.rating / 2200) * 100);
  const ccPct = Math.min(100, (cp.codechef.rating / 2200) * 100);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ms-t ms-d">
  <title id="ms-t">Languages, Velocity, and Problem Solving</title>
  <desc id="ms-d">Top stack languages, 52-week commit velocity with a peak of ${peak} per week, and ${cp.totalSolved}+ competitive programming problems solved.</desc>
  <defs>
    ${defs(tn, t)}
    <linearGradient id="area-${tn}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.accentStroke}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${t.accentStroke}" stop-opacity="0.01" />
    </linearGradient>
  </defs>

  <!-- CARD 1: STACK -->
  ${cardBg(x0, 0, cW, H, 16, tn, t)}
  <text x="${x0 + PAD}" y="34" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.gold}">STACK</text>
  <text x="${x0 + cW - PAD}" y="34" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">TOP 3</text>
  <circle cx="${dcx}" cy="${dcy}" r="${dr}" fill="none" stroke="${t.inset}" stroke-width="9" />
  ${arcs}
  <text x="${dcx}" y="${dcy + 4}" text-anchor="middle" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="${t.text}">${topL.pct.toFixed(0)}%</text>
  <text x="${dcx}" y="${dcy + 20}" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">${esc(topL.name)}</text>
  ${langRows}

  <!-- CARD 2: COMMIT VELOCITY (full 52/53 weeks) -->
  ${cardBg(x1, 0, cW, H, 16, tn, t)}
  <text x="${x1 + PAD}" y="34" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.accent}">VELOCITY</text>
  <text x="${x1 + cW - PAD}" y="34" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${t.text}">52 WK</text>
  <line x1="${sparkX}" y1="138" x2="${sparkX + sparkW}" y2="138" stroke="${t.border}" />
  <path d="${area}" fill="url(#area-${tn})" />
  <path d="${line}" fill="none" stroke="${t.accentStroke}" stroke-width="2.5" stroke-linecap="round" />
  ${pkDot}
  <text x="${x1 + PAD}" y="170" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">${model.commits} <tspan font-weight="400" fill="${t.muted}">${plural(model.commits, 'commit', 'commits')}</tspan></text>
  <text x="${x1 + cW - PAD}" y="170" text-anchor="end" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">${model.prs} <tspan font-weight="400" fill="${t.muted}">${plural(model.prs, 'PR', 'PRs')}</tspan></text>

  <!-- CARD 3: PROBLEM SOLVING -->
  ${cardBg(x2, 0, cW, H, 16, tn, t)}
  <text x="${x2 + PAD}" y="34" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.gold}">PROBLEM SOLVING</text>
  <text x="${x2 + cW - PAD}" y="34" text-anchor="end" font-family="${FONT_MONO}" font-size="13" font-weight="800" fill="${t.text}">${cp.totalSolved}+</text>

  <text x="${x2 + PAD}" y="76" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">LeetCode</text>
  <text x="${x2 + cW - PAD}" y="76" text-anchor="end" font-family="${FONT_MONO}" font-size="12.5" font-weight="700" fill="${t.gold}">${cp.leetcode.rating}</text>
  <rect x="${x2 + PAD}" y="86" width="${barW}" height="7" rx="3.5" fill="${t.inset}" />
  <rect x="${x2 + PAD}" y="86" width="${((barW * lcPct) / 100).toFixed(1)}" height="7" rx="3.5" fill="${t.goldStroke}" />
  <text x="${x2 + PAD}" y="109" font-family="${FONT_MONO}" font-size="10.8" fill="${t.muted}">${cp.leetcode.solved}+ solved · ${cp.leetcode.contests} ${plural(cp.leetcode.contests, 'contest', 'contests')}</text>

  <text x="${x2 + PAD}" y="138" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">CodeChef</text>
  <text x="${x2 + cW - PAD}" y="138" text-anchor="end" font-family="${FONT_MONO}" font-size="12.5" font-weight="700" fill="${t.accent}">${cp.codechef.rating}</text>
  <rect x="${x2 + PAD}" y="148" width="${barW}" height="7" rx="3.5" fill="${t.inset}" />
  <rect x="${x2 + PAD}" y="148" width="${((barW * ccPct) / 100).toFixed(1)}" height="7" rx="3.5" fill="${t.accentStroke}" />
  <text x="${x2 + PAD}" y="170" font-family="${FONT_MONO}" font-size="10.8" fill="${t.muted}">${cp.codechef.solved}+ solved · peak ${cp.codechef.maxRating}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 3. ACTIVE SPRINTS CONTRIBUTION WEB (920 x dynamic) — only non-empty weeks, lush balanced tiles,
//    muted spacer columns across calendar jumps > 2 weeks, animated spider hunt.
// ---------------------------------------------------------------------------
function renderSpiderPrey(tn, t, model) {
  const W = 920;
  const gridX0 = 128;
  const gridRight = W - PAD; // 896
  const avail = gridRight - gridX0; // 768
  const gridY0 = 66;

  const weeks = model.weeks.slice(-53).map((w, idx) => ({ idx, days: w.contributionDays || [] }));
  const activeWeeks = weeks.filter((w) => w.days.some((d) => (d.contributionCount || 0) > 0));

  // Legend strictly inside x <= 896.
  const legendRight = W - PAD;
  const tileW = 11;
  const tileGap = 3;
  const tilesW = 5 * tileW + 4 * tileGap;
  const tilesX = legendRight - 28 - tilesW;
  const legend = `<text x="${(tilesX - 8).toFixed(1)}" y="30" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">Less</text>
  ${t.heat.map((c, i) => `<rect x="${(tilesX + i * (tileW + tileGap)).toFixed(1)}" y="19" width="${tileW}" height="${tileW}" rx="2.5" fill="${c}" stroke="${t.heatStroke}" stroke-width="0.7" />`).join('')}
  <text x="${legendRight}" y="30" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">More</text>`;

  const header = `${icon('web', 24, 18, 17, t.accent, 2)}
  <text x="48" y="31" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.text}">CONTRIBUTION WEB</text>
  <text x="184" y="31" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">active sprints · capture → consume → respawn</text>
  ${legend}`;

  if (!activeWeeks.length) {
    const H = 198;
    const webOp = tn === 'dark' ? '0.32' : '0.26';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sp-t sp-d">
  <title id="sp-t">Active Sprints Contribution Web</title>
  <desc id="sp-d">No active contribution weeks yet.</desc>
  <defs>${defs(tn, t)}</defs>
  ${cardBg(0, 0, W, H, 16, tn, t, `
    ${focalWeb(0, H / 2, 118, t.silk, webOp, 'bl')}
    ${focalWeb(0, H / 2, 118, t.silk, webOp, 'tl')}
    <rect x="0" y="0" width="${W}" height="3" fill="url(#accentRail-${tn})" />`)}
  ${header}
  <circle cx="58" cy="114" r="20" fill="${t.inset}" stroke="${t.silk}" stroke-opacity="0.45" stroke-dasharray="4 4" />
  <g transform="translate(58, 114) rotate(90)">${spiderSprite(t, 1.02)}</g>
  <text x="128" y="120" font-family="${FONT_SANS}" font-size="14" font-weight="600" fill="${t.muted}">No active contribution weeks yet — the web starts spinning on the first commit.</text>
</svg>`;
  }

  const columns = [];
  let prevIdx = null;
  for (const w of activeWeeks) {
    if (prevIdx !== null && w.idx - prevIdx > 2) columns.push({ gap: true });
    columns.push({ gap: false, days: w.days, weekIndex: w.idx });
    prevIdx = w.idx;
  }

  const step = Math.min(27, avail / columns.length);
  const tileGapPx = Math.max(3, Math.min(8, step * 0.2));
  const cell = step - tileGapPx;
  const rx = Math.max(2.8, cell * 0.22);
  const gridW = columns.length * step - tileGapPx;
  const gridX = gridX0 + (avail - gridW) / 2;
  const gridY = gridY0;
  const gridH = 7 * cell + 6 * tileGapPx;
  const H = Math.max(198, Math.ceil(gridY + gridH + 26));
  const nestX = 58;
  const nestY = gridY + gridH / 2;
  const nestR = Math.max(20, Math.min(30, cell * 0.75));

  const rects = [];
  const months = [];
  const active = [];
  let lastMonth = -1;
  let lastLabelX = -Infinity;
  columns.forEach((col, ci) => {
    const colX = gridX + ci * step;
    if (col.gap) {
      const gx = (colX + step / 2).toFixed(1);
      rects.push(`<line x1="${gx}" y1="${(gridY + 4).toFixed(1)}" x2="${gx}" y2="${(gridY + gridH - 4).toFixed(1)}" stroke="${t.border}" stroke-width="1.4" stroke-dasharray="3 5" stroke-linecap="round" />`);
      return;
    }
    const first = col.days[0];
    if (first) {
      const m = new Date(first.date + 'T00:00:00Z').getUTCMonth();
      if (m !== lastMonth) {
        lastMonth = m;
        if (colX - lastLabelX >= 32 && colX <= gridRight - 28) {
          months.push(`<text x="${colX.toFixed(1)}" y="${gridY - 10}" font-family="${FONT_MONO}" font-size="10.5" fill="${t.muted}">${MONTHS[m]}</text>`);
          lastLabelX = colX;
        }
      }
    }
    for (const d of col.days) {
      const x = colX;
      const y = gridY + d.weekday * (cell + tileGapPx);
      rects.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" rx="${rx.toFixed(1)}" fill="${t.heat[heatLevel(d.contributionCount)]}" stroke="${t.heatStroke}" stroke-width="1" />`);
      if (d.contributionCount > 0) {
        active.push({ x, y, cx: x + cell / 2, cy: y + cell / 2, col: ci, weekIndex: col.weekIndex, count: d.contributionCount });
      }
    }
  });

  // Pick the three juiciest spaced-out contribution cells as spider prey.
  const ranked = [...active].sort((a, b) => b.count - a.count);
  const prey = [];
  for (const cand of ranked) {
    if (prey.length >= 3) break;
    if (prey.every((p) => Math.abs(p.weekIndex - cand.weekIndex) >= 6)) prey.push(cand);
  }
  for (const cand of ranked) {
    if (prey.length >= 3) break;
    if (!prey.includes(cand)) prey.push(cand);
  }

  const slot = 5.4;
  const totalDur = prey.length * slot;
  const spX = [];
  const spY = [];
  const spRot = [];
  const spKt = [];
  const spScale = [];
  const spriteScale = Math.min(1.45, Math.max(0.95, cell / 20));
  const dragSize = cell * 1.15;
  const crumbR = Math.max(2.4, cell * 0.085);
  const crumbDist = Math.max(24, cell * 1.9);
  const emptyR = Math.max(5, cell * 0.45);

  const huntLayers = prey.map((p, idx) => {
    const base = idx * slot;
    const kt = (o) => Number(Math.min(0.9995, Math.max(0.0005, (base + o) / totalDur)).toFixed(4));
    const kStart = kt(0.01);
    const kShoot = kt(0.45);
    const kArr = kt(1.25);
    const kGrab = kt(1.6);
    const kNest = kt(2.7);
    const kE1 = kt(3.05);
    const kE2 = kt(3.4);
    const kE3 = kt(3.75);
    const kDone = kt(4.15);
    const kBloomStart = kt(4.6);
    const kRegrow = kt(5.25);
    const kBloomEnd = kt(5.32);
    const angOut = Number(((Math.atan2(p.cy - nestY, p.cx - nestX) * 180) / Math.PI + 90).toFixed(1));
    spKt.push(kStart, kShoot, kArr, kGrab, kNest, kE1, kE2, kE3, kDone, kRegrow);
    spX.push(nestX, nestX, p.cx, p.cx, nestX, nestX, nestX, nestX, nestX, nestX);
    spY.push(nestY, nestY, p.cy, p.cy, nestY, nestY, nestY, nestY, nestY, nestY);
    spRot.push(angOut, angOut, angOut, angOut + 180, angOut, angOut, angOut, angOut, angOut, angOut);
    spScale.push(1, 1, 1, 1.06, 1.08, 1.24, 1.04, 1.22, 1.02, 1);

    const crumbs = [0, 72, 144, 216, 288]
      .map((a) => {
        const rad = (a * Math.PI) / 180;
        const ex = (nestX + Math.cos(rad) * crumbDist).toFixed(1);
        const ey = (nestY + Math.sin(rad) * crumbDist).toFixed(1);
        return `<circle cx="${nestX}" cy="${nestY}" r="${crumbR.toFixed(1)}" fill="${t.gold}" opacity="0"><animate attributeName="cx" values="${nestX};${nestX};${ex};${nestX};${nestX}" keyTimes="0;${kNest};${kE2};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" /><animate attributeName="cy" values="${nestY};${nestY};${ey};${nestY};${nestY}" keyTimes="0;${kNest};${kE2};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" /><animate attributeName="opacity" values="0;0;0.95;0;0" keyTimes="0;${kNest};${kE1};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" /></circle>`;
      })
      .join('');

    return `
    <rect x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" rx="${rx.toFixed(1)}" fill="${t.inset}" stroke="${t.gold}" stroke-width="1.6" stroke-dasharray="3 2" opacity="0">
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;${kGrab};${kBloomStart};${kBloomEnd};1" dur="${totalDur}s" repeatCount="indefinite" />
    </rect>
    <circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="${emptyR.toFixed(1)}" fill="none" stroke="${t.silk}" stroke-width="1.6" opacity="0">
      <animate attributeName="r" values="${emptyR.toFixed(1)};${emptyR.toFixed(1)};${(emptyR * 3).toFixed(1)};${(emptyR * 3).toFixed(1)};${emptyR.toFixed(1)}" keyTimes="0;${kBloomStart};${kRegrow};${kBloomEnd};1" dur="${totalDur}s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;0;0.9;0;0" keyTimes="0;${kBloomStart};${kRegrow};${kBloomEnd};1" dur="${totalDur}s" repeatCount="indefinite" />
    </circle>
    <line x1="${nestX}" y1="${nestY}" x2="${nestX}" y2="${nestY}" stroke="${t.silk}" stroke-width="1.6" stroke-dasharray="3 1" stroke-linecap="round">
      <animate attributeName="x2" values="${nestX};${nestX};${p.cx.toFixed(1)};${p.cx.toFixed(1)};${nestX};${nestX};${nestX}" keyTimes="0;${kStart};${kShoot};${kGrab};${kNest};${kE1};1" dur="${totalDur}s" repeatCount="indefinite" />
      <animate attributeName="y2" values="${nestY};${nestY};${p.cy.toFixed(1)};${p.cy.toFixed(1)};${nestY};${nestY};${nestY}" keyTimes="0;${kStart};${kShoot};${kGrab};${kNest};${kE1};1" dur="${totalDur}s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;0;0.9;0.95;0.9;0;0" keyTimes="0;${kStart};${kShoot};${kGrab};${kNest};${kE1};1" dur="${totalDur}s" repeatCount="indefinite" />
    </line>
    <g opacity="0">
      <animateTransform attributeName="transform" type="translate" values="${p.cx.toFixed(1)} ${p.cy.toFixed(1)};${p.cx.toFixed(1)} ${p.cy.toFixed(1)};${p.cx.toFixed(1)} ${p.cy.toFixed(1)};${nestX} ${nestY};${nestX} ${nestY};${nestX} ${nestY}" keyTimes="0;${kArr};${kGrab};${kNest};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${kArr};${kGrab};${kE3};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
      <g>
        <animateTransform attributeName="transform" type="scale" values="1;1;1;0.78;0.5;0.18;0;0" keyTimes="0;${kGrab};${kNest};${kE1};${kE2};${kE3};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
        <rect x="${(-dragSize / 2).toFixed(1)}" y="${(-dragSize / 2).toFixed(1)}" width="${dragSize.toFixed(1)}" height="${dragSize.toFixed(1)}" rx="${rx.toFixed(1)}" fill="${t.gold}" stroke="${t.accentStroke}" stroke-width="1.4" />
        <path d="M ${(-dragSize * 0.34).toFixed(1)} ${(-dragSize * 0.24).toFixed(1)} L ${(dragSize * 0.34).toFixed(1)} ${(dragSize * 0.24).toFixed(1)} M ${(-dragSize * 0.34).toFixed(1)} ${(dragSize * 0.24).toFixed(1)} L ${(dragSize * 0.34).toFixed(1)} ${(-dragSize * 0.24).toFixed(1)}" stroke="${t.silk}" stroke-width="1.3" stroke-linecap="round" />
      </g>
    </g>
    <circle cx="${nestX}" cy="${nestY}" r="${nestR.toFixed(1)}" fill="none" stroke="${t.accent}" stroke-width="1.8" opacity="0">
      <animate attributeName="r" values="${nestR.toFixed(1)};${nestR.toFixed(1)};${(nestR * 2.2).toFixed(1)};${(nestR * 1.15).toFixed(1)};${nestR.toFixed(1)}" keyTimes="0;${kNest};${kE2};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;0;0.9;0;0" keyTimes="0;${kNest};${kE1};${kDone};1" dur="${totalDur}s" repeatCount="indefinite" />
    </circle>
    ${crumbs}`;
  }).join('\n');

  const ktAll = [0, ...spKt, 1];
  for (let i = 1; i < ktAll.length; i++) if (ktAll[i] <= ktAll[i - 1]) ktAll[i] = Math.min(1, ktAll[i - 1] + 0.0002);
  const pad = (a) => [a[0], ...a, a[a.length - 1]];
  const posValues = pad(spX.map((x, i) => `${x.toFixed(1)} ${spY[i].toFixed(1)}`)).join(';');
  const webOp = tn === 'dark' ? '0.32' : '0.26';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sp-t sp-d">
  <title id="sp-t">Active Sprints Contribution Web</title>
  <desc id="sp-d">${activeWeeks.length} active ${plural(activeWeeks.length, 'week', 'weeks')} with ${model.totalContributions} contributions. A spider shoots silk, hollows the top contribution cells, drags them home, consumes them with energy crumbs, and lets each cell bloom back.</desc>
  <style>
    @keyframes scurry { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.84); } }
    .spider-legs { transform-box: fill-box; transform-origin: center; animation: scurry 0.28s ease-in-out infinite; }
    .static-spider { display: none; }
    @media (prefers-reduced-motion: reduce) {
      .hunt-anim { display: none; }
      .spider-legs { animation: none !important; }
      .static-spider { display: inline !important; }
    }
  </style>
  <defs>${defs(tn, t)}</defs>

  ${cardBg(0, 0, W, H, 16, tn, t, `
    ${focalWeb(0, nestY, 118, t.silk, webOp, 'bl')}
    ${focalWeb(0, nestY, 118, t.silk, webOp, 'tl')}
    <rect x="0" y="0" width="${W}" height="3" fill="url(#accentRail-${tn})" />`)}

  ${header}

  <circle cx="${nestX}" cy="${nestY}" r="${nestR.toFixed(1)}" fill="${t.inset}" stroke="${t.silk}" stroke-opacity="0.45" stroke-dasharray="4 4" />
  ${months.join('\n  ')}
  ${rects.join('\n  ')}
  <g class="hunt-anim">
    ${huntLayers}
    <g>
      <animateTransform attributeName="transform" type="translate" values="${posValues}" keyTimes="${ktAll.join(';')}" dur="${totalDur}s" repeatCount="indefinite" />
      <g>
        <animateTransform attributeName="transform" type="rotate" values="${pad(spRot).join(';')}" keyTimes="${ktAll.join(';')}" dur="${totalDur}s" repeatCount="indefinite" />
        <g>
          <animateTransform attributeName="transform" type="scale" values="${pad(spScale).join(';')}" keyTimes="${ktAll.join(';')}" dur="${totalDur}s" repeatCount="indefinite" />
          ${spiderSprite(t, spriteScale)}
        </g>
      </g>
    </g>
  </g>
  <g class="static-spider" transform="translate(${nestX}, ${nestY}) rotate(90)">${spiderSprite(t, spriteScale)}</g>
</svg>`;
}

// ---------------------------------------------------------------------------
// 4. CLEAN UNIFIED PROJECT CARD (920 x 296) — highlights at 28 + col*446, text at px + 14.
// ---------------------------------------------------------------------------
function renderProjectCard(tn, t, spec, repoData) {
  const W = 920;
  const H = 296;
  const accentText = spec.useGold ? t.gold : t.accent;
  const accentStroke = spec.useGold ? t.goldStroke : t.accentStroke;

  const nodesSvg = spec.nodes.map((n, i) => {
    const nx = 28 + i * 220;
    const nw = 204;
    const arrow = i < 3
      ? `<line x1="${nx + nw + 2}" y1="120" x2="${nx + 218}" y2="120" stroke="${accentStroke}" stroke-width="1.8" stroke-opacity="0.65" />
         <circle r="3.8" fill="${accentText}" class="pkt"><animateMotion dur="1.3s" begin="${i * 0.32}s" repeatCount="indefinite" path="M ${nx + nw} 120 L ${nx + 220} 120" /></circle>`
      : '';
    return `<rect x="${nx}" y="86" width="${nw}" height="68" rx="12" fill="${t.inset}" stroke="${t.border}" stroke-width="1" />
    <rect x="${nx}" y="86" width="${nw}" height="3" rx="1.5" fill="${accentStroke}" />
    ${icon(n.icon, nx + 14, 102, 18, accentText, 1.9)}
    <text x="${nx + 40}" y="116" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${t.text}">${esc(n.title)}</text>
    <text x="${nx + 14}" y="139" font-family="${FONT_MONO}" font-size="11" fill="${t.muted}">${esc(n.sub)}</text>
    ${arrow}`;
  }).join('\n');

  const pointsSvg = spec.highlights.map((h, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const px = 28 + col * 446;
    const py = 186 + row * 38;
    return `<circle cx="${px}" cy="${py - 4}" r="3.5" fill="${accentText}" />
    <text x="${px + 14}" y="${py}" font-family="${FONT_SANS}" font-size="12.5" fill="${t.text}"><tspan font-weight="700">${esc(h.title)}:</tspan> <tspan fill="${t.muted}">${esc(h.desc)}</tspan></text>`;
  }).join('\n');

  const lang = repoData.primaryLanguage?.name || '—';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="pc-${spec.id}-t pc-${spec.id}-d">
  <title id="pc-${spec.id}-t">${esc(spec.name)}</title>
  <desc id="pc-${spec.id}-d">${esc(spec.subtitle)}.</desc>
  <style>@media (prefers-reduced-motion: reduce) { .pkt { display: none; } }</style>
  <defs>${defs(tn, t)}</defs>

  ${cardBg(0, 0, W, H, 16, tn, t, `
    <rect x="0" y="0" width="${W}" height="3.5" fill="${accentStroke}" />
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${spec.useGold ? 'glowGold' : 'glowRed'}-${tn})" opacity="0.7" />`)}

  <text x="28" y="42" font-family="${FONT_SANS}" font-size="24" font-weight="800" fill="${t.text}">${esc(spec.name)}</text>
  <text x="${spec.subX}" y="40" font-family="${FONT_SANS}" font-size="13.5" fill="${t.muted}">${esc(spec.subtitle)}</text>
  ${hexBadge(W - 148, 20, 120, 26, 'LIVE DEMO', accentStroke, accentText, t, { dot: true, textX: W - 118, textAnchor: 'start', fontSize: 10.5 })}

  ${nodesSvg}
  ${pointsSvg}

  <line x1="28" y1="252" x2="${W - 28}" y2="252" stroke="${t.border}" />
  <text x="28" y="276" font-family="${FONT_MONO}" font-size="11" fill="${t.muted}">${esc(spec.stack)}</text>
  <text x="${W - 28}" y="276" text-anchor="end" font-family="${FONT_MONO}" font-size="11" fill="${t.text}">${esc(lang)}  ·  ${repoData.stargazerCount ?? 0}★  ·  ${repoData.forkCount ?? 0} ${plural(repoData.forkCount ?? 0, 'fork', 'forks')}  ·  <tspan fill="${t.muted}">${esc(fmtMonth(repoData.pushedAt ?? null))}</tspan></text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 5. ACTION BUTTONS (296 x 62 top trio, 452 x 62 project pairs) — polygon y=6..56, dots inset at 3.5.
// ---------------------------------------------------------------------------
function renderButton(tn, t, cfg) {
  const W = cfg.wide ? 452 : 296;
  const H = 62;
  const top = 6;
  const bottom = 56;
  const mid = 31;
  const inset = 0;
  const cut = 12;
  const pts = `${inset + cut},${top} ${W - inset - cut},${top} ${W - inset},${mid} ${W - inset - cut},${bottom} ${inset + cut},${bottom} ${inset},${mid}`;
  const iconSize = 21;

  let content;
  if (cfg.wide) {
    const titleW = cfg.title.length * 7.9;
    const blockW = iconSize + 10 + titleW;
    const left = (W - blockW) / 2;
    content = `${icon(cfg.icon, left.toFixed(1), 17, iconSize, cfg.textAccent, 2)}
    <text x="${(left + iconSize + 10).toFixed(1)}" y="27" font-family="${FONT_SANS}" font-size="14" font-weight="800" fill="${t.text}">${esc(cfg.title)}</text>
    <text x="${W / 2}" y="44" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.8" font-weight="600" letter-spacing="0.04em" fill="${cfg.textAccent}">${esc(cfg.sub)}</text>`;
  } else {
    content = `${icon(cfg.icon, 24, 17, iconSize, cfg.textAccent, 2)}
    <text x="58" y="27" font-family="${FONT_SANS}" font-size="14" font-weight="800" fill="${t.text}">${esc(cfg.title)}</text>
    <text x="58" y="44" font-family="${FONT_MONO}" font-size="10.8" font-weight="600" letter-spacing="0.04em" fill="${cfg.textAccent}">${esc(cfg.sub)}</text>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.title)} — ${esc(cfg.sub)}">
  <polygon points="${pts}" fill="${t.card}" stroke="${cfg.stroke}" stroke-opacity="0.68" stroke-width="1.3" />
  <circle cx="3.5" cy="${mid}" r="1.8" fill="${cfg.stroke}" />
  <circle cx="${W - 3.5}" cy="${mid}" r="1.8" fill="${cfg.stroke}" />
  ${content}
</svg>`;
}

// ---------------------------------------------------------------------------
// 6. EXTRA REPOSITORIES (returns '' when there are none, so the README block auto-hides).
// ---------------------------------------------------------------------------
function renderExtraProjects(tn, t, model) {
  const showcased = new Set(['agiletrack', 'medvault']);
  const extra = model.featuredRepos.filter((r) => !showcased.has(r.name.toLowerCase()));
  if (!extra.length) return '';

  const W = 920;
  const gap = 16;
  const cardW = (W - gap) / 2;
  const cardH = 140;
  const rows = Math.ceil(extra.length / 2);
  const H = 36 + rows * cardH + (rows - 1) * gap;
  const cards = extra
    .slice(0, 6)
    .map((repo, i) => {
      const x = (i % 2) * (cardW + gap);
      const y = 36 + Math.floor(i / 2) * (cardH + gap);
      const acc = i % 2 === 0 ? t.accent : t.gold;
      const accS = i % 2 === 0 ? t.accentStroke : t.goldStroke;
      const lines = wrapText(repo.description || 'Public repository on GitHub.', 52, 2);
      return `${cardBg(x, y, cardW, cardH, 16, tn, t, `<rect x="${x}" y="${y}" width="${cardW}" height="3" fill="${accS}" />`)}
    <text x="${x + PAD}" y="${y + 34}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.text}">${esc(repo.name)}</text>
    ${lines.map((ln, li) => `<text x="${x + PAD}" y="${y + 62 + li * 20}" font-family="${FONT_SANS}" font-size="12.5" fill="${t.muted}">${esc(ln)}</text>`).join('')}
    <text x="${x + PAD}" y="${y + cardH - 18}" font-family="${FONT_MONO}" font-size="11" fill="${acc}">${esc(repo.primaryLanguage?.name || 'Code')} · ${repo.stargazerCount ?? 0}★ · ${repo.forkCount ?? 0} ${plural(repo.forkCount ?? 0, 'fork', 'forks')}</text>
    <text x="${x + cardW - PAD}" y="${y + cardH - 18}" text-anchor="end" font-family="${FONT_MONO}" font-size="11" fill="${t.muted}">${esc(fmtMonth(repo.pushedAt))}</text>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="More Public Projects">
  <text x="0" y="20" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.gold}">MORE PROJECTS</text>
  ${cards}
</svg>`;
}

// ---------------------------------------------------------------------------
// 7. EXPERIENCE SILK-WEB TIMELINE + CLEAN 4-COL STRENGTHS (920 x 350)
// ---------------------------------------------------------------------------
function renderExperience(tn, t) {
  const W = 920;
  const tlH = 196;
  const stY = tlH + 16;
  const stH = 138;
  const H = stY + stH;
  const webX = 52;

  const strengths = [
    { title: 'Iron Armor', sub: 'Access & Security', tech: 'JWT · RBAC · IDOR', icon: 'shield', c: t.gold },
    { title: 'Web Schema', sub: 'Relational Data', tech: 'PostgreSQL · Flyway', icon: 'web', c: t.accent },
    { title: 'Spider-Sense', sub: 'Conflict Safety', tech: 'Locks · Audit Logs', icon: 'sense', c: t.gold },
    { title: 'Web Slinging', sub: 'End-to-End Ship', tech: 'React 18 · Docker', icon: 'bolt', c: t.accent },
  ];
  const sGap = 16;
  const sW = (W - PAD * 2 - sGap * 3) / 4; // 206
  const sSvg = strengths
    .map((s, i) => {
      const sx = PAD + i * (sW + sGap);
      return `${icon(s.icon, sx, stY + 54, 20, s.c, 1.9)}
    <text x="${sx + 30}" y="${stY + 69}" font-family="${FONT_SANS}" font-size="14" font-weight="800" fill="${t.text}">${esc(s.title)}</text>
    <text x="${sx}" y="${stY + 95}" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="${s.c}">${esc(s.sub)}</text>
    <text x="${sx}" y="${stY + 115}" font-family="${FONT_MONO}" font-size="11" fill="${t.muted}">${esc(s.tech)}</text>`;
    })
    .join('\n');

  const webOp = tn === 'dark' ? '0.32' : '0.26';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ex-t ex-d">
  <title id="ex-t">Experience Timeline and Engineering Strengths</title>
  <desc id="ex-d">Single downward sticky white silk thread connecting Infosys Springboard and IBM SkillsBuild, plus four matched engineering strengths.</desc>
  <defs>${defs(tn, t)}</defs>

  <!-- SINGLE DOWNWARD STICKY WHITE SILK TIMELINE -->
  ${cardBg(0, 0, W, tlH, 16, tn, t, `
    ${focalWeb(webX, 0, 74, t.silk, webOp, 'bl')}
    ${focalWeb(webX, 0, 74, t.silk, webOp, 'br')}
    <rect x="0" y="0" width="${W}" height="3" fill="url(#accentRail-${tn})" />`)}
  <text x="${PAD}" y="34" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.accent}">EXPERIENCE</text>

  <!-- Thick sticky braided white silk strand -->
  <line x1="${webX}" y1="44" x2="${webX}" y2="170" stroke="${t.silk}" stroke-width="9" stroke-opacity="${tn === 'dark' ? '0.16' : '0.12'}" stroke-linecap="round" />
  <line x1="${webX}" y1="44" x2="${webX}" y2="170" stroke="${t.silk}" stroke-width="3.6" stroke-opacity="0.94" stroke-linecap="round" />
  <line x1="${webX}" y1="44" x2="${webX}" y2="170" stroke="${tn === 'dark' ? '#FFFFFF' : '#E2E8F0'}" stroke-width="1.2" stroke-dasharray="5 5" />
  <circle cx="${webX}" cy="44" r="5" fill="${t.silk}" />
  <polygon points="${webX - 5},167 ${webX + 5},167 ${webX},178" fill="${t.silk}" />

  <!-- Infosys Springboard -->
  <line x1="${webX}" y1="78" x2="${webX + 26}" y2="78" stroke="${t.goldStroke}" stroke-width="1.8" />
  <circle cx="${webX}" cy="78" r="7" fill="${t.card}" stroke="${t.goldStroke}" stroke-width="2.4" />
  <text x="${webX + 38}" y="76" font-family="${FONT_SANS}" font-size="15.5" font-weight="800" fill="${t.text}">Infosys Springboard</text>
  <text x="${W - PAD}" y="76" text-anchor="end" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${t.gold}">OCT – DEC 2025</text>
  <text x="${webX + 38}" y="96" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="${t.sub}">Backend Developer Trainee</text>
  <text x="${webX + 38}" y="114" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">JWT-secured Spring Boot APIs, RBAC, @ControllerAdvice &amp; agile sprints.</text>

  <!-- IBM SkillsBuild -->
  <line x1="${webX}" y1="146" x2="${webX + 26}" y2="146" stroke="${t.accentStroke}" stroke-width="1.8" />
  <circle cx="${webX}" cy="146" r="7" fill="${t.card}" stroke="${t.accentStroke}" stroke-width="2.4" />
  <text x="${webX + 38}" y="144" font-family="${FONT_SANS}" font-size="15.5" font-weight="800" fill="${t.text}">IBM SkillsBuild (WBCEP)</text>
  <text x="${W - PAD}" y="144" text-anchor="end" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${t.accent}">JUL – AUG 2025</text>
  <text x="${webX + 38}" y="164" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="${t.sub}">Virtual Web Development Intern</text>
  <text x="${webX + 38}" y="182" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">MERN ordering app, MongoDB validation, Postman contracts &amp; Git flow.</text>

  <!-- CLEAN EDITORIAL STRENGTHS (no inner boxes!) -->
  ${cardBg(0, stY, W, stH, 16, tn, t, `<rect x="0" y="${stY}" width="${W}" height="3" fill="${t.goldStroke}" />`)}
  <text x="${PAD}" y="${stY + 32}" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.gold}">ENGINEERING STRENGTHS</text>
  ${sSvg}
</svg>`;
}

// ---------------------------------------------------------------------------
// 8. CLEAN 4-COLUMN EDITORIAL TECH STACK (920 x 198)
// ---------------------------------------------------------------------------
function renderTechStack(tn, t) {
  const W = 920;
  const H = 198;
  const cols = [
    { label: 'BACKEND', accent: t.gold, bar: t.goldStroke, items: ['Java 21 · Spring Boot 3', 'Spring Security 6 · JWT', 'Spring Data JPA / Hibernate', 'REST APIs · Node.js'] },
    { label: 'FRONTEND', accent: t.accent, bar: t.accentStroke, items: ['React 18 · TypeScript', 'Vite · Tailwind CSS', 'TanStack React Query', 'Axios · JavaScript'] },
    { label: 'DATA & DEVOPS', accent: t.gold, bar: t.goldStroke, items: ['PostgreSQL · MySQL', 'MongoDB · Flyway', 'Docker · Compose', 'Maven · Git · Postman'] },
    { label: 'TESTING & CORE', accent: t.accent, bar: t.accentStroke, items: ['JUnit 5 · Mockito', 'MockMvc', 'DSA · OOP · DBMS', 'OS · Computer Networks'] },
  ];
  const gap = 22;
  const cW = (W - PAD * 2 - gap * 3) / 4; // 201.5

  const colSvg = cols
    .map((c, i) => {
      const cx = PAD + i * (cW + gap);
      return `<rect x="${cx.toFixed(1)}" y="52" width="32" height="3" rx="1.5" fill="${c.bar}" />
    <text x="${cx.toFixed(1)}" y="74" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.07em" fill="${c.accent}">${esc(c.label)}</text>
    ${c.items.map((it, li) => `<text x="${cx.toFixed(1)}" y="${102 + li * 23}" font-family="${FONT_SANS}" font-size="12.5" fill="${t.sub}">${esc(it)}</text>`).join('')}`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Technical Stack">
  <defs>${defs(tn, t)}</defs>
  ${cardBg(0, 0, W, H, 16, tn, t, `<rect x="0" y="0" width="${W}" height="3" fill="url(#accentRail-${tn})" />`)}
  <text x="${PAD}" y="34" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.08em" fill="${t.text}">TECHNICAL STACK</text>
  ${colSvg}
</svg>`;
}

// ---------------------------------------------------------------------------
// 9. OPAQUE FOOTER WITH SILK STRAND (920 x 72) — solid cardBg + clipped corner webs (PDF-safe).
// ---------------------------------------------------------------------------
function renderFooter(tn, t, model) {
  const W = 920;
  const H = 72;
  const webOp = tn === 'dark' ? '0.28' : '0.22';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Auto-sync footer">
  <defs>${defs(tn, t)}</defs>
  ${cardBg(0, 0, W, H, 16, tn, t, `
    ${focalWeb(0, H, 54, t.silk, webOp, 'bl')}
    ${focalWeb(W, H, 54, t.silk, webOp, 'br')}`)}
  <line x1="${PAD}" y1="22" x2="${W - PAD}" y2="22" stroke="${t.silk}" stroke-width="6" stroke-opacity="0.14" stroke-linecap="round" />
  <line x1="${PAD}" y1="22" x2="${W - PAD}" y2="22" stroke="${t.silk}" stroke-width="2.4" stroke-opacity="0.88" stroke-linecap="round" />
  <g transform="translate(${W / 2}, 22)">
    <circle cx="0" cy="0" r="10" fill="${t.card}" stroke="${t.goldStroke}" stroke-width="1" />
    ${spiderSprite(t, 0.56)}
  </g>
  <text x="${PAD}" y="54" font-family="${FONT_MONO}" font-size="10.8" fill="${t.muted}">AUTO-SYNCED EVERY 6H · GITHUB GRAPHQL</text>
  <text x="${W / 2}" y="54" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-style="italic" fill="${t.muted}">“Anyone can wear the mask.”</text>
  <text x="${W - PAD}" y="54" text-anchor="end" font-family="${FONT_MONO}" font-size="10.8" fill="${t.gold}">UPDATED ${esc(model.updatedLabel.toUpperCase())} UTC</text>
</svg>`;
}

export function renderSpiderVerseTheme(model) {
  const cp = model.competitive;
  const overrides = model.config.featuredOverrides || {};
  const byName = new Map(model.publicNonForkRepos.map((r) => [r.name.toLowerCase(), r]));
  const emptyRepo = { stargazerCount: 0, forkCount: 0, pushedAt: null, primaryLanguage: null };
  const agData = byName.get('agiletrack') || emptyRepo;
  const mvData = byName.get('medvault') || emptyRepo;

  const files = {};
  for (const tn of ['dark', 'light']) {
    const t = T[tn];
    files[`bento-hero-${tn}.svg`] = renderHero(tn, t, model);
    files[`metrics-strip-${tn}.svg`] = renderMetricsStrip(tn, t, model);
    files[`snake-${tn}.svg`] = renderSpiderPrey(tn, t, model);
    files[`project-agiletrack-${tn}.svg`] = renderProjectCard(tn, t, {
      id: 'agiletrack', name: 'AgileTrack', subX: 162, useGold: true,
      subtitle: overrides.AgileTrack?.label || 'Multi-tenant delivery, dependency & release-readiness platform',
      nodes: [
        { title: 'React + TS', sub: 'Protected Vite SPA', icon: 'web' },
        { title: 'Spring Boot API', sub: 'Workspace RBAC', icon: 'server' },
        { title: 'BFS & Readiness', sub: 'Cycle & release gate', icon: 'layers' },
        { title: 'PostgreSQL', sub: '@Version → HTTP 409', icon: 'db' },
      ],
      highlights: [
        { title: 'Workspace RBAC', desc: 'Blocks cross-tenant reads & VIEWER edits' },
        { title: 'BFS Cycle Guard', desc: 'Prevents circular task dependencies' },
        { title: 'Release Gate', desc: 'Rejects RELEASED unless verdict is READY' },
        { title: 'Optimistic Lock', desc: 'Row-level @Version + Flyway migrations' },
      ],
      stack: 'Spring Boot · Spring Security · PostgreSQL · Flyway · React · TypeScript · Docker',
    }, agData);
    files[`project-medvault-${tn}.svg`] = renderProjectCard(tn, t, {
      id: 'medvault', name: 'MedVault', subX: 152, useGold: false,
      subtitle: overrides.MedVault?.label || 'Role-based clinical records, live JWT revocation & audit trail',
      nodes: [
        { title: 'React 18 + TS', sub: 'Role-based portals', icon: 'globe' },
        { title: 'JWT Auth Filter', sub: 'DB isActive() check', icon: 'sense' },
        { title: 'IDOR & Tx Layer', sub: 'Assigned-only access', icon: 'shield' },
        { title: 'PostgreSQL 15', sub: 'Flyway 10 · Audit log', icon: 'db' },
      ],
      highlights: [
        { title: 'Live JWT Revoke', desc: 'Deactivated users lose access immediately' },
        { title: 'IDOR Isolation', desc: 'Ownership checks; Admin barred' },
        { title: 'Atomic Audits', desc: 'Record, snapshot & notify in one @Transactional' },
        { title: 'Modern Stack', desc: 'Java 21 · Spring Boot 3.2.5 · TanStack Query' },
      ],
      stack: 'Java 21 · Spring Security 6 · PostgreSQL 15 · Flyway 10 · React 18 · Tailwind · Docker',
    }, mvData);

    const extraSvg = renderExtraProjects(tn, t, model);
    if (extraSvg) files[`projects-bento-${tn}.svg`] = extraSvg;

    files[`experience-bento-${tn}.svg`] = renderExperience(tn, t);
    files[`tech-stack-${tn}.svg`] = renderTechStack(tn, t);
    files[`footer-${tn}.svg`] = renderFooter(tn, t, model);

    // Top 3 full-width action buttons (296 x 62)
    files[`btn-linkedin-${tn}.svg`] = renderButton(tn, t, { title: 'LinkedIn', sub: 'CONNECT WITH ME', icon: 'globe', stroke: t.silk, textAccent: t.sub });
    files[`btn-github-${tn}.svg`] = renderButton(tn, t, { title: 'Repositories', sub: `${model.publicRepoCount} PUBLIC ${plural(model.publicRepoCount, 'REPO', 'REPOS')} ON GITHUB`, icon: 'code', stroke: t.goldStroke, textAccent: t.gold });
    files[`btn-leetcode-${tn}.svg`] = renderButton(tn, t, { title: 'LeetCode', sub: `${cp.leetcode.rating} RATING · ${cp.leetcode.solved}+`, icon: 'award', stroke: t.accentStroke, textAccent: t.accent });

    // Project button pairs (452 x 62, centered icon + text)
    files[`btn-agiletrack-src-${tn}.svg`] = renderButton(tn, t, { wide: true, title: 'View Source', sub: 'AGILETRACK ON GITHUB', icon: 'code', stroke: t.goldStroke, textAccent: t.gold });
    files[`btn-agiletrack-${tn}.svg`] = renderButton(tn, t, { wide: true, title: 'Live Demo', sub: 'OPEN APP ↗', icon: 'layers', stroke: t.goldStroke, textAccent: t.gold });
    files[`btn-medvault-src-${tn}.svg`] = renderButton(tn, t, { wide: true, title: 'View Source', sub: 'MEDVAULT ON GITHUB', icon: 'code', stroke: t.accentStroke, textAccent: t.accent });
    files[`btn-medvault-${tn}.svg`] = renderButton(tn, t, { wide: true, title: 'Live Demo', sub: 'OPEN APP ↗', icon: 'shield', stroke: t.accentStroke, textAccent: t.accent });
  }
  return files;
}
