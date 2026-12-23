<script>
	import { page } from '$app/state';
	import { absoluteUrl, siteName } from '#lib/site.js';

	/**
	 * @typedef {object} Props
	 * @property {string} title
	 * @property {string} description
	 * @property {{ url: string, alt: string }} [image] 1200 x 630 sharing image
	 * @property {'website' | 'article' | 'profile'} [type]
	 * @property {object[]} [schema] schema.org nodes for this page
	 */

	/** @type {Props} */
	let {
		title,
		description,
		image = {
			url: '/images/og-chris-lamberth.jpg',
			alt: 'Chris Lamberth, web developer and graphic designer'
		},
		type = 'website',
		schema = []
	} = $props();

	let fullTitle = $derived(`${title} ⚡ ${siteName}`);
	let canonical = $derived(absoluteUrl(page.url.pathname));
	let imageUrl = $derived(absoluteUrl(image.url));

	// Escaping "<" keeps CMS text from closing the script element.
	let jsonLd = $derived.by(() => {
		const graph = { '@context': 'https://schema.org', '@graph': schema };
		const json = JSON.stringify(graph).replaceAll('<', '\\u003c');
		return `<script type="application/ld+json">${json}</` + 'script>';
	});
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta name="robots" content="max-image-preview:large" />

	<meta property="og:site_name" content={siteName} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={image.alt} />
	<meta name="twitter:card" content="summary_large_image" />

	{#if schema.length}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- serialized and escaped above -->
		{@html jsonLd}
	{/if}
</svelte:head>
