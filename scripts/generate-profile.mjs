import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderMarvelTheme } from './render-marvel.mjs';
import { renderSpiderVerseTheme } from './render-spiderverse.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS_DIR = path.join(ROOT, 'assets');
const CONFIG_PATH = path.join(ROOT, 'data', 'profile.json');
const README_PATH = path.join(ROOT, 'README.md');

const THEMES = {
  dark: {
    canvas: '#07090D',
    card: '#0E131B',
    cardAlt: '#121926',
    inset: '#090D14',
    node: '#141C28',
    border: '#1E293B',
    borderHighlight: '#FFFFFF',
    borderHighlightOp: '0.16',
    borderFadeOp: '0.03',
    dot: '#1E293B',
    text: '#F1F5F9',
    sub: '#CBD5E1',
    muted: '#94A3B8',
    subtle: '#64748B',
    emerald: '#10B981',
    emeraldBright: '#34D399',
    cyan: '#06B6D4',
    cyanBright: '#22D3EE',
    indigo: '#6366F1',
    indigoBright: '#818CF8',
    amber: '#F59E0B',
    amberBright: '#FBBF24',
    badgeBgOp: '0.16',
    badgeStrokeOp: '0.45',
    meshOp1: '0.26',
    meshOp2: '0.18',
    meshOp3: '0.16',
    gridLine: '#1A2332',
    heat: ['#121923', '#0D3B2E', '#0F6B4E', '#10B981', '#34D399'],
    heatStroke: '#1B2533',
    snakeHead: '#67E8F9',
    snakeGlow: '#22D3EE',
    snakeBody: ['#34D399', '#10B981', '#06B6D4', '#6366F1'],
    pillTextEmerald: '#6EE7B7',
    pillTextCyan: '#67E8F9',
    pillTextIndigo: '#A5B4FC',
    langFallback: '#64748B',
  },
  light: {
    canvas: '#F3F6FA',
    card: '#FFFFFF',
    cardAlt: '#F8FAFC',
    inset: '#EDF2F7',
    node: '#F8FAFC',
    border: '#D5DEE9',
    borderHighlight: '#FFFFFF',
    borderHighlightOp: '0.9',
    borderFadeOp: '0.2',
    dot: '#CBD5E1',
    text: '#0F172A',
    sub: '#1E293B',
    muted: '#475569',
    subtle: '#64748B',
    emerald: '#059669',
    emeraldBright: '#10B981',
    cyan: '#0284C7',
    cyanBright: '#0EA5E9',
    indigo: '#4F46E5',
    indigoBright: '#6366F1',
    amber: '#D97706',
    amberBright: '#F59E0B',
    badgeBgOp: '0.11',
    badgeStrokeOp: '0.38',
    meshOp1: '0.16',
    meshOp2: '0.13',
    meshOp3: '0.10',
    gridLine: '#E2E8F0',
    heat: ['#E6ECF3', '#BBF7D0', '#4ADE80', '#10B981', '#047857'],
    heatStroke: '#D5DEE9',
    snakeHead: '#0284C7',
    snakeGlow: '#0EA5E9',
    snakeBody: ['#059669', '#10B981', '#0284C7', '#4F46E5'],
    pillTextEmerald: '#047857',
    pillTextCyan: '#0369A1',
    pillTextIndigo: '#4338CA',
    langFallback: '#64748B',
  },
};

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif";
const FONT_MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Crisp Lucide-style vector icons (24x24 viewBox, zero emojis!)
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
  code: '<path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />',
  server: '<rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /><path d="M7 7h.01M7 17h.01" />',
  check: '<circle cx="12" cy="12" r="9" /><path d="m8.5 12.2 2.3 2.3 4.7-4.8" />',
  globe: '<circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />',
};

function icon(name, x, y, size, color, strokeWidth = 1.8) {
  const s = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${s.toFixed(4)})" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`;
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function readJsonFile(filePath) {
  const buf = fs.readFileSync(filePath);
  const text =
    buf[0] === 0xff && buf[1] === 0xfe
      ? buf.toString('utf16le').slice(1)
      : buf.toString('utf8').replace(/^\uFEFF/, '');
  return JSON.parse(text);
}

function formatMonthYear(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return `${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function formatCompactDate(date) {
  const y = date.getUTCFullYear();
  const m = MONTH_NAMES[date.getUTCMonth()];
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${d} ${m} ${y}`;
}

function wrapText(text, maxChars, maxLines) {
  const cleaned = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return ['Public repository on GitHub.'];
  const words = cleaned.split(' ');
  const lines = [];
  let current = '';
  let truncated = false;

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else if (lines.length < maxLines - 1) {
      if (current) lines.push(current);
      current = word;
    } else {
      truncated = true;
      break;
    }
  }
  if (current) lines.push(current);

  if (truncated && lines.length > 0) {
    let last = lines[lines.length - 1];
    if (last.length > maxChars - 1) last = last.slice(0, maxChars - 1);
    lines[lines.length - 1] = last.replace(/[.,;:\s-]+$/, '') + '…';
  }
  return lines;
}

function computeStreaks(days) {
  let longest = 0;
  let running = 0;
  let activeDays = 0;
  for (const day of days) {
    if (day.contributionCount > 0) {
      running += 1;
      activeDays += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    const day = days[i];
    if (i === days.length - 1 && day.contributionCount === 0) continue;
    if (day.contributionCount > 0) current += 1;
    else break;
  }
  return { longest, current, activeDays };
}

function heatLevel(count) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx, cy, r, startAngle, endAngle) {
  const clamped = Math.min(endAngle - startAngle, 359.95);
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, startAngle + clamped);
  const large = clamped > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function smoothAreaPaths(values, x0, y0, w, h) {
  const maxVal = Math.max(1, ...values);
  const stepX = values.length > 1 ? w / (values.length - 1) : w;
  const pts = values.map((v, i) => ({
    x: x0 + i * stepX,
    y: y0 + h - (v / maxVal) * (h - 10),
    v,
  }));

  if (pts.length === 0) return { line: '', area: '', pts, maxVal };
  let line = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    line += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  const area = `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${(y0 + h).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(y0 + h).toFixed(1)} Z`;
  return { line, area, pts, maxVal };
}

async function fetchGitHubGraphQL(username, token) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        login
        name
        bio
        location
        followers { totalCount }
        following { totalCount }
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name nameWithOwner description url homepageUrl
              stargazerCount forkCount isFork isPrivate isArchived
              primaryLanguage { name color }
              updatedAt pushedAt
            }
          }
        }
        repositories(first: 100, ownerAffiliations: OWNER, orderBy: { field: PUSHED_AT, direction: DESC }) {
          nodes {
            name nameWithOwner description url homepageUrl
            stargazerCount forkCount isFork isPrivate isArchived
            primaryLanguage { name color }
            languages(first: 8, orderBy: { field: SIZE, direction: DESC }) {
              edges { size node { name color } }
            }
            updatedAt pushedAt
          }
        }
        contributionsCollection {
          totalCommitContributions
          totalPullRequestContributions
          totalIssueContributions
          totalPullRequestReviewContributions
          restrictedContributionsCount
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays { date contributionCount weekday color }
            }
          }
        }
      }
    }
  `;
  const headers = {
    'Content-Type': 'application/json',
    'User-Agent': '0-YuvrajSingh-bento-generator',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables: { login: username } }),
  });
  if (!res.ok) throw new Error(`GitHub GraphQL HTTP ${res.status}: ${await res.text()}`);
  const json = await res.json();
  if (json.errors) throw new Error(`GitHub GraphQL errors: ${JSON.stringify(json.errors)}`);
  return json;
}

async function fetchLeetCodeStats(handle, fallback) {
  if (!handle || process.env.FETCH_LEETCODE !== 'true') return fallback;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const query = `
      query($username: String!) {
        matchedUser(username: $username) {
          submitStatsGlobal { acSubmissionNum { difficulty count } }
        }
        userContestRanking(username: $username) { rating attendedContestsCount }
      }
    `;
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0' },
      body: JSON.stringify({ query, variables: { username: handle } }),
      signal: controller.signal,
    });
    if (!res.ok) return fallback;
    const json = await res.json();
    const allAc = json?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum?.find((x) => x.difficulty === 'All');
    const ranking = json?.data?.userContestRanking;
    return {
      rating: ranking?.rating ? Math.round(ranking.rating) : fallback.rating,
      solved: allAc?.count ? Math.max(allAc.count, fallback.solved) : fallback.solved,
      contests: ranking?.attendedContestsCount
        ? Math.max(ranking.attendedContestsCount, fallback.contests)
        : fallback.contests,
    };
  } catch {
    return fallback;
  } finally {
    clearTimeout(timer);
  }
}

function commonGlassDefs(themeName, t) {
  return `
    <linearGradient id="glassEdge-${themeName}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.borderHighlight}" stop-opacity="${t.borderHighlightOp}" />
      <stop offset="40%" stop-color="${t.border}" stop-opacity="0.7" />
      <stop offset="100%" stop-color="${t.borderHighlight}" stop-opacity="${t.borderFadeOp}" />
    </linearGradient>
    <linearGradient id="cardSheen-${themeName}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.cardAlt}" />
      <stop offset="100%" stop-color="${t.card}" />
    </linearGradient>
    <linearGradient id="emCyan-${themeName}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.emeraldBright}" />
      <stop offset="100%" stop-color="${t.cyanBright}" />
    </linearGradient>
    <linearGradient id="cyanIndigo-${themeName}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.cyanBright}" />
      <stop offset="100%" stop-color="${t.indigoBright}" />
    </linearGradient>
    <linearGradient id="triBrand-${themeName}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.emeraldBright}" />
      <stop offset="55%" stop-color="${t.cyanBright}" />
      <stop offset="100%" stop-color="${t.indigoBright}" />
    </linearGradient>
    <radialGradient id="meshEmerald-${themeName}" cx="12%" cy="15%" r="65%">
      <stop offset="0%" stop-color="${t.emerald}" stop-opacity="${t.meshOp1}" />
      <stop offset="100%" stop-color="${t.emerald}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="meshCyan-${themeName}" cx="85%" cy="10%" r="58%">
      <stop offset="0%" stop-color="${t.cyan}" stop-opacity="${t.meshOp2}" />
      <stop offset="100%" stop-color="${t.cyan}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="meshIndigo-${themeName}" cx="75%" cy="95%" r="60%">
      <stop offset="0%" stop-color="${t.indigo}" stop-opacity="${t.meshOp3}" />
      <stop offset="100%" stop-color="${t.indigo}" stop-opacity="0" />
    </radialGradient>
    <pattern id="dotGrid-${themeName}" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1" fill="${t.dot}" opacity="0.55" />
    </pattern>`;
}

function reducedMotionCss() {
  return `
    @keyframes pulseDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.82); } }
    @keyframes meshDrift { 0%, 100% { opacity: 0.92; } 50% { opacity: 0.62; } }
    @keyframes gaugeDraw { from { stroke-dashoffset: 310; } to { stroke-dashoffset: 0; } }
    @keyframes lineDraw { from { stroke-dashoffset: 620; } to { stroke-dashoffset: 0; } }
    .pulse { transform-box: fill-box; transform-origin: center; animation: pulseDot 2.4s ease-in-out infinite; }
    .mesh-anim { animation: meshDrift 9s ease-in-out infinite; }
    .gauge-anim { stroke-dasharray: 310; animation: gaugeDraw 1.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .spark-anim { stroke-dasharray: 620; animation: lineDraw 1.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    @media (prefers-reduced-motion: reduce) {
      .pulse, .mesh-anim, .gauge-anim, .spark-anim { animation: none !important; }
      .gauge-anim, .spark-anim { stroke-dashoffset: 0 !important; }
    }`;
}

function bentoCardFrame(x, y, w, h, rx, themeName, t, extraMesh = '') {
  return `
  <clipPath id="clip-${x}-${y}-${w}-${themeName}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" /></clipPath>
  <g clip-path="url(#clip-${x}-${y}-${w}-${themeName})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#cardSheen-${themeName})" />
    ${extraMesh}
  </g>
  <rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="${rx}" fill="none" stroke="url(#glassEdge-${themeName})" stroke-width="1" />`;
}

// ---------------------------------------------------------------------------
// 1. BENTO HERO DASHBOARD (920 x 448)
// ---------------------------------------------------------------------------
function buildBentoHeroSvg(themeName, model) {
  const t = THEMES[themeName];
  const W = 920;
  const H = 448;

  // Geometry (16 pad, 16 gap -> 888 usable)
  const hero = { x: 16, y: 16, w: 560, h: 184 };
  const gauge = { x: 592, y: 16, w: 312, h: 184 };
  const donut = { x: 16, y: 216, w: 268, h: 216 };
  const spark = { x: 300, y: 216, w: 320, h: 216 };
  const cpCard = { x: 636, y: 216, w: 268, h: 216 };

  // --- Card B: Radial Streak / Contribution Gauge ---
  const gcx = gauge.x + 88;
  const gcy = gauge.y + 104;
  const gr = 56;
  const activeRatio = Math.min(1, Math.max(0.18, model.totalContributions / 600));
  const arcEnd = 360 * activeRatio;
  const streakRatio = Math.min(1, Math.max(0.15, model.streaks.longest / 30));
  const innerEnd = 360 * streakRatio;

  // --- Card C: Multi-segment Language Donut Ring ---
  const dcx = donut.x + 76;
  const dcy = donut.y + 124;
  const dr = 50;
  const langs = model.topLanguages.slice(0, 4);
  const langTotalPct = langs.reduce((s, l) => s + l.pct, 0) || 100;
  let angleCursor = 0;
  const donutArcs = langs
    .map((l) => {
      const sweep = Math.max(6, (l.pct / langTotalPct) * 360 - 5);
      const d = arcPath(dcx, dcy, dr, angleCursor + 2.5, angleCursor + 2.5 + sweep);
      angleCursor += (l.pct / langTotalPct) * 360;
      return `<path d="${d}" fill="none" stroke="${esc(l.color)}" stroke-width="11" stroke-linecap="round" />`;
    })
    .join('\n  ');
  const topLang = langs[0] || { name: 'Java', pct: 0, color: t.emerald };

  const langLegend = langs
    .map((l, i) => {
      const ly = donut.y + 84 + i * 31;
      const barW = 92;
      const fillW = Math.max(5, (l.pct / 100) * barW);
      return `<circle cx="${donut.x + 148}" cy="${ly - 4}" r="3.5" fill="${esc(l.color)}" />
      <text x="${donut.x + 157}" y="${ly}" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="${t.text}">${esc(l.name)}</text>
      <text x="${donut.x + donut.w - 18}" y="${ly}" text-anchor="end" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${l.pct.toFixed(0)}%</text>
      <rect x="${donut.x + 148}" y="${ly + 6}" width="${barW + 10}" height="4" rx="2" fill="${t.inset}" />
      <rect x="${donut.x + 148}" y="${ly + 6}" width="${Math.min(barW + 10, fillW).toFixed(1)}" height="4" rx="2" fill="${esc(l.color)}" />`;
    })
    .join('\n  ');

  // --- Card D: Contribution Velocity Sparkline ---
  const weeklyTotals = model.weeks.slice(-26).map((w) =>
    (w.contributionDays || []).reduce((acc, d) => acc + d.contributionCount, 0)
  );
  const peakWeek = Math.max(0, ...weeklyTotals);
  const peakIdx = weeklyTotals.indexOf(peakWeek);
  const { line: spLine, area: spArea, pts: spPts } = smoothAreaPaths(
    weeklyTotals,
    spark.x + 18,
    spark.y + 74,
    spark.w - 36,
    82
  );
  const peakPt = spPts[peakIdx] || { x: spark.x + spark.w / 2, y: spark.y + 90 };

  // --- Card E: Problem Solving & Rank Bento ---
  const cp = model.competitive;
  const lcPct = Math.min(100, (cp.leetcode.rating / 2200) * 100);
  const ccPct = Math.min(100, (cp.codechef.rating / 2200) * 100);
  const cpBarW = cpCard.w - 40;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="bh-t bh-d">
  <title id="bh-t">${esc(model.config.displayName)} — Bento Developer Showcase</title>
  <desc id="bh-d">${esc(model.config.role)}. ${model.totalContributions} contributions, ${model.streaks.longest}-day longest streak, ${cp.totalSolved}+ problems solved, LeetCode ${cp.leetcode.rating}, CodeChef ${cp.codechef.rating}, GATE 2026 Qualified.</desc>
  <style>${reducedMotionCss()}</style>
  <defs>
    ${commonGlassDefs(themeName, t)}
    <linearGradient id="nameGrad-${themeName}" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="${t.text}" />
      <stop offset="70%" stop-color="${t.text}" />
      <stop offset="100%" stop-color="${t.emeraldBright}" />
    </linearGradient>
    <linearGradient id="sparkArea-${themeName}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.emeraldBright}" stop-opacity="0.34" />
      <stop offset="100%" stop-color="${t.cyan}" stop-opacity="0.01" />
    </linearGradient>
    <linearGradient id="lcBar-${themeName}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.amber}" />
      <stop offset="100%" stop-color="${t.amberBright}" />
    </linearGradient>
  </defs>

  <!-- Outer Canvas with Lush Ambient Mesh -->
  <clipPath id="outerHero-${themeName}"><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" /></clipPath>
  <g clip-path="url(#outerHero-${themeName})">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${t.canvas}" />
    <ellipse cx="140" cy="80" rx="340" ry="220" fill="${t.emerald}" opacity="${themeName === 'dark' ? '0.09' : '0.06'}" class="mesh-anim" />
    <ellipse cx="780" cy="90" rx="300" ry="200" fill="${t.cyan}" opacity="${themeName === 'dark' ? '0.08' : '0.05'}" />
    <ellipse cx="520" cy="410" rx="340" ry="180" fill="${t.indigo}" opacity="${themeName === 'dark' ? '0.08' : '0.04'}" />
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="none" stroke="${t.border}" stroke-width="1" />

  <!-- CARD A: HERO IDENTITY -->
  ${bentoCardFrame(
    hero.x, hero.y, hero.w, hero.h, 16, themeName, t,
    `<rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#meshEmerald-${themeName})" />
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#meshCyan-${themeName})" />
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="url(#dotGrid-${themeName})" />
     <rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="2.5" fill="url(#triBrand-${themeName})" />`
  )}
  <text x="${hero.x + 28}" y="${hero.y + 34}" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" letter-spacing="0.11em" fill="${t.muted}">0-YUVRAJSINGH  <tspan fill="${t.emeraldBright}">/</tspan>  PORTFOLIO</text>
  <rect x="${hero.x + hero.w - 148}" y="${hero.y + 18}" width="122" height="23" rx="11.5" fill="${t.emerald}" fill-opacity="${t.badgeBgOp}" stroke="${t.emeraldBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <circle cx="${hero.x + hero.w - 134}" cy="${hero.y + 29.5}" r="3.5" fill="${t.emeraldBright}" class="pulse" />
  <text x="${hero.x + hero.w - 124}" y="${hero.y + 33}" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" letter-spacing="0.06em" fill="${t.pillTextEmerald}">${esc(model.config.statusLabel)}</text>

  <text x="${hero.x + 26}" y="${hero.y + 88}" font-family="${FONT_SANS}" font-size="46" font-weight="800" letter-spacing="-0.03em" fill="url(#nameGrad-${themeName})">${esc(model.config.displayName)}</text>
  <text x="${hero.x + 28}" y="${hero.y + 114}" font-family="${FONT_SANS}" font-size="15.5" font-weight="600" fill="${t.sub}">${esc(model.config.role)}  <tspan fill="${t.cyanBright}">·</tspan>  ${esc(model.config.stackLine)}</text>
  <text x="${hero.x + 28}" y="${hero.y + 135}" font-family="${FONT_SANS}" font-size="12.5" fill="${t.muted}">${esc(model.config.tagline)}</text>

  <!-- Hero metadata pills (vector icons, zero emojis) -->
  <rect x="${hero.x + 28}" y="${hero.y + 148}" width="122" height="22" rx="11" fill="${t.inset}" stroke="${t.border}" />
  ${icon('pin', hero.x + 37, hero.y + 153, 12, t.cyanBright, 2)}
  <text x="${hero.x + 53}" y="${hero.y + 162.5}" font-family="${FONT_MONO}" font-size="10" fill="${t.sub}">${esc(model.config.location)}</text>

  <rect x="${hero.x + 158}" y="${hero.y + 148}" width="136" height="22" rx="11" fill="${t.inset}" stroke="${t.border}" />
  ${icon('grad', hero.x + 167, hero.y + 153, 12, t.emeraldBright, 2)}
  <text x="${hero.x + 183}" y="${hero.y + 162.5}" font-family="${FONT_MONO}" font-size="10" fill="${t.sub}">AKGEC · CS</text>

  <rect x="${hero.x + 302}" y="${hero.y + 148}" width="152" height="22" rx="11" fill="${t.indigo}" fill-opacity="${t.badgeBgOp}" stroke="${t.indigoBright}" stroke-opacity="${t.badgeStrokeOp}" />
  ${icon('award', hero.x + 311, hero.y + 153, 12, t.indigoBright, 2)}
  <text x="${hero.x + 327}" y="${hero.y + 162.5}" font-family="${FONT_MONO}" font-size="10" font-weight="600" fill="${t.pillTextIndigo}">GATE 2026 Qualified</text>

  <!-- CARD B: RADIAL STREAK & TELEMETRY GAUGE -->
  ${bentoCardFrame(
    gauge.x, gauge.y, gauge.w, gauge.h, 16, themeName, t,
    `<rect x="${gauge.x}" y="${gauge.y}" width="${gauge.w}" height="${gauge.h}" fill="url(#meshCyan-${themeName})" />`
  )}
  <text x="${gauge.x + 22}" y="${gauge.y + 30}" font-family="${FONT_MONO}" font-size="10" font-weight="700" letter-spacing="0.1em" fill="${t.cyanBright}">ACTIVITY RING</text>
  <text x="${gauge.x + gauge.w - 22}" y="${gauge.y + 30}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">12 MO</text>

  <circle cx="${gcx}" cy="${gcy}" r="${gr}" fill="none" stroke="${t.inset}" stroke-width="10" />
  <circle cx="${gcx}" cy="${gcy}" r="42" fill="none" stroke="${t.inset}" stroke-width="7" />
  <path d="${arcPath(gcx, gcy, gr, 0, arcEnd)}" fill="none" stroke="url(#emCyan-${themeName})" stroke-width="10" stroke-linecap="round" class="gauge-anim" />
  <path d="${arcPath(gcx, gcy, 42, 0, innerEnd)}" fill="none" stroke="${t.indigoBright}" stroke-width="7" stroke-linecap="round" class="gauge-anim" />
  <text x="${gcx}" y="${gcy + 4}" text-anchor="middle" font-family="${FONT_SANS}" font-size="23" font-weight="800" fill="${t.text}">${model.totalContributions}</text>
  <text x="${gcx}" y="${gcy + 19}" text-anchor="middle" font-family="${FONT_MONO}" font-size="8.4" font-weight="600" letter-spacing="0.06em" fill="${t.subtle}">CONTRIBUTIONS</text>

  <!-- Right-side compact stats inside Card B -->
  <text x="${gauge.x + 174}" y="${gauge.y + 66}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.07em" fill="${t.subtle}">LONGEST STREAK</text>
  <text x="${gauge.x + 174}" y="${gauge.y + 84}" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="${t.indigoBright}">${model.streaks.longest} days</text>
  <text x="${gauge.x + 174}" y="${gauge.y + 109}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.07em" fill="${t.subtle}">ACTIVE DAYS</text>
  <text x="${gauge.x + 174}" y="${gauge.y + 127}" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="${t.text}">${model.streaks.activeDays}</text>
  <text x="${gauge.x + 174}" y="${gauge.y + 152}" font-family="${FONT_MONO}" font-size="8.7" letter-spacing="0.06em" fill="${t.subtle}">REPOS · STARS · FORKS</text>
  <text x="${gauge.x + 174}" y="${gauge.y + 169}" font-family="${FONT_MONO}" font-size="12" font-weight="700" fill="${t.emeraldBright}">${model.publicRepoCount} · ${model.totalStars} · ${model.totalForks}</text>

  <!-- CARD C: RADIAL LANGUAGE DONUT -->
  ${bentoCardFrame(
    donut.x, donut.y, donut.w, donut.h, 16, themeName, t,
    `<rect x="${donut.x}" y="${donut.y}" width="${donut.w}" height="${donut.h}" fill="url(#meshIndigo-${themeName})" />`
  )}
  ${icon('code', donut.x + 20, donut.y + 18, 15, t.emeraldBright, 2)}
  <text x="${donut.x + 41}" y="${donut.y + 30}" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">Stack Mix</text>
  <text x="${donut.x + donut.w - 20}" y="${donut.y + 30}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">OWNED REPOS</text>

  <circle cx="${dcx}" cy="${dcy}" r="${dr}" fill="none" stroke="${t.inset}" stroke-width="11" />
  ${donutArcs}
  <text x="${dcx}" y="${dcy + 2}" text-anchor="middle" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="${t.text}">${topLang.pct.toFixed(0)}%</text>
  <text x="${dcx}" y="${dcy + 16}" text-anchor="middle" font-family="${FONT_MONO}" font-size="8.6" font-weight="600" fill="${t.subtle}">${esc(topLang.name.toUpperCase())}</text>
  ${langLegend}

  <!-- CARD D: VELOCITY SPARKLINE -->
  ${bentoCardFrame(
    spark.x, spark.y, spark.w, spark.h, 16, themeName, t,
    `<rect x="${spark.x}" y="${spark.y}" width="${spark.w}" height="${spark.h}" fill="url(#meshEmerald-${themeName})" opacity="0.6" />`
  )}
  ${icon('bolt', spark.x + 20, spark.y + 18, 15, t.cyanBright, 2)}
  <text x="${spark.x + 41}" y="${spark.y + 30}" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">Commit Velocity</text>
  <rect x="${spark.x + spark.w - 102}" y="${spark.y + 16}" width="82" height="20" rx="10" fill="${t.cyan}" fill-opacity="${t.badgeBgOp}" stroke="${t.cyanBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <text x="${spark.x + spark.w - 61}" y="${spark.y + 29.5}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="${t.pillTextCyan}">Peak ${peakWeek}/wk</text>

  <!-- Subtle horizontal guide lines -->
  <line x1="${spark.x + 18}" y1="${spark.y + 74}" x2="${spark.x + spark.w - 18}" y2="${spark.y + 74}" stroke="${t.gridLine}" stroke-dasharray="3 4" />
  <line x1="${spark.x + 18}" y1="${spark.y + 115}" x2="${spark.x + spark.w - 18}" y2="${spark.y + 115}" stroke="${t.gridLine}" stroke-dasharray="3 4" />
  <line x1="${spark.x + 18}" y1="${spark.y + 156}" x2="${spark.x + spark.w - 18}" y2="${spark.y + 156}" stroke="${t.border}" />
  <path d="${spArea}" fill="url(#sparkArea-${themeName})" />
  <path d="${spLine}" fill="none" stroke="url(#emCyan-${themeName})" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="spark-anim" />
  <circle cx="${peakPt.x.toFixed(1)}" cy="${peakPt.y.toFixed(1)}" r="7" fill="${t.emeraldBright}" fill-opacity="0.22" class="pulse" />
  <circle cx="${peakPt.x.toFixed(1)}" cy="${peakPt.y.toFixed(1)}" r="3.6" fill="${t.emeraldBright}" stroke="${t.card}" stroke-width="1.5" />

  <text x="${spark.x + 22}" y="${spark.y + 178}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.06em" fill="${t.subtle}">COMMITS</text>
  <text x="${spark.x + 22}" y="${spark.y + 198}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.text}">${model.commits}</text>
  <line x1="${spark.x + 108}" y1="${spark.y + 168}" x2="${spark.x + 108}" y2="${spark.y + 202}" stroke="${t.border}" />
  <text x="${spark.x + 122}" y="${spark.y + 178}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.06em" fill="${t.subtle}">PULL REQS</text>
  <text x="${spark.x + 122}" y="${spark.y + 198}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.text}">${model.prs}</text>
  <line x1="${spark.x + 214}" y1="${spark.y + 168}" x2="${spark.x + 214}" y2="${spark.y + 202}" stroke="${t.border}" />
  <text x="${spark.x + 228}" y="${spark.y + 178}" font-family="${FONT_MONO}" font-size="9" letter-spacing="0.06em" fill="${t.subtle}">PRIVATE</text>
  <text x="${spark.x + 228}" y="${spark.y + 198}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.emeraldBright}">${model.restricted}</text>

  <!-- CARD E: PROBLEM SOLVING & RANK -->
  ${bentoCardFrame(
    cpCard.x, cpCard.y, cpCard.w, cpCard.h, 16, themeName, t,
    `<rect x="${cpCard.x}" y="${cpCard.y}" width="${cpCard.w}" height="${cpCard.h}" fill="url(#meshIndigo-${themeName})" />`
  )}
  ${icon('award', cpCard.x + 20, cpCard.y + 18, 15, t.amberBright, 2)}
  <text x="${cpCard.x + 41}" y="${cpCard.y + 30}" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">Problem Solving</text>
  <text x="${cpCard.x + 20}" y="${cpCard.y + 68}" font-family="${FONT_SANS}" font-size="36" font-weight="800" letter-spacing="-0.03em" fill="url(#emCyan-${themeName})">${cp.totalSolved}+</text>
  <text x="${cpCard.x + 114}" y="${cpCard.y + 56}" font-family="${FONT_MONO}" font-size="9" font-weight="700" letter-spacing="0.08em" fill="${t.subtle}">SOLVED</text>
  <text x="${cpCard.x + 114}" y="${cpCard.y + 69}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">DSA &amp; Contests</text>

  <!-- LeetCode bar -->
  <text x="${cpCard.x + 20}" y="${cpCard.y + 100}" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="${t.text}">LeetCode</text>
  <text x="${cpCard.x + cpCard.w - 20}" y="${cpCard.y + 100}" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${t.amberBright}">${cp.leetcode.rating}</text>
  <rect x="${cpCard.x + 20}" y="${cpCard.y + 108}" width="${cpBarW}" height="7" rx="3.5" fill="${t.inset}" />
  <rect x="${cpCard.x + 20}" y="${cpCard.y + 108}" width="${((cpBarW * lcPct) / 100).toFixed(1)}" height="7" rx="3.5" fill="url(#lcBar-${themeName})" />
  <text x="${cpCard.x + 20}" y="${cpCard.y + 129}" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">${cp.leetcode.solved}+ solved · ${cp.leetcode.contests} contests</text>

  <!-- CodeChef bar -->
  <text x="${cpCard.x + 20}" y="${cpCard.y + 154}" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="${t.text}">CodeChef</text>
  <text x="${cpCard.x + cpCard.w - 20}" y="${cpCard.y + 154}" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${t.cyanBright}">${cp.codechef.rating}</text>
  <rect x="${cpCard.x + 20}" y="${cpCard.y + 162}" width="${cpBarW}" height="7" rx="3.5" fill="${t.inset}" />
  <rect x="${cpCard.x + 20}" y="${cpCard.y + 162}" width="${((cpBarW * ccPct) / 100).toFixed(1)}" height="7" rx="3.5" fill="url(#cyanIndigo-${themeName})" />
  <text x="${cpCard.x + 20}" y="${cpCard.y + 183}" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">${cp.codechef.solved}+ solved · peak ${cp.codechef.maxRating}</text>
  <text x="${cpCard.x + 20}" y="${cpCard.y + 201}" font-family="${FONT_MONO}" font-size="9" fill="${t.indigoBright}">FOLLOWERS: ${model.followers}  ·  ${esc(model.updatedLabel.toUpperCase())}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 2. CUSTOM ANIMATED CONTRIBUTION SNAKE (920 x 192)
// ---------------------------------------------------------------------------
function buildSnakeSvg(themeName, model) {
  const t = THEMES[themeName];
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

  // Build cells + boustrophedon (zig-zag) path covering every cell in the contribution grid
  let lastMonth = -1;
  let monthLabels = '';
  const cellRects = [];
  const snakePts = [];

  for (let c = 0; c < cols; c++) {
    const week = weeks[c];
    const firstDay = week?.contributionDays?.[0];
    if (firstDay) {
      const m = new Date(firstDay.date + 'T00:00:00Z').getUTCMonth();
      if (m !== lastMonth && c <= cols - 3) {
        lastMonth = m;
        monthLabels += `<text x="${(gridX + c * step).toFixed(1)}" y="${gridY - 9}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">${MONTH_NAMES[m]}</text>\n`;
      }
    }
    const down = c % 2 === 0;
    const rows = down ? [0, 1, 2, 3, 4, 5, 6] : [6, 5, 4, 3, 2, 1, 0];
    const map = new Map();
    for (const d of week?.contributionDays || []) map.set(d.weekday, d.contributionCount);

    for (const r of rows) {
      if (!map.has(r)) continue;
      const count = map.get(r);
      const x = gridX + c * step;
      const y = gridY + r * step;
      const lvl = heatLevel(count);
      const fill = t.heat[lvl];
      const cx = x + cell / 2;
      const cy = y + cell / 2;
      snakePts.push({ x: cx, y: cy, lvl });
      cellRects.push(
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cell}" height="${cell}" rx="3.2" fill="${fill}" stroke="${t.heatStroke}" stroke-width="0.6" />`
      );
    }
  }

  // Sample evenly along path for smooth SMIL motion (avoid huge path strings)
  const stride = Math.max(1, Math.floor(snakePts.length / 100));
  const sampled = snakePts.filter((_, i) => i % stride === 0);
  if (snakePts.length > 0) sampled.push(snakePts[snakePts.length - 1]);
  const pathD =
    sampled.length > 1
      ? `M ${sampled[0].x.toFixed(1)} ${sampled[0].y.toFixed(1)} ` +
        sampled
          .slice(1)
          .map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(' ')
      : `M ${gridX} ${gridY}`;

  // Build glowing segmented snake (head + 5 trailing nodes offset slightly by begin time)
  const dur = 26;
  const snakeNodes = [
    { r: 7.5, op: 0.25, color: t.snakeGlow, lag: 0 },
    { r: 5.8, op: 1.0, color: t.snakeHead, lag: 0 },
    { r: 5.0, op: 0.92, color: t.snakeBody[0], lag: 0.14 },
    { r: 4.4, op: 0.80, color: t.snakeBody[1], lag: 0.28 },
    { r: 3.8, op: 0.66, color: t.snakeBody[2], lag: 0.42 },
    { r: 3.2, op: 0.48, color: t.snakeBody[3], lag: 0.56 },
    { r: 2.6, op: 0.30, color: t.snakeBody[3], lag: 0.70 },
  ];

  const snakeSvg = snakeNodes
    .map(
      (n) =>
        `<circle r="${n.r}" fill="${n.color}" fill-opacity="${n.op}" class="snake-seg">
          <animateMotion dur="${dur}s" begin="-${n.lag}s" repeatCount="indefinite" path="${pathD}" />
        </circle>`
    )
    .join('\n    ');

  const legendX = card.x + card.w - 134;
  const legendY = card.y + 18;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sn-t sn-d">
  <title id="sn-t">Animated GitHub Contribution Snake</title>
  <desc id="sn-d">Auto-synced 52-week contribution heatmap with an animated glowing serpent traversing ${model.totalContributions} contributions.</desc>
  <style>
    @media (prefers-reduced-motion: reduce) {
      .snake-layer { display: none; }
    }
  </style>
  <defs>${commonGlassDefs(themeName, t)}</defs>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  ${bentoCardFrame(
    card.x, card.y, card.w, card.h, 16, themeName, t,
    `<rect x="${card.x}" y="${card.y}" width="${card.w}" height="${card.h}" fill="url(#meshEmerald-${themeName})" opacity="0.45" />
     <rect x="${card.x}" y="${card.y}" width="${card.w}" height="2" fill="url(#emCyan-${themeName})" />`
  )}

  <circle cx="${card.x + 26}" cy="${card.y + 24}" r="4" fill="${t.emeraldBright}" />
  <text x="${card.x + 38}" y="${card.y + 28}" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" letter-spacing="0.1em" fill="${t.text}">CONTRIBUTION SNAKE</text>
  <text x="${card.x + 198}" y="${card.y + 28}" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">·  ${model.totalContributions} CONTRIBUTIONS  ·  AUTO-GENERATED</text>

  <text x="${legendX - 8}" y="${legendY + 9}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">Less</text>
  ${t.heat.map((c, i) => `<rect x="${legendX + i * 13}" y="${legendY}" width="10" height="10" rx="2.5" fill="${c}" />`).join('')}
  <text x="${legendX + 69}" y="${legendY + 9}" font-family="${FONT_MONO}" font-size="9.2" fill="${t.subtle}">More</text>

  ${monthLabels}
  ${cellRects.join('\n  ')}

  <!-- Subtle glowing snake track + animated serpent -->
  <g class="snake-layer">
    <path d="${pathD}" fill="none" stroke="${t.cyanBright}" stroke-width="1" stroke-opacity="0.08" />
    ${snakeSvg}
  </g>
</svg>`;
}

// ---------------------------------------------------------------------------
// 3. ANIMATED SYSTEM ARCHITECTURE SHOWCASE — AGILETRACK & MEDVAULT (920 x 362)
// ---------------------------------------------------------------------------
function archNode(x, y, w, h, title, sub, iconName, accent, t) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${t.node}" stroke="${accent}" stroke-opacity="0.55" stroke-width="1" />
    <rect x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="${accent}" opacity="0.85" />
    ${icon(iconName, x + 10, y + 12, 14, accent, 1.9)}
    <text x="${x + 29}" y="${y + 23}" font-family="${FONT_SANS}" font-size="10.8" font-weight="700" fill="${t.text}">${esc(title)}</text>
    <text x="${x + 10}" y="${y + 40}" font-family="${FONT_MONO}" font-size="8.6" fill="${t.muted}">${esc(sub)}</text>
  </g>`;
}

function animatedPacket(pathD, color, dur, begin, t) {
  return `<path d="${pathD}" fill="none" stroke="${color}" stroke-width="1.6" stroke-opacity="0.45" stroke-dasharray="4 4" />
  <circle r="3.4" fill="${color}" class="packet">
    <animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${pathD}" />
  </circle>`;
}

function buildArchShowcaseSvg(themeName, model) {
  const t = THEMES[themeName];
  const W = 920;
  const H = 364;
  const cW = 436;
  const cH = 304;
  const cY = 44;
  const leftX = 16;
  const rightX = leftX + cW + 16; // 468

  const byName = new Map(model.publicNonForkRepos.map((r) => [r.name.toLowerCase(), r]));
  const ag = byName.get('agiletrack') || { stargazerCount: 1, forkCount: 1, pushedAt: '2026-10-10T00:00:00Z' };
  const mv = byName.get('medvault') || { stargazerCount: 1, forkCount: 0, pushedAt: '2026-10-10T00:00:00Z' };

  // AgileTrack flow paths (relative to leftX, cY)
  const agP1 = `M ${leftX + 114} ${cY + 128} L ${leftX + 150} ${cY + 128}`;
  const agP2 = `M ${leftX + 266} ${cY + 128} C ${leftX + 286} ${cY + 128}, ${leftX + 280} ${cY + 104}, ${leftX + 302} ${cY + 104}`;
  const agP3 = `M ${leftX + 266} ${cY + 128} C ${leftX + 286} ${cY + 128}, ${leftX + 280} ${cY + 166}, ${leftX + 302} ${cY + 166}`;
  const agP4 = `M ${leftX + 208} ${cY + 156} L ${leftX + 208} ${cY + 188}`;

  // MedVault flow paths (relative to rightX, cY)
  const mvP1 = `M ${rightX + 114} ${cY + 128} L ${rightX + 150} ${cY + 128}`;
  const mvP2 = `M ${rightX + 266} ${cY + 128} C ${rightX + 286} ${cY + 128}, ${rightX + 280} ${cY + 104}, ${rightX + 302} ${cY + 104}`;
  const mvP3 = `M ${rightX + 266} ${cY + 128} C ${rightX + 286} ${cY + 128}, ${rightX + 280} ${cY + 166}, ${rightX + 302} ${cY + 166}`;
  const mvP4 = `M ${rightX + 208} ${cY + 156} L ${rightX + 208} ${cY + 188}`;

  const renderPills = (x, y, items, accent, textColor) => {
    let cx = x;
    return items
      .map((label) => {
        const pw = label.length * 6.3 + 18;
        const s = `<rect x="${cx}" y="${y}" width="${pw.toFixed(1)}" height="21" rx="10.5" fill="${accent}" fill-opacity="${t.badgeBgOp}" stroke="${accent}" stroke-opacity="${t.badgeStrokeOp}" />
        <text x="${(cx + pw / 2).toFixed(1)}" y="${y + 13.8}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" font-weight="600" fill="${textColor}">${esc(label)}</text>`;
        cx += pw + 8;
        return s;
      })
      .join('');
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ar-t ar-d">
  <title id="ar-t">Animated System Architecture — AgileTrack and MedVault</title>
  <desc id="ar-d">Interactive request flow diagrams showing AgileTrack's BFS cycle detection, release-readiness rules, and optimistic locking alongside MedVault's JWT active-user revocation, IDOR guards, and atomic audit logs.</desc>
  <style>
    @media (prefers-reduced-motion: reduce) {
      .packet { display: none; }
    }
  </style>
  <defs>${commonGlassDefs(themeName, t)}</defs>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  <text x="20" y="28" font-family="${FONT_MONO}" font-size="10.4" font-weight="700" letter-spacing="0.11em" fill="${t.emeraldBright}">LIVE SYSTEM ARCHITECTURES</text>
  <text x="${W - 20}" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">REAL-TIME DATA FLOW SCHEMATICS  ·  PRODUCTION DEPLOYED</text>

  <!-- AGILETRACK CARD -->
  ${bentoCardFrame(
    leftX, cY, cW, cH, 16, themeName, t,
    `<rect x="${leftX}" y="${cY}" width="${cW}" height="${cH}" fill="url(#meshEmerald-${themeName})" />
     <rect x="${leftX}" y="${cY}" width="${cW}" height="${cH}" fill="url(#dotGrid-${themeName})" opacity="0.55" />
     <rect x="${leftX}" y="${cY}" width="${cW}" height="3" fill="url(#emCyan-${themeName})" />`
  )}
  <text x="${leftX + 22}" y="${cY + 34}" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="${t.text}">AgileTrack</text>
  <rect x="${leftX + cW - 122}" y="${cY + 17}" width="100" height="22" rx="11" fill="${t.emerald}" fill-opacity="${t.badgeBgOp}" stroke="${t.emeraldBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <circle cx="${leftX + cW - 109}" cy="${cY + 28}" r="3" fill="${t.emeraldBright}" />
  <text x="${leftX + cW - 99}" y="${cY + 31.5}" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${t.pillTextEmerald}">LIVE DEMO</text>
  <text x="${leftX + 22}" y="${cY + 54}" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">Multi-tenant workspace, dependency &amp; release readiness engine</text>

  <!-- Diagram stage -->
  <rect x="${leftX + 16}" y="${cY + 70}" width="${cW - 32}" height="162" rx="12" fill="${t.inset}" stroke="${t.border}" />
  ${animatedPacket(agP1, t.emeraldBright, 1.8, 0, t)}
  ${animatedPacket(agP2, t.cyanBright, 2.2, 0.3, t)}
  ${animatedPacket(agP3, t.emeraldBright, 2.2, 1.0, t)}
  ${animatedPacket(agP4, t.indigoBright, 1.7, 0.6, t)}
  ${archNode(leftX + 24, cY + 102, 90, 52, 'React TS', 'Vite SPA', 'globe', t.cyanBright, t)}
  ${archNode(leftX + 150, cY + 102, 116, 52, 'Spring API', 'Workspace RBAC', 'server', t.emeraldBright, t)}
  ${archNode(leftX + 302, cY + 78, 112, 50, 'BFS Guard', 'Cycle detector', 'layers', t.cyanBright, t)}
  ${archNode(leftX + 302, cY + 140, 112, 50, 'Readiness', 'Blocks RELEASED', 'check', t.emeraldBright, t)}
  ${archNode(leftX + 150, cY + 188, 116, 36, 'PostgreSQL', '@Version -> 409', 'db', t.indigoBright, t)}

  ${renderPills(leftX + 20, cY + 246, ['Spring Boot', 'BFS Graph', 'Optimistic Lock', 'Flyway'], t.emerald, t.pillTextEmerald)}
  <line x1="${leftX + 20}" y1="${cY + 278}" x2="${leftX + cW - 20}" y2="${cY + 278}" stroke="${t.border}" opacity="0.7" />
  <circle cx="${leftX + 26}" cy="${cY + 291}" r="4" fill="#b07219" />
  <text x="${leftX + 36}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.text}">Java</text>
  ${icon('star', leftX + 82, cY + 285, 12, t.muted, 2)}
  <text x="${leftX + 97}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${ag.stargazerCount}</text>
  ${icon('fork', leftX + 120, cY + 285, 12, t.muted, 2)}
  <text x="${leftX + 135}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${ag.forkCount}</text>
  <text x="${leftX + cW - 20}" y="${cY + 295}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.8" fill="${t.subtle}">Updated ${esc(formatMonthYear(ag.pushedAt))}</text>

  <!-- MEDVAULT CARD -->
  ${bentoCardFrame(
    rightX, cY, cW, cH, 16, themeName, t,
    `<rect x="${rightX}" y="${cY}" width="${cW}" height="${cH}" fill="url(#meshCyan-${themeName})" />
     <rect x="${rightX}" y="${cY}" width="${cW}" height="${cH}" fill="url(#meshIndigo-${themeName})" opacity="0.75" />
     <rect x="${rightX}" y="${cY}" width="${cW}" height="${cH}" fill="url(#dotGrid-${themeName})" opacity="0.55" />
     <rect x="${rightX}" y="${cY}" width="${cW}" height="3" fill="url(#cyanIndigo-${themeName})" />`
  )}
  <text x="${rightX + 22}" y="${cY + 34}" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="${t.text}">MedVault</text>
  <rect x="${rightX + cW - 122}" y="${cY + 17}" width="100" height="22" rx="11" fill="${t.cyan}" fill-opacity="${t.badgeBgOp}" stroke="${t.cyanBright}" stroke-opacity="${t.badgeStrokeOp}" />
  <circle cx="${rightX + cW - 109}" cy="${cY + 28}" r="3" fill="${t.cyanBright}" />
  <text x="${rightX + cW - 99}" y="${cY + 31.5}" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${t.pillTextCyan}">LIVE DEMO</text>
  <text x="${rightX + 22}" y="${cY + 54}" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">Role-based clinical records, instant JWT revoke &amp; audit trail</text>

  <!-- Diagram stage -->
  <rect x="${rightX + 16}" y="${cY + 70}" width="${cW - 32}" height="162" rx="12" fill="${t.inset}" stroke="${t.border}" />
  ${animatedPacket(mvP1, t.cyanBright, 1.8, 0.2, t)}
  ${animatedPacket(mvP2, t.indigoBright, 2.2, 0.5, t)}
  ${animatedPacket(mvP3, t.cyanBright, 2.2, 1.2, t)}
  ${animatedPacket(mvP4, t.emeraldBright, 1.7, 0.8, t)}
  ${archNode(rightX + 24, cY + 102, 90, 52, 'React 18', 'Query + TS', 'globe', t.cyanBright, t)}
  ${archNode(rightX + 150, cY + 102, 116, 52, 'JWT Filter', 'DB isActive()', 'shield', t.indigoBright, t)}
  ${archNode(rightX + 302, cY + 78, 112, 50, 'IDOR Guard', 'Assigned only', 'shield', t.cyanBright, t)}
  ${archNode(rightX + 302, cY + 140, 112, 50, 'Atomic Tx', 'Audit + Notify', 'layers', t.emeraldBright, t)}
  ${archNode(rightX + 150, cY + 188, 116, 36, 'PostgreSQL', 'Flyway 10 · v15', 'db', t.emeraldBright, t)}

  ${renderPills(rightX + 20, cY + 246, ['Java 21', 'Spring Sec 6', 'Audit Snapshots', 'Docker'], t.indigo, t.pillTextIndigo)}
  <line x1="${rightX + 20}" y1="${cY + 278}" x2="${rightX + cW - 20}" y2="${cY + 278}" stroke="${t.border}" opacity="0.7" />
  <circle cx="${rightX + 26}" cy="${cY + 291}" r="4" fill="#b07219" />
  <text x="${rightX + 36}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.text}">Java</text>
  ${icon('star', rightX + 82, cY + 285, 12, t.muted, 2)}
  <text x="${rightX + 97}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${mv.stargazerCount}</text>
  ${icon('fork', rightX + 120, cY + 285, 12, t.muted, 2)}
  <text x="${rightX + 135}" y="${cY + 295}" font-family="${FONT_MONO}" font-size="10.2" fill="${t.muted}">${mv.forkCount}</text>
  <text x="${rightX + cW - 20}" y="${cY + 295}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.8" fill="${t.subtle}">Updated ${esc(formatMonthYear(mv.pushedAt))}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 4. AUTO-SYNCED PINNED / PUBLIC REPOS BENTO (920 x dynamic)
// ---------------------------------------------------------------------------
function buildProjectsBentoSvg(themeName, model) {
  const t = THEMES[themeName];
  const W = 920;
  const cols = 2;
  const padX = 16;
  const gap = 16;
  const cardW = (W - padX * 2 - gap) / cols; // 436
  const cardH = 148;
  const topY = 44;
  const repos = model.featuredRepos.slice(0, 6);
  const rows = Math.max(1, Math.ceil(repos.length / cols));
  const H = topY + rows * cardH + (rows - 1) * gap + 16;

  const title = model.usingPinned ? 'PINNED REPOSITORIES' : 'FEATURED REPOSITORIES';
  const cards = repos
    .map((repo, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = padX + col * (cardW + gap);
      const y = topY + row * (cardH + gap);
      const badge = repo.homepageUrl ? 'LIVE' : model.usingPinned ? 'PINNED' : 'PUBLIC';
      const badgeW = badge.length * 7 + 20;
      const bx = x + cardW - 18 - badgeW;
      const accent = col === 0 ? t.emeraldBright : t.cyanBright;
      const accentSoft = col === 0 ? t.emerald : t.cyan;
      const pillText = col === 0 ? t.pillTextEmerald : t.pillTextCyan;

      const desc =
        model.config.featuredOverrides?.[repo.name]?.shortDesc ||
        repo.description ||
        'Public repository on GitHub.';
      const lines = wrapText(desc, 56, 3);
      const linesSvg = lines
        .map(
          (ln, li) =>
            `<text x="${x + 22}" y="${y + 62 + li * 17}" font-family="${FONT_SANS}" font-size="12.2" fill="${t.muted}">${esc(ln)}</text>`
        )
        .join('\n');

      const lang = repo.primaryLanguage?.name || 'Code';
      const langColor = repo.primaryLanguage?.color || t.langFallback;

      return `${bentoCardFrame(
        x, y, cardW, cardH, 16, themeName, t,
        `<rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" fill="url(#${col === 0 ? 'meshEmerald' : 'meshCyan'}-${themeName})" opacity="0.5" />
         <rect x="${x}" y="${y}" width="${cardW}" height="2" fill="${accent}" opacity="0.75" />`
      )}
      <text x="${x + 22}" y="${y + 34}" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="${t.text}">${esc(repo.name)}</text>
      <rect x="${bx}" y="${y + 18}" width="${badgeW}" height="21" rx="10.5" fill="${accentSoft}" fill-opacity="${t.badgeBgOp}" stroke="${accent}" stroke-opacity="${t.badgeStrokeOp}" />
      <text x="${bx + badgeW / 2}" y="${y + 31.8}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" letter-spacing="0.06em" fill="${pillText}">${badge}</text>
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

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="pb-t pb-d">
  <title id="pb-t">${esc(title)} — Auto-Synced</title>
  <desc id="pb-d">Auto-synced bento repository cards: ${repos.map((r) => r.name).join(', ')}.</desc>
  <defs>${commonGlassDefs(themeName, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />
  <text x="20" y="28" font-family="${FONT_MONO}" font-size="10.4" font-weight="700" letter-spacing="0.11em" fill="${t.cyanBright}">${esc(title)}  ·  AUTO-SYNCED</text>
  <text x="${W - 20}" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">Pin any repo on GitHub to update this grid automatically</text>
  ${cards}
</svg>`;
}

// ---------------------------------------------------------------------------
// 5. EXPERIENCE & ENGINEERING PILLARS BENTO (920 x 216)
// ---------------------------------------------------------------------------
function buildExperienceBentoSvg(themeName) {
  const t = THEMES[themeName];
  const W = 920;
  const H = 216;
  const left = { x: 16, y: 16, w: 520, h: 184 };
  const right = { x: 552, y: 16, w: 352, h: 184 };

  const pillars = [
    { x: right.x + 18, y: right.y + 52, title: 'API & Auth', sub: 'JWT · RBAC · IDOR', icon: 'shield', c: t.emeraldBright },
    { x: right.x + 182, y: right.y + 52, title: 'Data Design', sub: 'Postgres · Flyway', icon: 'db', c: t.cyanBright },
    { x: right.x + 18, y: right.y + 114, title: 'Reliability', sub: 'Locks · Audit Logs', icon: 'layers', c: t.indigoBright },
    { x: right.x + 182, y: right.y + 114, title: 'Full-Stack', sub: 'React 18 · Docker', icon: 'server', c: t.amberBright },
  ];

  const pillarSvg = pillars
    .map(
      (p) => `<rect x="${p.x}" y="${p.y}" width="152" height="52" rx="11" fill="${t.inset}" stroke="${t.border}" />
      ${icon(p.icon, p.x + 13, p.y + 16, 18, p.c, 1.9)}
      <text x="${p.x + 39}" y="${p.y + 23}" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="${t.text}">${esc(p.title)}</text>
      <text x="${p.x + 39}" y="${p.y + 39}" font-family="${FONT_MONO}" font-size="9" fill="${t.muted}">${esc(p.sub)}</text>`
    )
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ex-t ex-d">
  <title id="ex-t">Experience Timeline and Engineering Focus</title>
  <desc id="ex-d">Infosys Springboard Backend Developer Trainee and IBM SkillsBuild Virtual Web Development Intern, alongside core engineering strengths.</desc>
  <defs>${commonGlassDefs(themeName, t)}</defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.canvas}" stroke="${t.border}" />

  <!-- Experience timeline card -->
  ${bentoCardFrame(
    left.x, left.y, left.w, left.h, 16, themeName, t,
    `<rect x="${left.x}" y="${left.y}" width="${left.w}" height="${left.h}" fill="url(#meshEmerald-${themeName})" opacity="0.45" />`
  )}
  <text x="${left.x + 22}" y="${left.y + 32}" font-family="${FONT_MONO}" font-size="10" font-weight="700" letter-spacing="0.1em" fill="${t.emeraldBright}">EXPERIENCE TIMELINE</text>
  <line x1="${left.x + 32}" y1="${left.y + 62}" x2="${left.x + 32}" y2="${left.y + 144}" stroke="${t.border}" stroke-width="2" />

  <circle cx="${left.x + 32}" cy="${left.y + 62}" r="6" fill="${t.emeraldBright}" stroke="${t.card}" stroke-width="2" />
  <text x="${left.x + 50}" y="${left.y + 62}" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${t.text}">Infosys Springboard</text>
  <text x="${left.x + left.w - 22}" y="${left.y + 62}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.emeraldBright}">OCT – DEC 2025</text>
  <text x="${left.x + 50}" y="${left.y + 79}" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="${t.sub}">Backend Developer Trainee</text>
  <text x="${left.x + 50}" y="${left.y + 96}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">JWT-secured Spring Boot APIs, RBAC, @ControllerAdvice &amp; agile sprints.</text>

  <circle cx="${left.x + 32}" cy="${left.y + 132}" r="6" fill="${t.cyanBright}" stroke="${t.card}" stroke-width="2" />
  <text x="${left.x + 50}" y="${left.y + 132}" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${t.text}">IBM SkillsBuild (WBCEP)</text>
  <text x="${left.x + left.w - 22}" y="${left.y + 132}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.cyanBright}">JUL – AUG 2025</text>
  <text x="${left.x + 50}" y="${left.y + 149}" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="${t.sub}">Virtual Web Development Intern</text>
  <text x="${left.x + 50}" y="${left.y + 166}" font-family="${FONT_SANS}" font-size="11" fill="${t.muted}">MERN ordering app, MongoDB validation, Postman contracts &amp; Git flow.</text>

  <!-- Engineering Pillars bento -->
  ${bentoCardFrame(
    right.x, right.y, right.w, right.h, 16, themeName, t,
    `<rect x="${right.x}" y="${right.y}" width="${right.w}" height="${right.h}" fill="url(#meshIndigo-${themeName})" opacity="0.65" />`
  )}
  <text x="${right.x + 20}" y="${right.y + 32}" font-family="${FONT_MONO}" font-size="10" font-weight="700" letter-spacing="0.1em" fill="${t.indigoBright}">WHAT I SPECIALIZE IN</text>
  ${pillarSvg}
</svg>`;
}

function buildAutoRepoTable(model) {
  const rows = model.publicNonForkRepos.map((repo) => {
    const desc = model.config.featuredOverrides?.[repo.name]?.label || repo.description || '—';
    const lang = repo.primaryLanguage?.name || '—';
    const live = repo.homepageUrl ? `[Live ↗](${repo.homepageUrl})` : '—';
    const updated = formatMonthYear(repo.pushedAt || repo.updatedAt);
    return `| **[${repo.name}](${repo.url})** | ${desc} | ${lang} | ${live} | ${repo.stargazerCount} | ${updated} |`;
  });
  if (!rows.length) return '_No public project repositories found yet._';
  return ['| Repository | Focus | Language | Demo | Stars | Updated |', '| :--- | :--- | :--- | :---: | :---: | :---: |', ...rows].join('\n');
}

function buildAutoProjectLinks(model) {
  const palette = ['B91C1C', '0284C7', '4F46E5', 'D97706', '059669', 'DC2626'];
  return model.featuredRepos
    .map((repo, idx) => {
      const color = palette[idx % palette.length];
      const name = encodeURIComponent(repo.name.replace(/-/g, '--'));
      const lang = encodeURIComponent(repo.primaryLanguage?.name || 'Repo');
      const repoBadge = `<a href="${repo.url}"><img src="https://img.shields.io/badge/${name}-${lang}-0F172A?style=for-the-badge&amp;labelColor=${color}&amp;logo=github&amp;logoColor=white" height="32" alt="${repo.name} GitHub repository" /></a>`;
      if (repo.homepageUrl) {
        const liveBadge = `<a href="${repo.homepageUrl}"><img src="https://img.shields.io/badge/LIVE_DEMO-↗-${color}?style=for-the-badge&amp;labelColor=0F172A" height="32" alt="${repo.name} live demo" /></a>`;
        return `${repoBadge}&nbsp;${liveBadge}`;
      }
      return repoBadge;
    })
    .join('&nbsp;&nbsp;&nbsp;');
}

function replaceBlock(content, markerName, replacement) {
  const start = `<!-- AUTO:${markerName}:START -->`;
  const end = `<!-- AUTO:${markerName}:END -->`;
  const regex = new RegExp(`${start}[\\s\\S]*?${end}`, 'm');
  if (!regex.test(content)) return content;
  return content.replace(regex, `${start}\n${replacement}\n${end}`);
}

function computeTopLanguages(repos) {
  const totals = new Map();
  let sum = 0;
  for (const repo of repos) {
    if (repo.isPrivate || repo.isFork || repo.isArchived) continue;
    for (const edge of repo.languages?.edges || []) {
      const name = edge?.node?.name;
      const color = edge?.node?.color || '#64748B';
      const size = edge?.size || 0;
      if (!name || size <= 0) continue;
      sum += size;
      const prev = totals.get(name);
      totals.set(name, { name, color, size: (prev?.size || 0) + size });
    }
  }
  if (sum === 0) return [];
  return Array.from(totals.values())
    .sort((a, b) => b.size - a.size)
    .slice(0, 5)
    .map((item) => ({ ...item, pct: (item.size / sum) * 100 }));
}

async function main() {
  const config = readJsonFile(CONFIG_PATH);
  const snapshotIdx = process.argv.indexOf('--snapshot');
  let raw;
  if (snapshotIdx !== -1 && process.argv[snapshotIdx + 1]) {
    raw = readJsonFile(path.resolve(process.argv[snapshotIdx + 1]));
  } else {
    const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || '';
    raw = await fetchGitHubGraphQL(config.handle, token);
  }

  const user = raw?.data?.user;
  if (!user) throw new Error('Missing data.user in GitHub GraphQL payload.');

  // Strictly exclude private repositories so no private metadata ever leaks.
  const allPublicRepos = (user.repositories?.nodes || []).filter((r) => !r.isPrivate && !r.isArchived);
  const publicNonForkRepos = allPublicRepos.filter(
    (r) => !r.isFork && r.name.toLowerCase() !== config.handle.toLowerCase()
  );
  const pinnedPublic = (user.pinnedItems?.nodes || []).filter((r) => r && !r.isPrivate);
  const usingPinned = pinnedPublic.length > 0;
  const featuredRepos = usingPinned ? pinnedPublic : publicNonForkRepos.slice(0, 6);

  const cal = user.contributionsCollection?.contributionCalendar;
  const weeks = cal?.weeks || [];
  const allDays = weeks.flatMap((w) => w.contributionDays || []);
  const streaks = computeStreaks(allDays);

  const leetcode = await fetchLeetCodeStats(config.competitive.leetcodeHandle, config.competitive.leetcode);
  const codechef = config.competitive.codechef;
  const totalSolved = Math.max(
    config.competitive.totalSolvedFallback || 0,
    (leetcode.solved || 0) + (codechef.solved || 0)
  );

  const model = {
    config,
    followers: user.followers?.totalCount ?? 0,
    publicRepoCount: allPublicRepos.length,
    totalStars: allPublicRepos.reduce((acc, r) => acc + (r.stargazerCount || 0), 0),
    totalForks: allPublicRepos.reduce((acc, r) => acc + (r.forkCount || 0), 0),
    totalContributions: cal?.totalContributions ?? 0,
    commits: user.contributionsCollection?.totalCommitContributions ?? 0,
    prs: user.contributionsCollection?.totalPullRequestContributions ?? 0,
    issues: user.contributionsCollection?.totalIssueContributions ?? 0,
    restricted: user.contributionsCollection?.restrictedContributionsCount ?? 0,
    weeks,
    streaks,
    topLanguages: computeTopLanguages(publicNonForkRepos),
    featuredRepos,
    publicNonForkRepos,
    usingPinned,
    competitive: {
      leetcode,
      codechef,
      totalSolved,
      credential: config.competitive.credential,
    },
    updatedLabel: formatCompactDate(new Date()),
  };

  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  const activeTheme = (config.theme || 'bento').toLowerCase();
  let generatedCount = 10;
  if (activeTheme === 'spiderverse') {
    const svFiles = renderSpiderVerseTheme(model);
    generatedCount = Object.keys(svFiles).length;
    for (const [name, svg] of Object.entries(svFiles)) {
      fs.writeFileSync(path.join(ASSETS_DIR, name), svg, 'utf8');
    }
  } else if (activeTheme === 'marvel') {
    const marvelFiles = renderMarvelTheme(model);
    for (const [name, svg] of Object.entries(marvelFiles)) {
      fs.writeFileSync(path.join(ASSETS_DIR, name), svg, 'utf8');
    }
  } else {
    for (const themeName of ['dark', 'light']) {
      fs.writeFileSync(path.join(ASSETS_DIR, `bento-hero-${themeName}.svg`), buildBentoHeroSvg(themeName, model), 'utf8');
      fs.writeFileSync(path.join(ASSETS_DIR, `snake-${themeName}.svg`), buildSnakeSvg(themeName, model), 'utf8');
      fs.writeFileSync(path.join(ASSETS_DIR, `arch-showcase-${themeName}.svg`), buildArchShowcaseSvg(themeName, model), 'utf8');
      fs.writeFileSync(path.join(ASSETS_DIR, `projects-bento-${themeName}.svg`), buildProjectsBentoSvg(themeName, model), 'utf8');
      fs.writeFileSync(path.join(ASSETS_DIR, `experience-bento-${themeName}.svg`), buildExperienceBentoSvg(themeName), 'utf8');
    }
  }

  if (fs.existsSync(README_PATH)) {
    let readme = fs.readFileSync(README_PATH, 'utf8');
    readme = replaceBlock(readme, 'PROJECTS', buildAutoProjectLinks(model));
    readme = replaceBlock(readme, 'REPOS', buildAutoRepoTable(model));
    const showcased = new Set(['agiletrack', 'medvault']);
    const hasExtra = model.featuredRepos.some((r) => !showcased.has(r.name.toLowerCase()));
    const extraBlock = hasExtra
      ? `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="./assets/projects-bento-dark.svg" />\n  <source media="(prefers-color-scheme: light)" srcset="./assets/projects-bento-light.svg" />\n  <img alt="More public repositories automatically synced from GitHub" src="./assets/projects-bento-dark.svg" width="100%" />\n</picture>`
      : '';
    readme = replaceBlock(readme, 'EXTRA_PROJECTS', extraBlock);
    const themeLabel =
      activeTheme === 'spiderverse'
        ? 'Spider-Verse Edition'
        : activeTheme === 'marvel'
          ? 'Stark × Chaos × Web × Storm'
          : 'Linear / Apple Bento';
    readme = replaceBlock(
      readme,
      'UPDATED',
      `<sub>Auto-synced directly from GitHub GraphQL · Theme: <b>${themeLabel}</b> · Last updated <b>${model.updatedLabel} UTC</b></sub>`
    );
    fs.writeFileSync(README_PATH, readme, 'utf8');
  }

  console.log(
    `Generated ${generatedCount} SVGs [theme=${activeTheme}] (${model.featuredRepos.length} featured repos, ${model.publicRepoCount} public repos, ${model.totalContributions} contributions).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
