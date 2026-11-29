// Release cards come from content/releases/*.txt; GitHub assets and commits are
// fetched once at build time, so publishing a new card requires a rebuild.
import { loadReleases } from '#lib/releases.ts';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async ({ fetch }) => ({ releases: await loadReleases(fetch) });
