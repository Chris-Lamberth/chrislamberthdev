import { cdnCache } from '#lib/server/cache.js';
import { getPosts } from '#lib/server/sanity.ts';

/** @type {import('./$types').PageServerLoad} */
export async function load({ setHeaders }) {
	const posts = await getPosts();
	if (posts) setHeaders(cdnCache);
	return { posts };
}
