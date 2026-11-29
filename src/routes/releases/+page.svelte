<script lang="ts">
 import { onMount, tick } from 'svelte';
 import { replaceState } from '$app/navigation';
 import type { PageData } from './$types';
 import { COMPILER_REPO } from '#lib/downloads.ts';
 let { data }: { data: PageData } = $props();

 let query = $state('');
 let tocOpen = $state(false);
 let current = $state<string | null>(null);
 let mounted = false;

 // Search over the tag, card text, pull requests, and commits.
 const haystacks = $derived(new Map(data.releases.map(r => [r.tag, [
  r.tag, r.text,
  ...r.pulls.map(p => `#${p.number} ${p.title}`),
  ...r.commits.map(c => `${c.sha.slice(0, 7)} ${c.message} ${c.author}`)
 ].join(' ').toLowerCase()])));
 const terms = $derived(query.toLowerCase().split(/\s+/).filter(Boolean));
 const visible = $derived(data.releases.filter(r =>
  terms.every(t => haystacks.get(r.tag)!.includes(t))));
 const visibleTags = $derived(new Set(visible.map(r => r.tag)));

 // The TOC always lists every release; jumping to one hidden by the search clears the search first.
 async function jumpTo(event: MouseEvent, tag: string) {
  tocOpen = false;
  if (visibleTags.has(tag)) return;
  event.preventDefault();
  query = '';
  await tick();
  location.hash = tag;
 }

 const latest = $derived({
  stable: data.releases.find(r => r.channel === 'stable' && r.found)?.tag,
  nightly: data.releases.find(r => r.channel === 'nightly' && r.found)?.tag
 });

 onMount(() => {
  query = new URL(location.href).searchParams.get('q') ?? '';
  mounted = true;
  // A hash link to a card hidden by the search: clear it so the card can be found.
  const hash = decodeURIComponent(location.hash.slice(1));
  if (hash && data.releases.some(r => r.tag === hash) && !visible.some(r => r.tag === hash)) {
   query = '';
   tick().then(() => document.getElementById(hash)?.scrollIntoView());
  }
 });

 // Keep the search in the URL so a filtered view can be shared.
 $effect(() => {
  const params = new URLSearchParams();
  if (query.trim()) params.set('q', query.trim());
  if (!mounted) return;
  const search = params.size ? '?' + params : '';
  if (search !== location.search) replaceState(location.pathname + search + location.hash, {});
 });

 // Where a #tag jump puts a card: the page's scroll-padding-top, below the sticky header.
 const scrollOffset = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

 // Highlight, in the table of contents, the last card whose top has reached the top of the screen.
 $effect(() => {
  const elements = visible.map(r => document.getElementById(r.tag)).filter((e): e is HTMLElement => !!e);
  const update = () => {
   const threshold = scrollOffset() + 8;
   let active = elements[0];
   for (const element of elements) if (element.getBoundingClientRect().top <= threshold) active = element;
   current = active?.id ?? null;
  };
  update();
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
 });

 // Extra space after the last card so it can scroll up to the top of the screen
 // (and be highlighted in the TOC), but no further.
 let list = $state<HTMLDivElement>();
 let spacer = $state<HTMLDivElement>();
 let hashScrolled = false;
 $effect(() => {
  const last = visible.length ? document.getElementById(visible[visible.length - 1].tag) : null;
  if (!list || !spacer) return;
  const update = () => {
   if (!last) { spacer!.style.height = '0'; return; }
   const below = document.documentElement.scrollHeight - spacer!.offsetHeight - (last.getBoundingClientRect().top + scrollY);
   spacer!.style.height = Math.max(0, innerHeight - scrollOffset() - below) + 'px';
  };
  update();
  // The browser jumps to a #tag before the spacer exists, so it can stop short; jump again once.
  if (!hashScrolled) {
   hashScrolled = true;
   const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
   // Wait for web fonts, which change card heights, then jump without smooth scrolling.
   if (target) document.fonts.ready.then(() => requestAnimationFrame(() => { update(); target.scrollIntoView({ behavior: 'instant' }); }));
  }
  // Opening a card's sections or resizing the window changes how much space is needed.
  const observer = new ResizeObserver(update);
  observer.observe(list);
  addEventListener('resize', update);
  return () => { observer.disconnect(); removeEventListener('resize', update); };
 });

 function formatSize(bytes: number) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes, unit = 0;
  while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit++; }
  return `${value < 10 && unit ? value.toFixed(1) : Math.round(value)} ${units[unit]}`;
 }
 const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
</script>

<svelte:head>
 <title>Releases — Ocean</title>
 <meta name="description" content="Ocean compiler releases: what changed, build artifacts for every platform, and the commits and pull requests in each release."/>
</svelte:head>

<div class="docs-shell releases-shell">
 <aside class="docs-sidebar">
  <button class="docs-mobile-toggle" onclick={() => tocOpen = !tocOpen} aria-expanded={tocOpen}>Jump to a release <span>{tocOpen ? '−' : '+'}</span></button>
  <nav class:expanded={tocOpen} aria-label="Releases">
   <div class="sidebar-group">
    {#each data.releases as release (release.tag)}
     <a href={'#' + release.tag} class:current={current === release.tag} class:unmatched={!visibleTags.has(release.tag)} aria-current={current === release.tag ? 'location' : undefined} onclick={(e) => jumpTo(e, release.tag)}>{release.tag}</a>
    {/each}
   </div>
  </nav>
 </aside>

<main id="main" class="releases-page">
 <header class="releases-intro">
  <h1>Releases</h1>
  <p>
   What changed in each Ocean release, with its build artifacts and the commits since the previous release.
   Nightly builds and older tags are on <a href={`https://github.com/${COMPILER_REPO}/releases`} target="_blank" rel="noopener noreferrer">GitHub ↗</a>.
  </p>
 </header>

 <div class="toolbar">
  <label class="search">
   <span aria-hidden="true">⌕</span>
   <span class="sr-only">Search releases</span>
   <input type="search" placeholder="Search releases, pull requests, commits…" bind:value={query}/>
  </label>
 </div>
 <p class="result-count" aria-live="polite">
  {visible.length === data.releases.length ? `${visible.length} release${visible.length === 1 ? '' : 's'}` : `${visible.length} of ${data.releases.length} releases`}
 </p>

 {#if data.releases.length === 0}
  <p class="empty">No releases yet.</p>
 {:else if visible.length === 0}
  <p class="empty">No releases match{query.trim() ? ` “${query.trim()}”` : ''}. <button type="button" class="reset" onclick={() => query = ''}>Clear search</button></p>
 {/if}

 <div class="release-list" bind:this={list}>
  {#each visible as release (release.tag)}
   <article class="release" id={release.tag} aria-labelledby={`title-${release.tag}`}>
    <div class="release-head">
     <h2 id={`title-${release.tag}`}>
      <a href={release.url} target="_blank" rel="noopener noreferrer">{release.tag} <span aria-hidden="true">↗</span></a>
     </h2>
     <div class="release-meta">
      {#if release.channel === 'nightly'}<span class="channel">Nightly</span>{/if}
      {#if latest[release.channel] === release.tag}<span class="latest">Latest{release.channel === 'nightly' ? ' nightly' : ''}</span>{/if}
      {#if release.publishedAt}<time datetime={release.publishedAt}>{formatDate(release.publishedAt)}</time>{/if}
     </div>
    </div>

    <div class="release-body">{@html release.html}</div>

    {#if !release.found}
     <p class="notice">GitHub release details for this tag weren't available when the site was built.</p>
    {:else}
     <div class="release-sections">
      <details>
       <summary>Build artifacts <span class="count">{release.assets.length}</span></summary>
       {#if release.assets.length}
        <ul class="asset-list">
         {#each release.assets as asset (asset.name)}
          <li><a href={asset.url}><span class="name">{asset.name}</span><span class="size">{formatSize(asset.size)}</span></a></li>
         {/each}
        </ul>
       {:else}
        <p class="notice">No artifacts attached to this release.</p>
       {/if}
      </details>

      {#if release.changesLoaded}
       <details>
        <summary>Pull requests <span class="count">{release.pulls.length}</span></summary>
        {#if release.pulls.length}
         <ul class="change-list">
          {#each release.pulls as pull (pull.number)}
           <li><a class="ref" href={pull.url} target="_blank" rel="noopener noreferrer">#{pull.number}</a><span class="message">{pull.title}</span></li>
          {/each}
         </ul>
        {:else}
         <p class="notice">No pull requests in this release.</p>
        {/if}
       </details>
       <details>
        <summary>Commits <span class="count">{release.commits.length}</span></summary>
        <ul class="change-list">
         {#each release.commits as commit (commit.sha)}
          <li><a class="ref" href={commit.url} target="_blank" rel="noopener noreferrer">{commit.sha.slice(0, 7)}</a><span class="message">{commit.message}</span><span class="author">{commit.author}</span></li>
         {/each}
        </ul>
        {#if release.compareUrl}
         <a class="compare" href={release.compareUrl} target="_blank" rel="noopener noreferrer">Compare {release.previousTag}…{release.tag} on GitHub ↗</a>
        {/if}
       </details>
      {:else}
       <p class="notice">Commits for this release couldn't be loaded when the site was built.</p>
      {/if}
     </div>
    {/if}
   </article>
  {/each}
 </div>
 <div class="scroll-spacer" bind:this={spacer} aria-hidden="true"></div>
</main>
</div>

<style>
 @media (max-width: 1100px) { .releases-page { padding-inline: 32px; } }
 .releases-page { flex: 1; min-width: 0; max-width: 940px; padding: 48px 48px 84px; }
 .sidebar-group a.unmatched { opacity: 0.45; }
 .sidebar-group:first-child { margin-top: 0; }
 .sidebar-group a { font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; }

 .toolbar { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; margin-bottom: 10px; }
 .search { flex: 1 1 280px; display: flex; align-items: center; gap: 10px; border: 1px solid var(--line); border-radius: 6px; background: var(--surface); padding: 0 12px; color: var(--muted); }
 .search:focus-within { border-color: var(--accent); }
 .search input { flex: 1; min-width: 0; border: 0; background: none; color: var(--text); padding: 10px 0; font-size: 14px; outline: none; }
 .search input:focus-visible { outline: none; }
 .result-count { font: 12px 'IBM Plex Mono', monospace; color: var(--muted); margin-bottom: 20px; }
 .reset { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; font-size: inherit; padding: 0; }
 .channel { color: var(--muted); border: 1px solid var(--line); border-radius: 4px; padding: 2px 8px; font-size: 11px; }
 .releases-intro { padding-bottom: 36px; margin-bottom: 36px; border-bottom: 1px solid var(--line); }
 .releases-intro h1 { font-size: clamp(36px, 4.2vw, 48px); line-height: 1.12; letter-spacing: -0.025em; font-weight: 600; margin-bottom: 16px; }
 .releases-intro p { font-size: 16px; color: var(--muted); max-width: 620px; }
 .releases-intro a, .compare { color: var(--accent); }
 .empty { color: var(--muted); }

 .release-list { display: flex; flex-direction: column; gap: 24px; }
 .release { border: 1px solid var(--line); border-radius: 6px; background: var(--surface); padding: 26px 28px; }
 .release-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }
 .release-head h2 { font-size: 24px; font-weight: 600; letter-spacing: -0.5px; }
 .release-head h2 a:hover { color: var(--accent); }
 .release-head h2 span { color: var(--accent); font-size: 0.75em; }
 .release-meta { display: flex; align-items: center; gap: 12px; font: 12px 'IBM Plex Mono', monospace; color: var(--muted); }
 .latest { color: var(--accent); border: 1px solid var(--accent); border-radius: 4px; padding: 2px 8px; font-size: 11px; }

 .release-body :global(p), .release-body :global(li) { font-size: 15px; line-height: 1.8; }
 .release-body :global(p) { margin-bottom: 12px; }
 .release-body :global(ul), .release-body :global(ol) { margin: 0 0 14px 22px; padding: 0; }
 .release-body :global(li) { margin-bottom: 4px; }
 .release-body :global(:is(h1, h2, h3, h4)) { font-size: 17px; font-weight: 600; margin: 22px 0 10px; }
 .release-body :global(a) { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
 .release-body :global(strong) { font-weight: 600; }
 .release-body :global(code) { font-family: 'IBM Plex Mono', monospace; font-size: .86em; background: var(--raised); border: 1px solid var(--line); border-radius: 4px; padding: 1px 4px; overflow-wrap: anywhere; }
 .release-body :global(pre) { background: var(--code); border: 1px solid var(--line); border-radius: 6px; padding: 14px 16px; overflow-x: auto; margin: 0 0 14px; }
 .release-body :global(pre code) { border: 0; background: none; padding: 0; font-size: 13px; }
 .release-body :global(blockquote) { border-left: 2px solid var(--accent); background: var(--raised); padding: 10px 16px; margin: 0 0 14px; border-radius: 0 5px 5px 0; }
 .release-body :global(> :last-child) { margin-bottom: 0; }

 .release-sections { margin-top: 20px; border-top: 1px solid var(--line); }
 details { border-bottom: 1px solid var(--line); }
 details:last-child { border-bottom: 0; }
 summary { cursor: pointer; list-style: none; display: flex; align-items: center; gap: 10px; padding: 14px 0; font-size: 14px; font-weight: 500; }
 summary::-webkit-details-marker { display: none; }
 summary::before { content: '▸'; color: var(--muted); transition: transform 0.15s; display: inline-block; width: 10px; }
 details[open] > summary::before { transform: rotate(90deg); }
 summary:hover { color: var(--accent); }
 summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 2px; }
 .count { font: 11px 'IBM Plex Mono', monospace; color: var(--muted); background: var(--raised); border: 1px solid var(--line); border-radius: 4px; padding: 1px 6px; }

 ul.asset-list, ul.change-list { list-style: none; margin: 0 0 16px; padding: 0; display: flex; flex-direction: column; gap: 2px; }
 .asset-list a { display: flex; justify-content: space-between; gap: 16px; padding: 7px 10px; border-radius: 4px; font: 12px 'IBM Plex Mono', monospace; }
 .asset-list a:hover { background: var(--raised); color: var(--accent); }
 .asset-list .name { overflow-wrap: anywhere; }
 .asset-list .size { color: var(--muted); white-space: nowrap; }

 .change-list li { display: flex; align-items: baseline; gap: 12px; padding: 6px 10px; font-size: 13px; }
 .change-list .ref { font: 12px 'IBM Plex Mono', monospace; color: var(--accent); flex-shrink: 0; min-width: 56px; }
 .change-list .ref:hover { text-decoration: underline; }
 .change-list .message { flex: 1; overflow-wrap: anywhere; }
 .change-list .author { font: 11px 'IBM Plex Mono', monospace; color: var(--muted); flex-shrink: 0; }
 .compare { display: inline-block; font-size: 13px; margin: 0 0 16px 10px; }
 .notice { font-size: 13px; color: var(--muted); padding: 14px 0 0; }
 details .notice { padding: 0 0 16px 10px; }

 @media (max-width: 760px) {
  .releases-page { padding: 28px 5% 70px; }
  .release { padding: 20px; }
  .change-list li { flex-wrap: wrap; gap: 4px 10px; }
  .change-list .message { flex-basis: 100%; order: 2; }
  .change-list .author { order: 1; }
 }
</style>
