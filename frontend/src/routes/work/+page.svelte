<script>
	import Feed from '#lib/components/Feed.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { absoluteUrl } from '#lib/site.js';
	import { fade } from 'svelte/transition';
	/** @type {import('./$types').PageProps} */
	let { data } = $props();

	let schema = $derived([
		{
			'@type': 'CollectionPage',
			name: 'Work by Chris Lamberth',
			url: absoluteUrl('/work'),
			mainEntity: {
				'@type': 'ItemList',
				itemListElement: (data.posts ?? []).map((post, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					name: post.title,
					url: absoluteUrl(`/work/${encodeURIComponent(post.slug.current)}`)
				}))
			}
		}
	]);
</script>

<Seo
	title="Web Design, Development & Branding Work"
	description="Web development, web design, branding, logo, illustration and banner ad projects by Chris Lamberth, a web developer and graphic designer in Jacksonville, Florida."
	{schema}
/>

<h1 class="hidden">Work by Chris Lamberth</h1>
<section class="container" in:fade={{ duration: 200 }} out:fade={{ duration: 50 }}>
	<div class="wrapper">
		{#if data.posts?.length}
			<Feed posts={data.posts} heading="h2" showFilter />
		{:else if data.posts}
			<p>No work to show yet.</p>
		{:else}
			<p>Work is temporarily unavailable.</p>
		{/if}
	</div>
</section>

<style>
	.wrapper {
		padding: 0 0 3rem 0;
	}
</style>
