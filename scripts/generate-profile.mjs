import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderSpiderVerseTheme } from './render-spiderverse.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS_DIR = path.join(ROOT, 'assets');
const CONFIG_PATH = path.join(ROOT, 'data', 'profile.json');
const README_PATH = path.join(ROOT, 'README.md');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SHOWCASED = new Set(['agiletrack', 'medvault']);

function readJsonFile(filePath) {
  const buf = fs.readFileSync(filePath);
  const text =
    buf[0] === 0xff && buf[1] === 0xfe
      ? buf.toString('utf16le').slice(1)
      : buf.toString('utf8').replace(/^\uFEFF/, '');
  return JSON.parse(text);
}

const formatCompactDate = (date) => `${String(date.getUTCDate()).padStart(2, '0')} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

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
  return [...totals.values()]
    .sort((a, b) => b.size - a.size)
    .slice(0, 5)
    .map((item) => ({ ...item, pct: (item.size / sum) * 100 }));
}

function replaceBlock(content, markerName, replacement) {
  const start = `<!-- AUTO:${markerName}:START -->`;
  const end = `<!-- AUTO:${markerName}:END -->`;
  const regex = new RegExp(`${start}[\\s\\S]*?${end}`, 'm');
  if (!regex.test(content)) return content;
  return content.replace(regex, `${start}\n${replacement}\n${end}`);
}

async function fetchGitHubGraphQL(username, token) {
  const query = `query($login: String!) {
    user(login: $login) {
      login name bio location
      followers { totalCount }
      following { totalCount }
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes { ... on Repository { name nameWithOwner description url homepageUrl stargazerCount forkCount isFork isPrivate isArchived primaryLanguage { name color } updatedAt pushedAt } }
      }
      repositories(first: 100, ownerAffiliations: OWNER, orderBy: { field: PUSHED_AT, direction: DESC }) {
        nodes { name nameWithOwner description url homepageUrl stargazerCount forkCount isFork isPrivate isArchived primaryLanguage { name color } languages(first: 8, orderBy: { field: SIZE, direction: DESC }) { edges { size node { name color } } } updatedAt pushedAt }
      }
      contributionsCollection {
        totalCommitContributions totalPullRequestContributions totalIssueContributions totalPullRequestReviewContributions restrictedContributionsCount
        contributionCalendar { totalContributions weeks { contributionDays { date contributionCount weekday color } } }
      }
    }
  }`;
  const headers = { 'Content-Type': 'application/json', 'User-Agent': '0-YuvrajSingh-profile-generator' };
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
    const query = `query($username: String!) {
      matchedUser(username: $username) { submitStatsGlobal { acSubmissionNum { difficulty count } } }
      userContestRanking(username: $username) { rating attendedContestsCount }
    }`;
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0' },
      body: JSON.stringify({ query, variables: { username: handle } }),
      signal: controller.signal,
    });
    if (!res.ok) return fallback;
    const json = await res.json();
    const solved = json?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum?.find((x) => x.difficulty === 'All');
    const ranking = json?.data?.userContestRanking;
    if (!solved && !ranking) return fallback;
    return {
      rating: ranking?.rating != null ? Math.round(ranking.rating) : fallback.rating,
      solved: solved?.count ?? fallback.solved,
      contests: ranking?.attendedContestsCount ?? fallback.contests,
    };
  } catch {
    return fallback;
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const config = readJsonFile(CONFIG_PATH);
  const snapshotIdx = process.argv.indexOf('--snapshot');
  const raw =
    snapshotIdx !== -1 && process.argv[snapshotIdx + 1]
      ? readJsonFile(path.resolve(process.argv[snapshotIdx + 1]))
      : await fetchGitHubGraphQL(config.handle, process.env.GH_TOKEN || process.env.GITHUB_TOKEN || '');
  const user = raw?.data?.user;
  if (!user) throw new Error('Missing data.user in GitHub GraphQL payload.');

  // Only public, non-archived repositories; pinned items additionally exclude forks and archived repos.
  const allPublicRepos = (user.repositories?.nodes || []).filter((r) => !r.isPrivate && !r.isArchived);
  const publicNonForkRepos = allPublicRepos.filter((r) => !r.isFork && r.name.toLowerCase() !== config.handle.toLowerCase());
  const pinnedPublic = (user.pinnedItems?.nodes || []).filter((r) => r && !r.isPrivate && !r.isFork && !r.isArchived);
  const featuredRepos = pinnedPublic.length ? pinnedPublic : publicNonForkRepos.slice(0, 6);

  const cal = user.contributionsCollection?.contributionCalendar; const weeks = cal?.weeks || [];
  const leetcode = await fetchLeetCodeStats(config.competitive.leetcodeHandle, config.competitive.leetcode); const codechef = config.competitive.codechef;
  const model = {
    config,
    weeks,
    streaks: computeStreaks(weeks.flatMap((w) => w.contributionDays || [])),
    totalContributions: cal?.totalContributions ?? 0,
    publicRepoCount: allPublicRepos.length,
    totalStars: allPublicRepos.reduce((acc, r) => acc + (r.stargazerCount || 0), 0),
    commits: user.contributionsCollection?.totalCommitContributions ?? 0,
    prs: user.contributionsCollection?.totalPullRequestContributions ?? 0,
    topLanguages: computeTopLanguages(publicNonForkRepos),
    featuredRepos,
    publicNonForkRepos,
    competitive: { leetcode, codechef, totalSolved: (leetcode.solved || 0) + (codechef.solved || 0) },
    updatedLabel: formatCompactDate(new Date()),
  };

  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  const files = renderSpiderVerseTheme(model);
  for (const [name, svg] of Object.entries(files)) fs.writeFileSync(path.join(ASSETS_DIR, name), svg, 'utf8');

  const hasExtra = featuredRepos.some((r) => !SHOWCASED.has(r.name.toLowerCase()));
  if (!hasExtra) {
    for (const name of fs.readdirSync(ASSETS_DIR)) {
      if (/^projects-bento-.*\.svg$/.test(name)) fs.unlinkSync(path.join(ASSETS_DIR, name));
    }
  }
  const extraBlock = hasExtra
    ? `<p>\n  <picture>\n    <source media="(prefers-color-scheme: dark)" srcset="./assets/projects-bento-dark.svg" />\n    <source media="(prefers-color-scheme: light)" srcset="./assets/projects-bento-light.svg" />\n    <img alt="More public repositories automatically synced from GitHub" src="./assets/projects-bento-light.svg" width="100%" />\n  </picture>\n</p>`
    : '';
  if (fs.existsSync(README_PATH)) {
    const readme = fs.readFileSync(README_PATH, 'utf8');
    const updated = replaceBlock(readme, 'EXTRA_PROJECTS', extraBlock);
    if (updated !== readme) fs.writeFileSync(README_PATH, updated, 'utf8');
  }
  const summary = `Generated ${Object.keys(files).length} SVGs (${featuredRepos.length} featured, ${allPublicRepos.length} public repos, ${model.totalContributions} contributions).`;
  console.log(summary);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
