<script>
	import { page } from '$app/state';
	import SanityImage from '#lib/components/SanityImage.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import PortableTextImage from '#lib/components/PortableTextImage.svelte';
	import PortableTextLink from '#lib/components/PortableTextLink.svelte';
	import { safeExternalUrl } from '#lib/links.js';
	import { imgUrl } from '#lib/sanity.js';
	import {
		absoluteUrl,
		categoryTitles,
		personReference,
		projectDescription,
		projectTitle
	} from '#lib/site.js';
	import { PortableText, toPlainText } from '@portabletext/svelte';
	import { fade } from 'svelte/transition';
	/** @type {import('./$types').PageProps} */
	let { data } = $props();

	const contentSizes = '(max-width: 910px) calc(100vw - 60px), 850px';
	const bannerSizes = /** @type {const} */ (['728x90', '300x600', '160x600', '300x250', '300x50']);
	/** @param {number} ratio */
	const heroSizes = (ratio) => `max(min(100vw - 60px, 850px), calc(30rem * ${ratio}))`;
	let headerImage = $derived(data.altHeaderImage?.asset ? data.altHeaderImage : data.mainImage);
	let title = $derived(data.title ?? 'Project');
	let categories = $derived(categoryTitles(data.categories));
	let bannerSets = $derived(
		(data.adSets ?? []).filter((set) => /^[a-zA-Z0-9_-]+$/.test(set?.name ?? ''))
	);
	let websiteUrl = $derived(
		safeExternalUrl(data.websiteLink, ['https:', 'http:', 'mailto:', 'tel:'])
	);

	/** Uses the project write-up when there is one, cut at a word boundary. */
	let description = $derived.by(() => {
		const text = data.body ? toPlainText(data.body).replace(/\s+/g, ' ').trim() : '';
		if (!text) return projectDescription(title, categories);
		return text.length <= 155 ? text : `${text.slice(0, 154).replace(/\s+\S*$/, '')}…`;
	});
	let shareImage = $derived(
		data.mainImage?.asset
			? {
					url: imgUrl(data.mainImage).width(1200).height(630).fit('crop').format('jpg').url(),
					alt: `${title} project by Chris Lamberth`
				}
			: undefined
	);
	let schema = $derived.by(() => {
		const url = absoluteUrl(page.url.pathname);
		return [
			{
				'@type': 'CreativeWork',
				'@id': `${url}#project`,
				name: title,
				description,
				url,
				image: shareImage?.url,
				keywords: categories.join(', ') || undefined,
				dateModified: data._updatedAt,
				creator: personReference
			},
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Work', item: absoluteUrl('/work') },
					{ '@type': 'ListItem', position: 2, name: title, item: url }
				]
			}
		];
	});
</script>

<Seo
	title={projectTitle(title, categories)}
	{description}
	image={shareImage}
	type="article"
	{schema}
/>

<div class="post" in:fade={{ duration: 100, delay: 50 }} out:fade={{ duration: 50 }}>
	<div class="container">
		<section class="info">
			<p class="hl_sm">client</p>
			<h1>{title}</h1>
			{#if categories.length}
				<h2 class="hl_sm">services</h2>
				<p>{categories.join(', ')}</p>
			{/if}
		</section>

		<!-- Main Image -->
		{#if headerImage?.asset}
			<div class="main-image border-1">
				<SanityImage
					image={headerImage}
					alt={`${title} project`}
					sizes={heroSizes}
					cover
					priority
				/>
			</div>
		{/if}

		<!-- Rich Text -->
		{#if data.body}
			<section class="rich_text">
				<PortableText
					value={data.body}
					components={{ types: { image: PortableTextImage }, marks: { link: PortableTextLink } }}
				/>
			</section>
		{/if}

		<!-- Additional Images -->
		{#if data.additionalImages && data.additionalImages.length > 0}
			<section class="content_grid">
				{#each data.additionalImages as { image, alt, columns }, i (i)}
					{#if image?.asset}
						<div class="img border-1" style="grid-column: span {columns}">
							<SanityImage
								{image}
								alt={alt || `${title} project, image ${i + 1}`}
								sizes={`auto, ${contentSizes}`}
								cover
								respectCrop
							/>
						</div>
					{/if}
				{/each}
			</section>
		{/if}

		<!-- Banner Ads Section -->
		{#if bannerSets.length}
			<section class="banners">
				{#each bannerSets as adSet (adSet._key)}
					<div class="set">
						{#each bannerSizes as size (size)}
							{#if adSet[`size${size}`]}
								<div>
									<div class="restart" data-size={size}>
										<iframe
											loading="lazy"
											sandbox=""
											src={`/banner-ads/${adSet.name}/${size}/index.html`}
											title={`${title} ${size} banner ad`}
										></iframe>
									</div>
								</div>
							{/if}
						{/each}
					</div>
				{/each}
			</section>
		{/if}

		<!-- Link for client website -->
		{#if websiteUrl}
			<section class="cta">
				<a href={websiteUrl} rel="noopener noreferrer" target="_blank" class="btn">view website</a>
			</section>
		{/if}
	</div>
</div>

<!-- Post Navigation -->
<section class="post_nav" in:fade={{ duration: 100, delay: 50 }} out:fade={{ duration: 50 }}>
	<div class="container">
		<hr />
		<nav aria-label="Projects">
			{#if data.previousSlug}
				<div>
					<a class="previous line" href={`/work/${encodeURIComponent(data.previousSlug)}`}>
						<span class="arrow"></span>
						previous
					</a>
				</div>
			{:else}
				<div>
					<a class="previous line disabled" role="link" aria-disabled="true">
						<span class="arrow"></span>
						previous
					</a>
				</div>
			{/if}
			<div>
				<a class="viewall line" href="/work">view all</a>
			</div>
			{#if data.nextSlug}
				<div>
					<a class="next line" href={`/work/${encodeURIComponent(data.nextSlug)}`}>
						next
						<span class="arrow"></span>
					</a>
				</div>
			{:else}
				<div>
					<a class="next line disabled" role="link" aria-disabled="true">
						next
						<span class="arrow"></span>
					</a>
				</div>
			{/if}
		</nav>
	</div>
</section>

<style>
	:root {
		--gutter: 1.2rem;
	}
	.info {
		text-align: center;
		margin: 0 0 3rem 0;
	}
	.main-image {
		overflow: hidden;
		border-radius: var(--radius);
		height: 30rem;
		margin: 0 0 var(--gutter) 0;
	}
	.rich_text {
		/* Sets the font here so 1ch is measured in the text's own font */
		font-family: var(--body);
		/* About 66 characters per line */
		max-width: 55ch;
		margin: clamp(2.5rem, 7vw, 4rem) auto;
		text-wrap: pretty;
	}
	.info .hl_sm {
		margin: 0 0 0.5em 0;
		color: var(--txt-color);
	}
	h1 {
		font-family: var(--display);
		font-size: 1.8rem;
		line-height: normal;
		margin: 0 0 1em 0;
		color: var(--txt-color);
	}
	.info p {
		color: var(--txt-color);
	}
	.content_grid {
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		gap: var(--gutter);
		margin: 0 0 3rem 0;
	}
	.content_grid .img {
		border-radius: var(--radius);
		overflow: hidden;
	}
	.cta {
		text-align: center;
	}

	.cta .btn {
		margin: 0 0 3em 0;
	}
	.post_nav {
		margin: 2rem 0;
	}
	.post_nav nav {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		width: 100%;
	}
	.post_nav nav > div:nth-child(1) {
		text-align: left;
	}
	.post_nav nav > div:nth-child(2) {
		text-align: center;
	}
	.post_nav nav > div:nth-child(3) {
		text-align: right;
	}
	.post_nav a,
	.post_nav span {
		font-family: var(--display);
		color: var(--txt-color);
		text-decoration: none;
		font-size: 1.4rem;
		line-height: 2em;
	}
	.post_nav .disabled {
		opacity: 0.2;
		pointer-events: none;
	}
	hr {
		border: none;
		height: 0.5px;
		background: var(--txt-color);
		border-radius: 4px;
		margin: 0 0 1rem 0;
		opacity: 0.2;
	}
	.post_nav .previous::after {
		translate: 0.8rem 0;
		scale: 0.8 1;
	}
	.post_nav .next::after {
		translate: -0.8rem 0;
		scale: 0.7 1;
	}

	.post_nav .arrow {
		translate: 0 0.2rem;
	}
	.post_nav .previous .arrow {
		rotate: 180deg;
	}

	.banners .set {
		background: #ececec;
		border-radius: var(--radius);
		padding: 4rem 1rem;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 1rem;
		margin: 0 0 var(--gutter) 0;
	}
	:global([data-theme='dark']) .banners .set {
		background: #151515;
	}
	.banners .set > div {
		display: flex;
		gap: 1rem;
		flex-direction: column;
	}
	iframe {
		width: 100%;
		height: 100%;
		border: 0;
		/* Matches the ads, so dark mode doesn't paint an opaque canvas behind them */
		color-scheme: light;
		pointer-events: none;
	}
	[data-size='728x90'] {
		width: 728px;
		height: 90px;
		aspect-ratio: 728 / 90;
	}
	[data-size='300x600'] {
		width: 300px;
		height: 600px;
		aspect-ratio: 300 / 600;
	}
	[data-size='160x600'] {
		width: 160px;
		height: 600px;
		aspect-ratio: 160 / 600;
	}
	[data-size='300x250'] {
		width: 300px;
		height: 250px;
		aspect-ratio: 300 / 250;
	}
	[data-size='300x50'] {
		width: 300px;
		height: 50px;
		aspect-ratio: 300 / 50;
	}
	@media (width <= 840px) {
		[data-size='728x90'] {
			display: none;
		}
		.banners .set div:has(:global([data-size='728x90'])) {
			display: none;
		}
	}
	.restart {
		cursor: url('/images/refresh.png'), auto;
	}
	.restart:active iframe {
		display: none;
	}
	@media (width <= 600px) {
		.btn {
			width: 100%;
			padding: 1.4rem;
		}
	}
</style>
