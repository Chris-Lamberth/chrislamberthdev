import { error } from '@sveltejs/kit';

import { cdnCache } from '#lib/server/cache.js';
import { getPost } from '#lib/server/sanity.ts';

/** @type {import('./$types').PageServerLoad} */
export const load = async ({ params, setHeaders }) => {
	const post = await getPost(params.slug);
	if (!post) error(404, 'work not found');

	setHeaders(cdnCache);
	return post;
};
