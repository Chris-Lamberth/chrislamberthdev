<script>
	import { onMount } from 'svelte';

	/** @type {{ src: string, poster: string, label: string, width: number, height: number }} */
	let { src, poster, label, width, height } = $props();

	/** @type {HTMLVideoElement | undefined} */
	let video = $state();
	let paused = $state(false);
	let updatePlayback = () => {};

	// Spread because Svelte's types don't know the newer video loading attribute yet
	const lazy = { loading: 'lazy' };

	function togglePlayback() {
		paused = !paused;
		updatePlayback();
	}

	onMount(() => {
		const player = video;
		if (!player) return;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		let visible = false;

		updatePlayback = () => {
			if (reducedMotion.matches) {
				if (player.hasAttribute('src')) {
					player.removeAttribute('src');
					player.load();
				}
			} else if (visible && !paused) {
				if (!player.hasAttribute('src')) player.src = src;
				void player.play().catch(() => {});
			} else {
				player.pause();
			}
		};

		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			updatePlayback();
		});

		observer.observe(player);
		reducedMotion.addEventListener('change', updatePlayback);

		return () => {
			observer.disconnect();
			reducedMotion.removeEventListener('change', updatePlayback);
			player.pause();
		};
	});
</script>

<video
	bind:this={video}
	aria-label={label}
	{poster}
	{width}
	{height}
	preload="none"
	{...lazy}
	muted
	loop
	playsinline
></video>
<button
	type="button"
	aria-label={`${paused ? 'Play' : 'Pause'} video: ${label}`}
	onclick={togglePlayback}
>
	<svg aria-hidden="true" viewBox="0 0 24 24">
		<path d={paused ? 'M8 5v14l11-7z' : 'M7 5h4v14H7zM13 5h4v14h-4z'} />
	</svg>
</button>

<style>
	video {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	button {
		position: absolute;
		inset: auto 0.6rem 0.6rem auto;
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: rgb(0 0 0 / 0.6);
		outline-color: #fff;
		outline-offset: -4px;
	}
	svg {
		width: 16px;
		height: 16px;
		fill: #fff;
	}
	@media (prefers-reduced-motion: reduce) {
		button {
			display: none;
		}
	}
</style>
