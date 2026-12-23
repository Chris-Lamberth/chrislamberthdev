import { cdnCache } from '#lib/server/cache.js';
import { getPosts, getInstaPosts } from '#lib/server/sanity.ts';

/** @type {import('./$types').PageServerLoad} */
export async function load({ setHeaders }) {
	const [posts, instaPosts] = await Promise.all([getPosts(true), getInstaPosts()]);
	if (posts && instaPosts) setHeaders(cdnCache);
	return { posts, instaPosts };
}
