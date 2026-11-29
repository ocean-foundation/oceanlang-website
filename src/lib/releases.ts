// Release cards for /releases/. Each content/releases/*.txt file is one card:
//
//   === v0.2.2
//   Markdown describing the release.
//
// The tag after `===` names the matching GitHub release on COMPILER_REPO. Bare
// `v*` tags are stable releases; `nightly-<date>` tags are nightly builds. At
// build time (the page is prerendered) the release's assets and the commits
// since the previous release on the same channel are fetched from the GitHub API.
import { Marked } from 'marked';
import { COMPILER_REPO } from '#lib/downloads.ts';

export type ReleaseAsset = { name: string; url: string; size: number };
export type ReleaseCommit = { sha: string; url: string; message: string; author: string };
export type ReleasePull = { number: number; url: string; title: string; branch: string };
export type ReleaseChannel = 'stable' | 'nightly';
export type ReleaseCard = {
 tag: string;
 channel: ReleaseChannel;
 html: string;
 // Plain text of the card body, for search.
 text: string;
 url: string;
 publishedAt: string | null;
 previousTag: string | null;
 compareUrl: string | null;
 assets: ReleaseAsset[];
 pulls: ReleasePull[];
 commits: ReleaseCommit[];
 // Whether a GitHub release with this tag was found, and whether its commits loaded.
 found: boolean;
 changesLoaded: boolean;
};

const API = `https://api.github.com/repos/${COMPILER_REPO}`;
const WEB = `https://github.com/${COMPILER_REPO}`;

type GitHubRelease = {
 tag_name: string;
 published_at: string | null;
 prerelease: boolean;
 draft: boolean;
 html_url: string;
 assets: { name: string; browser_download_url: string; size: number }[];
};
type GitHubCommit = {
 sha: string;
 html_url: string;
 parents: unknown[];
 commit: { message: string; author: { name: string } | null };
 author: { login: string } | null;
};

const sources = import.meta.glob('/content/releases/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function parseCard(text: string, origin: string): { tag: string; body: string } {
 const lines = text.replace(/\r\n/g, '\n').split('\n');
 const start = lines.findIndex(line => line.trim() !== '');
 const header = lines[start]?.match(/^===\s+(\S+)\s*$/);
 if (!header) throw new Error(`${origin}: a release card must start with "=== <tag>"`);
 return { tag: header[1], body: lines.slice(start + 1).join('\n').trim() };
}

// Newest first: v0.10.0 > v0.9.1 > v0.9.0 > v0.9.0-rc.1.
export function compareTags(a: string, b: string): number {
 const parse = (tag: string) => {
  const m = tag.match(/^v?(\d+)\.(\d+)\.(\d+)(?:-(.+))?$/);
  return m ? { nums: [+m[1], +m[2], +m[3]], pre: m[4] ?? null } : null;
 };
 const x = parse(a), y = parse(b);
 if (!x || !y) return b.localeCompare(a, undefined, { numeric: true });
 for (let i = 0; i < 3; i++) if (x.nums[i] !== y.nums[i]) return y.nums[i] - x.nums[i];
 if (x.pre === y.pre) return 0;
 if (x.pre === null) return -1;
 if (y.pre === null) return 1;
 return y.pre.localeCompare(x.pre, undefined, { numeric: true });
}

export const channelOf = (tag: string): ReleaseChannel => tag.startsWith('nightly') ? 'nightly' : 'stable';

async function github<T>(fetchFn: typeof fetch, path: string): Promise<T> {
 const headers: Record<string, string> = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'oceanlang-website',
  'X-GitHub-Api-Version': '2022-11-28'
 };
 // Optional: raises the API rate limit for builds (60/hour unauthenticated).
 const token = globalThis.process?.env?.GITHUB_TOKEN;
 if (token) headers.Authorization = `Bearer ${token}`;
 const response = await fetchFn(API + path, { headers });
 if (!response.ok) throw new Error(`GitHub API ${path}: ${response.status} ${response.statusText}`);
 return response.json() as Promise<T>;
}

function splitCommits(commits: GitHubCommit[]) {
 const pulls: ReleasePull[] = [];
 const rest: ReleaseCommit[] = [];
 for (const c of commits) {
  const [subject, ...bodyLines] = c.commit.message.split('\n');
  const merge = subject.match(/^Merge pull request #(\d+) from (\S+)/);
  const squash = subject.match(/^(.*)\s\(#(\d+)\)$/);
  if (merge) {
   const number = +merge[1];
   const title = bodyLines.map(l => l.trim()).find(Boolean) ?? subject;
   pulls.push({ number, url: `${WEB}/pull/${number}`, title, branch: merge[2] });
   continue;
  }
  if (squash) {
   const number = +squash[2];
   pulls.push({ number, url: `${WEB}/pull/${number}`, title: squash[1], branch: '' });
  }
  if (c.parents.length > 1) continue; // other merge commits add nothing readable
  rest.push({
   sha: c.sha,
   url: c.html_url,
   message: subject,
   author: c.author?.login ?? c.commit.author?.name ?? 'unknown'
  });
 }
 // Newest first, like the cards.
 return { pulls: pulls.reverse(), commits: rest.reverse() };
}

const markdown = new Marked({ gfm: true });

const htmlToText = (html: string) => html.replace(/<[^>]+>/g, ' ')
 .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
 .replace(/\s+/g, ' ').trim();

// Newest first by publish date; cards not yet published on GitHub go first.
function compareCards(a: ReleaseCard, b: ReleaseCard) {
 if (a.publishedAt !== b.publishedAt) {
  if (!a.publishedAt) return -1;
  if (!b.publishedAt) return 1;
  return b.publishedAt.localeCompare(a.publishedAt);
 }
 return compareTags(a.tag, b.tag);
}

async function listReleases(fetchFn: typeof fetch) {
 // Nightlies are published daily, so page through to reach older stable releases.
 const all: GitHubRelease[] = [];
 for (let page = 1; page <= 10; page++) {
  const batch = await github<GitHubRelease[]>(fetchFn, `/releases?per_page=100&page=${page}`);
  all.push(...batch);
  if (batch.length < 100) break;
 }
 return all;
}

let cached: Promise<ReleaseCard[]> | undefined;

export function loadReleases(fetchFn: typeof fetch): Promise<ReleaseCard[]> {
 // One fetch per build (and per dev-server process).
 return cached ??= buildReleases(fetchFn).catch(error => { cached = undefined; throw error; });
}

async function buildReleases(fetchFn: typeof fetch): Promise<ReleaseCard[]> {
 const cards = Object.entries(sources)
  .map(([path, text]) => parseCard(text, path));
 const seen = new Set<string>();
 for (const card of cards) {
  if (seen.has(card.tag)) throw new Error(`content/releases: duplicate release card for ${card.tag}`);
  seen.add(card.tag);
 }

 let releases: GitHubRelease[] = [];
 try {
  releases = await listReleases(fetchFn);
 } catch (error) {
  console.warn(`[releases] ${(error as Error).message}; rendering cards without GitHub data`);
  cached = undefined; // retry on the next load instead of caching the failure
 }
 // Releases per channel, newest first, used to find each card's predecessor.
 const published = releases.filter(r => !r.draft);
 const byChannel = {
  stable: published.filter(r => channelOf(r.tag_name) === 'stable').sort((a, b) => compareTags(a.tag_name, b.tag_name)),
  nightly: published.filter(r => channelOf(r.tag_name) === 'nightly').sort((a, b) => compareTags(a.tag_name, b.tag_name))
 };

 const built = await Promise.all(cards.map(async ({ tag, body }): Promise<ReleaseCard> => {
  const html = await markdown.parse(body);
  const card: ReleaseCard = {
   tag,
   channel: channelOf(tag),
   html,
   text: htmlToText(html),
   url: `${WEB}/releases/tag/${encodeURIComponent(tag)}`,
   publishedAt: null,
   previousTag: null,
   compareUrl: null,
   assets: [],
   pulls: [],
   commits: [],
   found: false,
   changesLoaded: false
  };
  const release = releases.find(r => r.tag_name === tag);
  if (!release) return card;
  card.found = true;
  card.publishedAt = release.published_at;
  card.assets = release.assets.map(a => ({ name: a.name, url: a.browser_download_url, size: a.size }));
  const sameChannel = byChannel[card.channel];
  const index = sameChannel.findIndex(r => r.tag_name === tag);
  const previous = index >= 0 ? sameChannel[index + 1] : undefined;
  try {
   let commits: GitHubCommit[];
   if (previous) {
    const range = `${encodeURIComponent(previous.tag_name)}...${encodeURIComponent(tag)}`;
    commits = (await github<{ commits: GitHubCommit[] }>(fetchFn, `/compare/${range}?per_page=250`)).commits;
    card.previousTag = previous.tag_name;
    card.compareUrl = `${WEB}/compare/${range}`;
   } else {
    // First release on this channel: the API returns newest first, the compare API oldest first.
    commits = (await github<GitHubCommit[]>(fetchFn, `/commits?sha=${encodeURIComponent(tag)}&per_page=100`)).reverse();
   }
   Object.assign(card, splitCommits(commits));
   card.changesLoaded = true;
  } catch (error) {
   console.warn(`[releases] ${tag}: ${(error as Error).message}`);
  }
  return card;
 }));
 return built.sort(compareCards);
}
