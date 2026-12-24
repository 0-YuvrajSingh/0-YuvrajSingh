import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS_DIR = path.join(ROOT, 'assets');
const CONFIG_PATH = path.join(ROOT, 'data', 'profile.json');
const README_PATH = path.join(ROOT, 'README.md');

const THEMES = {
  dark: {
    bg: '#0B0F14',
    card: '#111821',
    inset: '#0D131B',
    border: '#202A36',
    borderStrong: '#2D3C4E',
    grid: '#151D27',
    text: '#E6EDF3',
    muted: '#8B98A9',
    subtle: '#64748B',
    accent: '#6DB33F',
    accentBright: '#4ADE80',
    accentSoft: '#6DB33F',
    accentSoftOpacity: '0.14',
    accentBorder: '#6DB33F',
    accentBorderOpacity: '0.45',
    badgeText: '#86EFAC',
    heat: ['#161F2A', '#123A2A', '#1A653F', '#2B9D5A', '#6DB33F'],
    langFallback: '#64748B',
  },
  light: {
    bg: '#F6F8FA',
    card: '#FFFFFF',
    inset: '#F0F4F8',
    border: '#D6DEE8',
    borderStrong: '#BCC7D5',
    grid: '#E8EDF3',
    text: '#0F172A',
    muted: '#475569',
    subtle: '#64748B',
    accent: '#15803D',
    accentBright: '#16A34A',
    accentSoft: '#15803D',
    accentSoftOpacity: '0.10',
    accentBorder: '#15803D',
    accentBorderOpacity: '0.35',
    badgeText: '#166534',
    heat: ['#E8EDF2', '#C5EED1', '#74D194', '#2EA35F', '#15803D'],
    langFallback: '#64748B',
  },
};

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif";
const FONT_MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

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
  if (!cleaned) return ['No description provided yet.'];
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
    if (i === days.length - 1 && day.contributionCount === 0) {
      // Allow today to still be in progress without breaking the streak.
      continue;
    }
    if (day.contributionCount > 0) {
      current += 1;
    } else {
      break;
    }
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
              name
              nameWithOwner
              description
              url
              homepageUrl
              stargazerCount
              forkCount
              isFork
              isPrivate
              isArchived
              primaryLanguage { name color }
              updatedAt
              pushedAt
              repositoryTopics(first: 5) {
                nodes { topic { name } }
              }
            }
          }
        }
        repositories(first: 100, ownerAffiliations: OWNER, orderBy: { field: PUSHED_AT, direction: DESC }) {
          nodes {
            name
            nameWithOwner
            description
            url
            homepageUrl
            stargazerCount
            forkCount
            isFork
            isPrivate
            isArchived
            primaryLanguage { name color }
            languages(first: 8, orderBy: { field: SIZE, direction: DESC }) {
              edges {
                size
                node { name color }
              }
            }
            updatedAt
            pushedAt
            repositoryTopics(first: 5) {
              nodes { topic { name } }
            }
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
              contributionDays {
                date
                contributionCount
                weekday
                color
              }
            }
          }
        }
      }
    }
  `;

  const headers = {
    'Content-Type': 'application/json',
    'User-Agent': '0-YuvrajSingh-profile-generator',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL HTTP ${res.status}: ${await res.text()}`);
  }
  const json = await res.json();
  if (json.errors) {
    throw new Error(`GitHub GraphQL errors: ${JSON.stringify(json.errors)}`);
  }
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
          submitStatsGlobal {
            acSubmissionNum { difficulty count }
          }
        }
        userContestRanking(username: $username) {
          rating
          attendedContestsCount
        }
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
    const solved = allAc?.count ? Math.max(allAc.count, fallback.solved) : fallback.solved;
    const rating = ranking?.rating ? Math.round(ranking.rating) : fallback.rating;
    const contests = ranking?.attendedContestsCount
      ? Math.max(ranking.attendedContestsCount, fallback.contests)
      : fallback.contests;
    return { rating, solved, contests };
  } catch {
    return fallback;
  } finally {
    clearTimeout(timer);
  }
}

function buildHeroSvg(themeName, model) {
  const t = THEMES[themeName];
  const W = 880;
  const H = 224;
  const patternId = `heroGrid-${themeName}`;
  const railGradId = `heroRail-${themeName}`;

  const kpis = [
    { label: 'CONTRIBUTIONS (1Y)', value: String(model.totalContributions) },
    { label: 'PUBLIC REPOS', value: String(model.publicRepoCount) },
    { label: 'STARS / FORKS', value: `${model.totalStars} / ${model.totalForks}` },
    { label: 'FOLLOWERS', value: String(model.followers) },
  ];

  const kpiSvg = kpis
    .map((kpi, idx) => {
      const colX = 36 + idx * 208;
      const divider =
        idx > 0
          ? `<line x1="${colX - 20}" y1="158" x2="${colX - 20}" y2="202" stroke="${t.border}" stroke-width="1" />`
          : '';
      return `${divider}
      <text x="${colX}" y="175" font-family="${FONT_MONO}" font-size="10.5" font-weight="600" letter-spacing="0.08em" fill="${t.subtle}">${esc(kpi.label)}</text>
      <text x="${colX}" y="199" font-family="${FONT_SANS}" font-size="22" font-weight="700" fill="${t.text}">${esc(kpi.value)}</text>`;
    })
    .join('\n');

  const statusText = model.config.statusLabel || 'OPEN TO ROLES';
  const statusWidth = Math.max(118, statusText.length * 7.6 + 34);
  const statusX = W - 28 - statusWidth;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="hero-title hero-desc">
  <title id="hero-title">${esc(model.config.displayName)} — ${esc(model.config.role)}</title>
  <desc id="hero-desc">${esc(model.config.stackLine)}. ${esc(model.totalContributions)} contributions in the last year, ${model.publicRepoCount} public repositories, ${model.followers} followers.</desc>
  <defs>
    <pattern id="${patternId}" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="${t.grid}" stroke-width="1" />
    </pattern>
    <linearGradient id="${railGradId}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.accentBright}" />
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.35" />
    </linearGradient>
    <clipPath id="heroClip-${themeName}">
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" />
    </clipPath>
  </defs>

  <g clip-path="url(#heroClip-${themeName})">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${t.bg}" />
    <rect x="0" y="0" width="${W}" height="146" fill="url(#${patternId})" opacity="0.72" />
    <circle cx="${W - 95}" cy="46" r="150" fill="${t.accent}" opacity="${themeName === 'dark' ? '0.075' : '0.055'}" />
    <rect x="0" y="0" width="5" height="${H}" fill="url(#${railGradId})" />
    <rect x="0" y="146" width="${W}" height="${H - 146}" fill="${t.card}" />
    <line x1="0" y1="146" x2="${W}" y2="146" stroke="${t.border}" stroke-width="1" />
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${t.border}" stroke-width="1" />

  <!-- Top metadata bar -->
  <text x="36" y="34" font-family="${FONT_MONO}" font-size="11.5" font-weight="600" letter-spacing="0.06em" fill="${t.accent}">@${esc(model.config.handle)}  ·  ${esc(model.config.location)}  ·  ${esc(model.config.education)}</text>

  <!-- Status pill -->
  <rect x="${statusX}" y="17" width="${statusWidth}" height="24" rx="12" fill="${t.accentSoft}" fill-opacity="${t.accentSoftOpacity}" stroke="${t.accentBorder}" stroke-opacity="${t.accentBorderOpacity}" stroke-width="1" />
  <circle cx="${statusX + 14}" cy="29" r="3.5" fill="${t.accentBright}" />
  <text x="${statusX + 24}" y="33" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" letter-spacing="0.07em" fill="${t.badgeText}">${esc(statusText)}</text>

  <!-- Main identity -->
  <text x="36" y="84" font-family="${FONT_SANS}" font-size="40" font-weight="800" letter-spacing="-0.02em" fill="${t.text}">${esc(model.config.displayName)}</text>
  <text x="36" y="110" font-family="${FONT_SANS}" font-size="15.5" font-weight="600" fill="${t.muted}">${esc(model.config.role)}  <tspan fill="${t.accent}">—</tspan>  ${esc(model.config.stackLine)}</text>
  <text x="36" y="131" font-family="${FONT_SANS}" font-size="13" fill="${t.subtle}">${esc(model.config.tagline)}</text>

  <!-- KPI footer strip -->
  ${kpiSvg}
</svg>`;
}

function buildProjectsSvg(themeName, model) {
  const t = THEMES[themeName];
  const W = 880;
  const cols = 2;
  const padX = 28;
  const gap = 16;
  const cardW = (W - padX * 2 - gap) / cols; // 404
  const cardH = 148;
  const topOffset = 46;
  const repos = model.featuredRepos.slice(0, 6);
  const rows = Math.max(1, Math.ceil(repos.length / cols));
  const H = topOffset + rows * cardH + (rows - 1) * gap + 20;

  const modeLabel = model.usingPinned
    ? 'PINNED REPOSITORIES  ·  AUTO-SYNCED'
    : 'FEATURED REPOSITORIES  ·  AUTO-SYNCED';

  const cardsSvg =
    repos.length === 0
      ? `<rect x="${padX}" y="${topOffset}" width="${W - padX * 2}" height="96" rx="12" fill="${t.card}" stroke="${t.border}" />
         <text x="${W / 2}" y="${topOffset + 54}" text-anchor="middle" font-family="${FONT_SANS}" font-size="14" fill="${t.muted}">Public repositories will appear here automatically.</text>`
      : repos
          .map((repo, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = padX + col * (cardW + gap);
            const y = topOffset + row * (cardH + gap);
            const badge = repo.homepageUrl ? 'LIVE DEMO' : model.usingPinned ? 'PINNED' : 'PUBLIC';
            const badgeW = badge.length * 6.8 + 18;
            const badgeX = x + cardW - 18 - badgeW;
            const badgeFill = repo.homepageUrl ? t.accentSoft : t.inset;
            const badgeFillOpacity = repo.homepageUrl ? t.accentSoftOpacity : '1';
            const badgeStroke = repo.homepageUrl ? t.accentBorder : t.borderStrong;
            const badgeStrokeOpacity = repo.homepageUrl ? t.accentBorderOpacity : '1';
            const badgeColor = repo.homepageUrl ? t.badgeText : t.muted;

            const descText =
              model.config.featuredOverrides?.[repo.name]?.shortDesc ||
              repo.description ||
              'Public repository on GitHub.';
            const lines = wrapText(descText, 53, 3);
            const linesSvg = lines
              .map(
                (line, idx) =>
                  `<text x="${x + 20}" y="${y + 62 + idx * 17}" font-family="${FONT_SANS}" font-size="12.5" fill="${t.muted}">${esc(line)}</text>`
              )
              .join('\n');

            const langName = repo.primaryLanguage?.name || 'Code';
            const langColor = repo.primaryLanguage?.color || t.langFallback;
            const topBar = repo.homepageUrl
              ? `<path d="M ${x + 12} ${y} L ${x + cardW - 12} ${y}" stroke="${t.accent}" stroke-width="2.5" stroke-linecap="round" />`
              : '';

            const metaY = y + cardH - 18;
            const updatedLabel = formatMonthYear(repo.pushedAt || repo.updatedAt);

            return `<g>
  <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="12" fill="${t.card}" stroke="${t.border}" stroke-width="1" />
  ${topBar}
  <text x="${x + 20}" y="${y + 34}" font-family="${FONT_SANS}" font-size="17" font-weight="700" fill="${t.text}">${esc(repo.name)}</text>
  <rect x="${badgeX}" y="${y + 18}" width="${badgeW.toFixed(1)}" height="21" rx="10.5" fill="${badgeFill}" fill-opacity="${badgeFillOpacity}" stroke="${badgeStroke}" stroke-opacity="${badgeStrokeOpacity}" stroke-width="1" />
  <text x="${badgeX + badgeW / 2}" y="${y + 32}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" letter-spacing="0.06em" fill="${badgeColor}">${esc(badge)}</text>
  ${linesSvg}
  <line x1="${x + 20}" y1="${metaY - 17}" x2="${x + cardW - 20}" y2="${metaY - 17}" stroke="${t.border}" stroke-width="1" opacity="0.7" />
  <circle cx="${x + 25}" cy="${metaY - 4}" r="4.5" fill="${esc(langColor)}" />
  <text x="${x + 36}" y="${metaY}" font-family="${FONT_MONO}" font-size="11" fill="${t.text}">${esc(langName)}</text>
  <text x="${x + 132}" y="${metaY}" font-family="${FONT_MONO}" font-size="11" fill="${t.muted}">★ ${repo.stargazerCount}   ⑂ ${repo.forkCount}</text>
  <text x="${x + cardW - 20}" y="${metaY}" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${t.subtle}">Updated ${esc(updatedLabel)}</text>
</g>`;
          })
          .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="proj-title proj-desc">
  <title id="proj-title">Featured Repositories — ${esc(model.config.displayName)}</title>
  <desc id="proj-desc">Auto-synced repository cards showing ${repos.map((r) => r.name).join(', ')}.</desc>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />
  <text x="${padX}" y="29" font-family="${FONT_MONO}" font-size="10.8" font-weight="700" letter-spacing="0.1em" fill="${t.accent}">${esc(modeLabel)}</text>
  <text x="${W - padX}" y="29" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${t.subtle}">Pin any repo on GitHub to feature it here</text>
  ${cardsSvg}
</svg>`;
}

function buildActivitySvg(themeName, model) {
  const t = THEMES[themeName];
  const W = 880;
  const H = 266;
  const leftX = 28;
  const leftW = 544;
  const rightX = leftX + leftW + 16; // 588
  const rightW = W - rightX - 28; // 264

  // Heatmap geometry
  const weeks = model.weeks.slice(-53);
  const cell = 8.4;
  const step = 9.75;
  const gridX = leftX + 18;
  const gridY = 86;

  let lastMonth = -1;
  let monthLabels = '';
  const cells = [];

  weeks.forEach((week, wi) => {
    const firstDay = week.contributionDays[0];
    if (firstDay) {
      const m = new Date(firstDay.date + 'T00:00:00Z').getUTCMonth();
      if (m !== lastMonth && wi <= weeks.length - 3) {
        lastMonth = m;
        monthLabels += `<text x="${(gridX + wi * step).toFixed(1)}" y="${gridY - 9}" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">${MONTH_NAMES[m]}</text>\n`;
      }
    }
    week.contributionDays.forEach((day) => {
      const x = gridX + wi * step;
      const y = gridY + day.weekday * step;
      const fill = t.heat[heatLevel(day.contributionCount)];
      cells.push(
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cell}" height="${cell}" rx="2" fill="${fill}" />`
      );
    });
  });

  // Legend — aligned strictly inside the left card right padding (572 - 18 = 554)
  const legendX = leftX + leftW - 18 - 84; // 470
  const legendY = gridY + 7 * step + 14;
  const legendSvg =
    `<text x="${legendX - 8}" y="${legendY + 7.5}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">Less</text>` +
    t.heat
      .map(
        (c, idx) =>
          `<rect x="${legendX + idx * 11}" y="${legendY}" width="8.5" height="8.5" rx="2" fill="${c}" />`
      )
      .join('') +
    `<text x="${legendX + 58}" y="${legendY + 7.5}" font-family="${FONT_MONO}" font-size="9.5" fill="${t.subtle}">More</text>`;

  // Streak strip inside left panel
  const statsY = 202;
  const avgPerActiveDay =
    model.streaks.activeDays > 0 ? (model.totalContributions / model.streaks.activeDays).toFixed(1) : '0';
  const thirdStat =
    model.streaks.current > 0
      ? { label: 'CURRENT STREAK', value: `${model.streaks.current}d` }
      : { label: 'AVG / ACTIVE DAY', value: avgPerActiveDay };
  const leftStats = [
    { label: 'TOTAL (12 MO)', value: String(model.totalContributions) },
    { label: 'LONGEST STREAK', value: `${model.streaks.longest}d` },
    thirdStat,
    { label: 'ACTIVE DAYS', value: String(model.streaks.activeDays) },
  ];
  const leftStatsSvg = leftStats
    .map((s, idx) => {
      const sx = leftX + 20 + idx * 130;
      const div =
        idx > 0
          ? `<line x1="${sx - 12}" y1="${statsY - 2}" x2="${sx - 12}" y2="${statsY + 34}" stroke="${t.border}" stroke-width="1" />`
          : '';
      return `${div}
      <text x="${sx}" y="${statsY + 10}" font-family="${FONT_MONO}" font-size="9.5" font-weight="600" letter-spacing="0.06em" fill="${t.subtle}">${esc(s.label)}</text>
      <text x="${sx}" y="${statsY + 32}" font-family="${FONT_SANS}" font-size="18.5" font-weight="700" fill="${t.text}">${esc(s.value)}</text>`;
    })
    .join('\n');

  // Right panel: Top languages + Contribution breakdown
  const barX = rightX + 18;
  const barW = rightW - 36;
  const barY = 78;
  const langs = model.topLanguages.slice(0, 5);
  let cursor = barX;
  const barSegments = langs
    .map((l) => {
      const w = Math.max(4, (l.pct / 100) * barW);
      const seg = `<rect x="${cursor.toFixed(1)}" y="${barY}" width="${w.toFixed(1)}" height="9" fill="${esc(l.color)}" />`;
      cursor += w;
      return seg;
    })
    .join('');

  const langLegend = langs
    .map((l, idx) => {
      const rowY = 107 + idx * 17.5;
      return `<circle cx="${barX + 4.5}" cy="${rowY - 3.5}" r="4" fill="${esc(l.color)}" />
      <text x="${barX + 15}" y="${rowY}" font-family="${FONT_SANS}" font-size="11.5" fill="${t.text}">${esc(l.name)}</text>
      <text x="${rightX + rightW - 18}" y="${rowY}" text-anchor="end" font-family="${FONT_MONO}" font-size="11" fill="${t.muted}">${l.pct.toFixed(1)}%</text>`;
    })
    .join('\n');

  const breakdown = [
    { label: 'COMMITS', value: model.commits },
    { label: 'PULL REQS', value: model.prs },
    { label: 'ISSUES', value: model.issues },
    { label: 'PRIVATE', value: model.restricted },
  ];
  const breakSvg = breakdown
    .map((b, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = barX + col * 124;
      const valX = bx + 104;
      const by = 211 + row * 22;
      return `<text x="${bx}" y="${by}" font-family="${FONT_MONO}" font-size="9.2" letter-spacing="0.06em" fill="${t.subtle}">${esc(b.label)}</text>
      <text x="${valX}" y="${by}" text-anchor="end" font-family="${FONT_MONO}" font-size="11.8" font-weight="700" fill="${t.text}">${b.value}</text>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="act-title act-desc">
  <title id="act-title">GitHub Engineering Pulse — ${esc(model.config.displayName)}</title>
  <desc id="act-desc">52-week contribution heatmap with ${model.totalContributions} contributions, ${model.streaks.longest}-day longest streak, and language breakdown across owned repositories.</desc>
  <defs>
    <clipPath id="langBarClip-${themeName}">
      <rect x="${barX}" y="${barY}" width="${barW}" height="9" rx="4.5" />
    </clipPath>
  </defs>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />
  <text x="${leftX}" y="29" font-family="${FONT_MONO}" font-size="10.8" font-weight="700" letter-spacing="0.1em" fill="${t.accent}">ENGINEERING PULSE  ·  REPLACES EXTERNAL STATS</text>
  <text x="${W - 28}" y="29" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${t.subtle}">Auto-updated ${esc(model.updatedLabel)} UTC</text>

  <!-- Left heatmap panel -->
  <rect x="${leftX}" y="46" width="${leftW}" height="202" rx="12" fill="${t.card}" stroke="${t.border}" stroke-width="1" />
  <text x="${leftX + 18}" y="68" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">52-Week Contribution Calendar</text>
  ${monthLabels}
  ${cells.join('\n  ')}
  ${legendSvg}
  <line x1="${leftX + 18}" y1="190" x2="${leftX + leftW - 18}" y2="190" stroke="${t.border}" stroke-width="1" />
  ${leftStatsSvg}

  <!-- Right language + breakdown panel -->
  <rect x="${rightX}" y="46" width="${rightW}" height="202" rx="12" fill="${t.card}" stroke="${t.border}" stroke-width="1" />
  <text x="${barX}" y="68" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.text}">Top Languages</text>
  <g clip-path="url(#langBarClip-${themeName})">
    <rect x="${barX}" y="${barY}" width="${barW}" height="9" fill="${t.inset}" />
    ${barSegments}
  </g>
  ${langLegend}
  <line x1="${barX}" y1="190" x2="${rightX + rightW - 18}" y2="190" stroke="${t.border}" stroke-width="1" />
  ${breakSvg}
</svg>`;
}

function buildHighlightsSvg(themeName, model) {
  const t = THEMES[themeName];
  const W = 880;
  const H = 152;
  const padX = 28;
  const gap = 16;
  const cardW = (W - padX * 2 - gap * 3) / 4; // 194
  const cardY = 46;
  const cardH = 88;

  const cp = model.competitive;
  const cards = [
    {
      label: 'PROBLEMS SOLVED',
      value: `${cp.totalSolved}+`,
      sub: 'Across all platforms',
      accent: true,
    },
    {
      label: 'LEETCODE RATING',
      value: String(cp.leetcode.rating),
      sub: `${cp.leetcode.solved}+ solved · ${cp.leetcode.contests} contests`,
    },
    {
      label: 'CODECHEF RATING',
      value: String(cp.codechef.rating),
      sub: `${cp.codechef.solved}+ solved · peak ${cp.codechef.maxRating}`,
    },
    {
      label: cp.credential.title,
      value: cp.credential.value,
      sub: cp.credential.subtitle,
    },
  ];

  const cardsSvg = cards
    .map((c, idx) => {
      const x = padX + idx * (cardW + gap);
      const valColor = c.accent ? t.accentBright : t.text;
      const border = c.accent ? t.accentBorder : t.border;
      const borderOpacity = c.accent ? t.accentBorderOpacity : '1';
      return `<rect x="${x}" y="${cardY}" width="${cardW}" height="${cardH}" rx="12" fill="${t.card}" stroke="${border}" stroke-opacity="${borderOpacity}" stroke-width="1" />
  <text x="${x + 18}" y="${cardY + 25}" font-family="${FONT_MONO}" font-size="9.6" font-weight="700" letter-spacing="0.08em" fill="${t.subtle}">${esc(c.label)}</text>
  <text x="${x + 18}" y="${cardY + 56}" font-family="${FONT_SANS}" font-size="27" font-weight="800" fill="${valColor}">${esc(c.value)}</text>
  <text x="${x + 18}" y="${cardY + 75}" font-family="${FONT_SANS}" font-size="11.5" fill="${t.muted}">${esc(c.sub)}</text>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="hi-title hi-desc">
  <title id="hi-title">Competitive Programming and Credentials</title>
  <desc id="hi-desc">${cp.totalSolved}+ problems solved, LeetCode rating ${cp.leetcode.rating}, CodeChef rating ${cp.codechef.rating}, ${cp.credential.title} ${cp.credential.subtitle}.</desc>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />
  <text x="${padX}" y="29" font-family="${FONT_MONO}" font-size="10.8" font-weight="700" letter-spacing="0.1em" fill="${t.accent}">PROBLEM SOLVING  &amp;  CREDENTIALS</text>
  <text x="${W - padX}" y="29" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${t.subtle}">LeetCode synced when available</text>
  ${cardsSvg}
</svg>`;
}

function buildAutoRepoTable(model) {
  const rows = model.publicNonForkRepos.map((repo) => {
    const desc =
      model.config.featuredOverrides?.[repo.name]?.label ||
      repo.description ||
      '—';
    const lang = repo.primaryLanguage?.name || '—';
    const live = repo.homepageUrl ? `[Live](${repo.homepageUrl})` : '—';
    const updated = formatMonthYear(repo.pushedAt || repo.updatedAt);
    const nameCell = `**[${repo.name}](${repo.url})**`;
    return `| ${nameCell} | ${desc} | ${lang} | ${live} | ★ ${repo.stargazerCount} | ${updated} |`;
  });

  if (rows.length === 0) {
    return '_No public project repositories found yet._';
  }

  return [
    '| Repository | Focus | Language | Demo | Stars | Updated |',
    '| :--- | :--- | :--- | :---: | :---: | :---: |',
    ...rows,
  ].join('\n');
}

function buildAutoProjectLinks(model) {
  const links = model.featuredRepos.map((repo) => {
    const parts = [`[${repo.name}](${repo.url})`];
    if (repo.homepageUrl) parts.push(`[Live Demo ↗](${repo.homepageUrl})`);
    return `\`${repo.primaryLanguage?.name || 'Repo'}\` ${parts.join(' · ')}`;
  });
  return links.length ? links.join(' &nbsp;|&nbsp; ') : '';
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
    const edges = repo.languages?.edges || [];
    for (const edge of edges) {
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

  // Strictly filter out private repos so private names/metrics never leak publicly.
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

  const totalStars = allPublicRepos.reduce((acc, r) => acc + (r.stargazerCount || 0), 0);
  const totalForks = allPublicRepos.reduce((acc, r) => acc + (r.forkCount || 0), 0);

  const leetcode = await fetchLeetCodeStats(config.competitive.leetcodeHandle, config.competitive.leetcode);
  const codechef = config.competitive.codechef;
  const totalSolved = Math.max(
    config.competitive.totalSolvedFallback || 0,
    (leetcode.solved || 0) + (codechef.solved || 0)
  );

  const now = new Date();
  const model = {
    config,
    followers: user.followers?.totalCount ?? 0,
    publicRepoCount: allPublicRepos.length,
    totalStars,
    totalForks,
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
    updatedLabel: formatCompactDate(now),
  };

  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  for (const themeName of ['dark', 'light']) {
    fs.writeFileSync(path.join(ASSETS_DIR, `hero-${themeName}.svg`), buildHeroSvg(themeName, model), 'utf8');
    fs.writeFileSync(path.join(ASSETS_DIR, `projects-${themeName}.svg`), buildProjectsSvg(themeName, model), 'utf8');
    fs.writeFileSync(path.join(ASSETS_DIR, `activity-${themeName}.svg`), buildActivitySvg(themeName, model), 'utf8');
    fs.writeFileSync(path.join(ASSETS_DIR, `highlights-${themeName}.svg`), buildHighlightsSvg(themeName, model), 'utf8');
  }

  if (fs.existsSync(README_PATH)) {
    let readme = fs.readFileSync(README_PATH, 'utf8');
    readme = replaceBlock(readme, 'PROJECTS', buildAutoProjectLinks(model));
    readme = replaceBlock(readme, 'REPOS', buildAutoRepoTable(model));
    readme = replaceBlock(
      readme,
      'UPDATED',
      `<sub>Auto-generated directly from GitHub GraphQL · Last synced **${model.updatedLabel} UTC** · No external stats proxy required</sub>`
    );
    fs.writeFileSync(README_PATH, readme, 'utf8');
  }

  console.log(
    `Generated 8 SVG assets (${model.featuredRepos.length} featured repos, ${model.publicRepoCount} public repos, ${model.totalContributions} contributions).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
