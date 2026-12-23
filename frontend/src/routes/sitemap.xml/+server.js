import { error } from '@sveltejs/kit';

import { cdnCache } from '#lib/server/cache.js';
import { getPosts } from '#lib/server/sanity.ts';
import { absoluteUrl } from '#lib/site.js';

export async function GET() {
	const posts = await getPosts();
	if (!posts) error(503, 'The sitemap is temporarily unavailable.');

	const pages = ['/', '/about', '/resume', '/work'].map(
		(path) => `\t<url><loc>${absoluteUrl(path)}</loc></url>`
	);
	const projects = posts.flatMap(({ slug, _updatedAt }) =>
		slug?.current
			? [
					`\t<url><loc>${absoluteUrl(`/work/${encodeURIComponent(slug.current)}`)}</loc><lastmod>${_updatedAt}</lastmod></url>`
				]
			: []
	);

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...pages,
		...projects,
		'</urlset>',
		''
	].join('\n');

	return new Response(xml, { headers: { ...cdnCache, 'content-type': 'application/xml' } });
}
