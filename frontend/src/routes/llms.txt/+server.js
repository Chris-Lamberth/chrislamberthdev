import { error } from '@sveltejs/kit';

import { cdnCache } from '#lib/server/cache.js';
import { getPosts } from '#lib/server/sanity.ts';
import { absoluteUrl, categoryTitles, profiles } from '#lib/site.js';

export async function GET() {
	const posts = await getPosts();
	if (!posts) error(503, 'llms.txt is temporarily unavailable.');

	const projects = posts.flatMap(({ title, slug, categories }) => {
		if (!title || !slug?.current) return [];
		const services = categoryTitles(categories).join(', ');
		const link = `- [${title}](${absoluteUrl(`/work/${encodeURIComponent(slug.current)}`)})`;
		return [services ? `${link}: ${services}` : link];
	});

	const text = [
		'# Chris Lamberth',
		'',
		'> Web developer and graphic designer based in Jacksonville, Florida. Senior Web Developer at Dalton Agency.',
		'',
		'## Pages',
		'',
		`- [About](${absoluteUrl('/about')}): background, career path and interests`,
		`- [Resume](${absoluteUrl('/resume')}): experience, skills and education`,
		`- [Work](${absoluteUrl('/work')}): all portfolio projects`,
		`- [Contact](${absoluteUrl('/')}): contact form on the homepage`,
		'',
		'## Projects',
		'',
		...projects,
		'',
		'## Profiles',
		'',
		...profiles.map(({ name, url }) => `- [${name}](${url})`),
		''
	].join('\n');

	return new Response(text, {
		headers: { ...cdnCache, 'content-type': 'text/plain; charset=utf-8' }
	});
}
