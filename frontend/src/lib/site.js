export const siteUrl = 'https://chrislamberth.dev';
export const siteName = 'Chris Lamberth';

const list = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
const personId = `${siteUrl}/#person`;

/** @param {string} path */
export const absoluteUrl = (path) => new URL(path, siteUrl).href;

export const profiles = [
	{ name: 'Instagram', url: 'https://www.instagram.com/chrislamberth85/' },
	{ name: 'Bluesky', url: 'https://bsky.app/profile/chrislamberth.dev' },
	{ name: 'Threads', url: 'https://www.threads.com/@chrislamberth85' },
	{ name: 'X', url: 'https://x.com/ChrisLamberth85' },
	{ name: 'GitHub', url: 'https://github.com/Chris-Lamberth' },
	{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/chris-lamberth' }
];

/** Short reference for pages where Chris is the creator rather than the subject. */
export const personReference = {
	'@type': 'Person',
	'@id': personId,
	name: siteName,
	url: `${siteUrl}/`
};

export const person = {
	...personReference,
	image: absoluteUrl('/images/chris-lamberth.jpg'),
	jobTitle: 'Senior Web Developer',
	description: 'Web developer and graphic designer based in Jacksonville, Florida.',
	worksFor: { '@type': 'Organization', name: 'Dalton Agency', url: 'https://daltonagency.com/' },
	alumniOf: { '@type': 'CollegeOrUniversity', name: 'The Art Institute of Jacksonville' },
	homeLocation: { '@type': 'Place', name: 'Jacksonville, Florida' },
	knowsAbout: [
		'Web development',
		'Web design',
		'Graphic design',
		'Logo design',
		'Branding',
		'Animation',
		'HTML',
		'CSS',
		'JavaScript',
		'PHP',
		'WordPress',
		'Node.js',
		'SvelteKit'
	],
	sameAs: profiles.map((profile) => profile.url)
};

export const website = {
	'@type': 'WebSite',
	'@id': `${siteUrl}/#website`,
	name: siteName,
	alternateName: 'chrislamberth.dev',
	url: `${siteUrl}/`,
	inLanguage: 'en',
	publisher: { '@id': personId }
};

/** @param {({ title?: string | null } | null)[] | null | undefined} categories */
export function categoryTitles(categories) {
	return (categories ?? []).flatMap((category) => (category?.title ? [category.title] : []));
}

/** @param {string} title @param {string[]} services */
export function projectTitle(title, services) {
	const full = `${title}: ${services.slice(0, 2).join(', ')}`;
	if (!services.length) return title;
	return full.length <= 45 ? full : `${title}: ${services[0]}`;
}

/** @param {string} title @param {string[]} services */
export function projectDescription(title, services) {
	const work = services.length ? `${title} project: ${list.format(services)}` : `${title} project`;
	return `${work} by Chris Lamberth, a web developer and graphic designer in Jacksonville, Florida.`;
}
