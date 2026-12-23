<script>
	import Feed from '#lib/components/Feed.svelte';
	import InstaFeed from '#lib/components/InstaFeed.svelte';
	import Contact from '#lib/components/Contact.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { person, website } from '#lib/site.js';
	import { fade } from 'svelte/transition';
	/** @type {import('./$types').PageProps} */
	let { data } = $props();

	let { posts, instaPosts } = $derived(data);
</script>

<Seo
	title="Web Developer & Graphic Designer"
	description="Chris Lamberth is a web developer and graphic designer in Jacksonville, Florida. See web development, branding, logo design and animation projects."
	schema={[website, person]}
/>

<svelte:head>
	<link
		rel="preload"
		as="image"
		type="image/webp"
		href="/images/headshot/bg-800.webp"
		fetchpriority="high"
	/>
</svelte:head>

<h1 class="hidden">Chris Lamberth, Web Developer and Graphic Designer</h1>

<section class="feed" in:fade={{ duration: 200 }} out:fade={{ duration: 50 }}>
	<div class="container">
		<div class="txt">
			<h2 class="section-headline">some work</h2>
			<a class="line" href="/work">more of it <span class="arrow"></span></a>
		</div>
		{#if posts?.length}
			<Feed {posts} limit={6} />
		{:else if posts}
			<p>No work to show yet.</p>
		{:else}
			<p>Work is temporarily unavailable.</p>
		{/if}
	</div>
</section>

<section class="contact">
	<div class="container">
		<div class="group">
			<div class="insta">
				<h2 class="section-headline">insta feed</h2>
				{#if instaPosts?.length}
					<InstaFeed {instaPosts} limit={4} />
				{:else if !instaPosts}
					<p>Instagram feed is temporarily unavailable.</p>
				{/if}
			</div>
			<div class="form">
				<Contact />
			</div>
		</div>
	</div>
</section>

<style>
	.section-headline {
		padding-left: var(--inset-pad);
		line-height: 1.1em;
	}
	.arrow {
		margin-right: var(--inset-pad);
	}

	.feed {
		margin: 2.5em 0 4em 0;
	}
	.feed .txt {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		margin: 0 0 var(--headline-pad) 0;
	}
	.feed .txt a {
		display: inline-block;
		min-height: 24px;
		font-family: var(--display);
		color: var(--txt-color);
		text-decoration: none;
		font-size: 1.2rem;
		transition: scale 0.26s var(--easing-1);
	}
	.feed .txt a:active {
		scale: 0.9;
	}
	.feed .line::after {
		translate: -1.3rem 0;
		scale: 0.7 1;
	}
	.contact {
		margin: 0 0 3rem 0;
	}
	.contact .group {
		display: flex;
		align-items: flex-end;
		gap: 3rem;
	}

	.insta h2 {
		margin: 0 0 var(--headline-pad) 0;
	}
	.insta {
		flex: 5;
	}

	.form {
		flex: 7;
	}
	@media (width <= 800px) {
		.contact .group {
			gap: 2rem;
		}
	}
	@media (width <= 750px) {
		.contact .group {
			align-items: flex-start;
		}
	}
	@media (width <= 600px) {
		.contact .group {
			flex-direction: column-reverse;
			gap: 1rem;
		}
		.insta {
			flex: none;
			width: 100%;
		}
		.form {
			margin: 0 0 2rem 0;
		}
	}
</style>
