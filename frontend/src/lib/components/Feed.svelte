<script>
	import SanityImage from './SanityImage.svelte';
	import { categoryTitles } from '#lib/site.js';
	import { prefersReducedMotion } from 'svelte/motion';
	import { fly, fade } from 'svelte/transition';
	/** @typedef {import('#lib/sanity.types.ts').PostsQueryResult[number]} Post */
	/**
	 * @typedef {Object} Props
	 * @property {Post[]} [posts]
	 * @property {number} [limit]
	 * @property {boolean} [showFilter]
	 * @property {'h2' | 'h3'} [heading]
	 */

	/** @type {Props} */
	let { posts = [], limit = posts.length, showFilter = false, heading = 'h3' } = $props();

	/** @param {number} ratio */
	function cardSizes(ratio) {
		return `(max-width: 600px) max(calc(100vw - 60px), calc(min(15rem, 200px) * ${ratio})), max(calc((min(100vw - 60px, 850px) - 4rem) / 3), calc(min(15vw, 200px) * ${ratio}))`;
	}

	let categories = $derived([...new Set(posts.flatMap((post) => categoryTitles(post.categories)))]);

	let selectedCategory = $state('all');
	let dropdownOpen = $state(false);
	/** @type {HTMLDivElement | undefined} */
	let filter = $state();
	/** @type {HTMLButtonElement | undefined} */
	let filterButton = $state();

	/** @param {string} category */
	function selectCategory(category) {
		selectedCategory = category;
		dropdownOpen = false;
		filterButton?.focus();
	}

	/** @param {KeyboardEvent} event */
	function closeOnEscape(event) {
		if (event.key !== 'Escape' || !dropdownOpen) return;
		dropdownOpen = false;
		filterButton?.focus();
	}

	/** @param {EventTarget | null} target */
	function closeFromOutside(target) {
		if (dropdownOpen && target instanceof Node && !filter?.contains(target)) dropdownOpen = false;
	}

	let filteredPosts = $derived(
		selectedCategory === 'all'
			? posts
			: posts.filter((post) => categoryTitles(post.categories).includes(selectedCategory))
	);
</script>

<svelte:window
	onpointerdown={(event) => closeFromOutside(event.target)}
	onfocusin={(event) => closeFromOutside(event.target)}
/>

{#if showFilter}
	<search class="filter-wrapper">
		<div class="filter" bind:this={filter}>
			<button
				type="button"
				class="filter-btn"
				class:active={dropdownOpen}
				aria-expanded={dropdownOpen}
				aria-controls="category-filter"
				bind:this={filterButton}
				onclick={() => (dropdownOpen = !dropdownOpen)}
				onkeydown={closeOnEscape}
			>
				<span class="hidden">Filter by category:</span>
				{selectedCategory}
			</button>
			<div id="category-filter">
				{#if dropdownOpen}
					<div class="dropdown-menu" out:fade={{ duration: 100 }}>
						{#each ['all', ...categories] as category (category)}
							<button
								type="button"
								class="item"
								aria-pressed={category === selectedCategory}
								onclick={() => selectCategory(category)}
								onkeydown={closeOnEscape}
							>
								{category}
							</button>
						{/each}
					</div>
				{/if}
			</div>
		</div>
		<p class="hidden" role="status">
			{selectedCategory === 'all' ? '' : `${filteredPosts.length} projects in ${selectedCategory}`}
		</p>
	</search>
{/if}

<ul class="group" role="list">
	{#each filteredPosts.slice(0, limit) as post, index (post._id)}
		{@const slug = post.slug?.current}
		{#if slug}
			<li>
				<a
					href={`/work/${encodeURIComponent(slug)}`}
					in:fly={{
						duration: 100,
						y: prefersReducedMotion.current ? 0 : 50,
						delay: (index + 1) * 30
					}}
				>
					<div class="img border-1">
						{#if post.mainImage?.asset}
							<SanityImage
								image={post.mainImage}
								alt=""
								cover
								poster
								priority={index === 0}
								sizes={cardSizes}
							/>
						{/if}
					</div>
					<div class="txt">
						<svelte:element this={heading} class="title">{post.title}</svelte:element>
						{#if categoryTitles(post.categories).length}
							<p class="categories">
								{categoryTitles(post.categories).join(', ')}
							</p>
						{/if}
					</div>
				</a>
			</li>
		{/if}
	{/each}
</ul>

<style>
	.group {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		grid-gap: 2rem;
		list-style: none;
	}
	li {
		display: contents;
	}
	.img {
		height: 15vw;
		max-height: 200px;
		overflow: hidden;
		border-radius: var(--radius);
		box-shadow:
			0 0 0 0 var(--bg-color),
			0 0 0 0px var(--txt-color);
		transition: box-shadow 0.1s ease-in-out;
	}
	.txt {
		padding: 0.5rem 0 0 1rem;
	}
	a {
		text-decoration: none;
		color: var(--txt-color);
		outline-color: transparent;
	}
	a:hover .img {
		box-shadow:
			0 0 0 2px var(--bg-color),
			0 0 0 4px var(--txt-color);
	}
	a:focus-visible .img {
		box-shadow:
			0 0 0 2px var(--bg-color),
			0 0 0 4px var(--txt-color);
	}
	.title {
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: 0.02em;
		margin: 0.5em 0 0.3em 0;
	}
	.categories {
		font-size: 0.7rem;
		line-height: 1.2;
		color: var(--txt-color);
		opacity: 0.6;
	}
	@media (width <= 600px) {
		.group {
			grid-gap: 2rem;
			grid-template-columns: 1fr;
		}
		.img {
			height: 15rem;
		}
		.txt {
			padding: 0.5rem 0 0 0.5rem;
		}
	}
	.filter-wrapper {
		text-align: right;
	}
	.filter {
		text-align: right;
		margin: 0 0 1rem auto;
		display: inline-block;
		position: relative;
	}
	.filter::after {
		content: '';
		position: absolute;
		inset: 50% 0 auto auto;
		width: 1.6rem;
		height: 1.6rem;
		background: var(--color-accent);
		border-radius: 30rem;
		z-index: 11;
		translate: 0 -50%;
		scale: 0;
		transition: scale 0.2s ease;
	}

	.filter:has(.active)::after {
		scale: 1;
	}

	.filter:hover::after,
	.filter:focus-within::after {
		scale: 1;
	}

	.filter-btn {
		background: transparent;
		border: none;
		color: #000;
		font-family: var(--body);
		font-size: 1rem;
		-webkit-appearance: none;
		-moz-appearance: none;
		appearance: none;
		background-image: url('/images/icon_filter.svg');
		background-repeat: no-repeat;
		background-position: right 5px center;
		background-size: 1rem;
		text-align: right;
		padding: 0 2rem 0 0;
		cursor: pointer;
		z-index: 12;
		position: relative;
		transition: background 0.1s ease;
	}
	.filter-btn:active {
		background-size: 0.9rem;
		background-position: right 6px center;
	}

	.dropdown-menu {
		position: absolute;
		background: #000;
		inset: -0.7rem -0.5rem auto auto;
		z-index: 10;
		padding: 3rem 2rem 2rem 2rem;
		border-radius: var(--radius) 1.2rem var(--radius) var(--radius);
		animation: circle 0.4s ease;
	}
	/* animation */
	@keyframes circle {
		0% {
			-webkit-clip-path: circle(0.5% at 92% 1.3rem);
			clip-path: circle(0.5% at 92% 1.3rem);
		}
		100% {
			-webkit-clip-path: circle(200% at 92% 1.3rem);
			clip-path: circle(200% at 92% 1.3rem);
		}
	}

	.dropdown-menu .item {
		font-size: 1.1rem;
		font-family: var(--body);
		cursor: pointer;
		white-space: nowrap;
		color: #fff;
		transform-origin: center center;
		transition: scale 0.1s ease;
		display: block;
	}
	.dropdown-menu .item:not(:last-child) {
		margin: 0 0 0.7rem 0;
	}
	.dropdown-menu .item:hover,
	.dropdown-menu .item:focus-visible,
	.dropdown-menu .item[aria-pressed='true'] {
		color: var(--color-accent);
		outline-color: var(--color-accent);
		scale: 1.05;
	}

	/* dark mode */

	:global([data-theme='dark']) .filter-btn {
		filter: invert();
	}
	:global([data-theme='dark']) .dropdown-menu {
		border: var(--color-accent) 1px solid;
	}
	:global([data-theme='dark']) .filter .filter-btn.active {
		color: #000;
		filter: none;
	}
	:global([data-theme='dark']) .filter:hover .filter-btn {
		color: #fff;
		filter: none;
	}
	:global([data-theme='dark']) .filter:hover .filter-btn.active {
		color: #000;
	}
</style>
