<script>
	import { page } from '$app/state';
	import Headshot from './Headshot.svelte';
	import { animation } from '#lib/animation.js';
	import { theme, updateTheme } from '#lib/theme.js';

	let currentPath = $derived(page.url.pathname);
	let isInteriorPage = $derived(currentPath !== '/');

	let activeStates = $derived({
		home: currentPath === '/',
		about: currentPath === '/about',
		resume: currentPath === '/resume',
		work: currentPath === '/work' || currentPath.startsWith('/work/')
	});

	let windowWidth = $state(0);

	let exitX = $derived(windowWidth > 1000 ? '26rem' : windowWidth <= 720 ? '0' : '40vw');
	let exitY = $derived(windowWidth <= 720 ? '16rem' : '9.5rem');

	let animationConfig = $derived({
		animation: {
			enter: {
				x: '4rem',
				y: '0.8rem',
				duration: 0.22,
				ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
			},
			exit: {
				x: exitX,
				y: exitY,
				duration: 0.22,
				delay: 0.05,
				ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
			}
		},
		trigger: isInteriorPage
	});

	// Reactive state variable to track if the nav is open
	let navOpen = $state(false);
	/** @type {HTMLButtonElement | undefined} */
	let navButton = $state();
	/** @type {HTMLElement | undefined} */
	let nav = $state();

	// Function to toggle nav open state
	function toggleNav() {
		navOpen = !navOpen;
	}

	$effect(() => {
		if (windowWidth > 720) navOpen = false;
	});

	/** @param {KeyboardEvent} event */
	function closeOnEscape(event) {
		if (event.key !== 'Escape' || !navOpen) return;
		navOpen = false;
		navButton?.focus();
	}

	/** Closes the mobile menu when a tap or keyboard focus lands outside it. */
	/** @param {EventTarget | null} target */
	function closeFromOutside(target) {
		if (!navOpen || !(target instanceof Node)) return;
		if (!nav?.contains(target) && !navButton?.contains(target)) navOpen = false;
	}

	/** @type {import('#lib/theme.js').Theme} */
	let nextTheme = $derived($theme === 'light' ? 'dark' : 'light');

	// Function to toggle the theme
	function toggleTheme() {
		updateTheme(nextTheme);
	}

	// Swipe gesture for mobile
	/** @param {HTMLElement} node */
	function swipe(node) {
		let startX = $state(0),
			startY = $state(0),
			movedX = $state(0),
			movedY = $state(0);

		/** @param {TouchEvent} event */
		function handleTouchStart(event) {
			startX = event.touches[0].clientX;
			startY = event.touches[0].clientY;
			movedX = movedY = 0;

			node.addEventListener('touchmove', handleTouchMove);
			node.addEventListener('touchend', handleTouchEnd);
		}

		/** @param {TouchEvent} event */
		function handleTouchMove(event) {
			movedX = event.touches[0].clientX - startX;
			movedY = event.touches[0].clientY - startY;
		}

		function handleTouchEnd() {
			node.removeEventListener('touchmove', handleTouchMove);
			node.removeEventListener('touchend', handleTouchEnd);

			// Determine if the touch was a swipe to the right
			if (navOpen && movedX > 50 && Math.abs(movedY) < 50) {
				// Swipe to the right detected
				navOpen = false;
			}
		}

		node.addEventListener('touchstart', handleTouchStart);

		return {
			destroy() {
				node.removeEventListener('touchstart', handleTouchStart);
				node.removeEventListener('touchmove', handleTouchMove);
				node.removeEventListener('touchend', handleTouchEnd);
			}
		};
	}
</script>

<svelte:window
	bind:innerWidth={windowWidth}
	onkeydown={closeOnEscape}
	onpointerdown={(event) => closeFromOutside(event.target)}
	onfocusin={(event) => closeFromOutside(event.target)}
/>

<header class="bar" class:int={isInteriorPage}>
	<div class="container">
		<div class="group">
			<div class="wrapper">
				<div class="txt" use:animation={animationConfig}>
					<div>
						<p class="name">Chris Lamberth</p>
						<p class="sub">Graphic Designer & Web Developer</p>
					</div>
				</div>
				<Headshot />
			</div>
			<button
				type="button"
				aria-label="Menu"
				aria-controls="primary-navigation"
				aria-expanded={navOpen}
				bind:this={navButton}
				class="nav_btn"
				class:close-state={navOpen}
				onclick={toggleNav}
			>
				<div></div>
				<div></div>
			</button>
			<nav
				id="primary-navigation"
				aria-label="Primary"
				bind:this={nav}
				use:swipe
				class:mobile-state-open={navOpen}
			>
				<ul>
					<li>
						<a
							class="line"
							href="/"
							onclick={() => (navOpen = false)}
							class:activeHome={activeStates.home}
							aria-current={activeStates.home ? 'page' : undefined}>home</a
						>
					</li>
					<li>
						<a
							class="line"
							href="/about"
							onclick={() => (navOpen = false)}
							class:active={activeStates.about}
							aria-current={activeStates.about ? 'page' : undefined}>about</a
						>
					</li>
					<li>
						<a
							class="line"
							href="/resume"
							onclick={() => (navOpen = false)}
							class:active={activeStates.resume}
							aria-current={activeStates.resume ? 'page' : undefined}>resume</a
						>
					</li>
					<li>
						<a
							class="line"
							href="/work"
							onclick={() => (navOpen = false)}
							class:active={currentPath === '/work'}
							aria-current={activeStates.work
								? currentPath === '/work'
									? 'page'
									: 'true'
								: undefined}>work</a
						>
					</li>
				</ul>
				<button
					type="button"
					title={`Switch to ${nextTheme} mode`}
					aria-label={`Switch to ${nextTheme} mode`}
					class="theme-toggle"
					onclick={toggleTheme}
				>
					<img src={`/images/${$theme}.svg`} alt="" width="24" height="24" />
				</button>
			</nav>
		</div>
	</div>
</header>

<style>
	.bar {
		--bar-height: 3.5rem;
		/* margin: 0 0 16rem 0; */
		height: var(--bar-height);
		transition: margin 0.26s 0.05s var(--easing-1);
		position: relative;
	}
	/* .bar.int {
		margin: 0 0 3rem 0;
	} */
	.bar::before {
		content: '';
		position: absolute;
		inset: -20px 0 auto 0;
		height: calc(100% + 20px);
		translate: 0 -100%;
		transition:
			translate 0.26s var(--easing-1),
			filter 0.26s ease;
		overflow: hidden;
	}

	.bar.int::before {
		translate: 0 0;
	}
	@keyframes bar-bg {
		0% {
			translate: 0 -100%;
		}
		100% {
			translate: 0 0;
		}
	}
	.group {
		position: relative;
	}

	.txt {
		position: absolute;
		inset: 0 0 auto 0;
		transform: translate(40vw, 9.5rem);
		transition: color 0.26s linear;
		width: fit-content;
		color: var(--txt-color);
	}
	.int .txt {
		transform: translate(4rem, 0.8rem);
		color: #fff;
	}
	.name {
		font-family: var(--display);
		font-size: 3rem;
		line-height: 1em;
		margin: 0 0 0.2em 0;
	}
	.int .name {
		color: #fff;
		font-size: 1.1rem;
		letter-spacing: 1px;
		margin: 0 0 0.05em 0;
	}
	.sub {
		font-family: var(--body);
		line-height: 1em;
		font-size: 1.2rem;
	}
	.int .sub {
		font-size: 0.7rem;
	}
	.wrapper {
		height: var(--bar-height);
		transition: filter 0.26s ease;
	}
	nav {
		display: flex;
		grid-gap: 1rem;
		gap: 1rem;
		margin: 0 0 0 auto;
		position: absolute;
		inset: 1rem 0 auto auto;
	}
	ul {
		display: contents;
		list-style: none;
	}
	.bar.int a {
		color: #fff;
	}
	.bar.int :is(a, button) {
		outline-color: #fff;
	}
	a {
		font-family: var(--display);
		font-size: 1.4rem;
		line-height: 1em;
		color: var(--txt-color);
		text-decoration: none;
		transform-origin: center center;
		transition:
			color 0.26s var(--easing-1),
			scale 0.26s var(--easing-1);
	}
	a:active {
		scale: 0.9;
	}

	a.active,
	.bar.int a.active {
		color: var(--color-accent);
		pointer-events: none;
	}
	a.activeHome {
		color: var(--txt-color);
		opacity: 0.55;
		pointer-events: none;
	}
	.nav_btn {
		position: absolute;
		inset: 0 calc(var(--site-pad) * -1) 0 auto;
		display: none;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.8em;
		padding: 1.3em var(--site-pad) 1.3em 1.3em;
		width: 5rem;
		z-index: 51;
		transition: scale 0.26s var(--easing-1);
	}
	.nav_btn:active {
		scale: 0.8;
	}
	.nav_btn > div {
		background: var(--txt-color);
		border-radius: 2rem;
		width: 100%;
		height: 100%;
		transition:
			width 0.26s var(--easing-1),
			translate 0.26s var(--easing-1),
			rotate 0.26s var(--easing-1),
			background 0.1s linear;
	}

	.nav_btn > div:nth-child(2) {
		width: 85%;
	}
	.nav_btn.close-state > div:nth-child(1) {
		rotate: -45deg;
		translate: 0 150%;
	}
	.nav_btn.close-state > div:nth-child(2) {
		width: 100%;
		rotate: 45deg;
		translate: 0 -150%;
	}
	.int .nav_btn > div {
		background: #fff;
	}
	.nav_btn.close-state > div {
		background: #f0f0f0;
	}
	.nav_btn:hover > div {
		background: var(--color-accent);
	}

	.theme-toggle {
		width: 25px;
		height: 25px;
		position: relative;
		z-index: 2;
		display: flex;
		justify-content: center;
		align-items: center;
		transition: scale 0.2s ease;
	}
	.theme-toggle:active {
		scale: 0.8;
	}
	.theme-toggle img {
		width: 70%;
		height: 70%;
		opacity: 0.4;
		transition:
			filter 0.2s ease,
			opacity 0.2s ease;
	}
	.theme-toggle::before {
		content: '';
		position: absolute;
		inset: 0;
		background: var(--txt-color);
		z-index: -1;
		border-radius: 20rem;
		scale: 0;
		transition: scale 0.2s ease;
	}
	.theme-toggle:hover img,
	.theme-toggle:focus-visible img {
		filter: invert();
		opacity: 1;
	}
	.theme-toggle:hover::before,
	.theme-toggle:focus-visible::before {
		scale: 1;
	}

	/* light mode */
	:global([data-theme='light']) .bar::before {
		background: linear-gradient(15deg, #02242a 0%, #000 50%, #00221d 90%);
	}
	:global([data-theme='light']) .int .theme-toggle img {
		filter: invert();
	}
	:global([data-theme='light']) .int .theme-toggle:hover img,
	:global([data-theme='light']) .int .theme-toggle:focus-visible img {
		filter: none;
	}
	:global([data-theme='light']) .int .theme-toggle::before {
		background: var(--bg-color);
	}

	/* dark mode */
	:global([data-theme='dark']) .bar::before {
		background: linear-gradient(90deg, #0b0b0b 0%, #000 100%);
		border-bottom: 0.5px solid #202020;
	}
	:global([data-theme='dark']) .theme-toggle img {
		width: 60%;
		height: 60%;
	}

	:global([data-theme='dark']) .bar.int a {
		color: var(--txt-color);
	}
	:global([data-theme='dark']) a.active,
	.bar.int a.active {
		color: var(--color-accent);
	}

	@media (min-width: 1000px) {
		.txt {
			transform: translate(26rem, 9.5rem);
		}
	}

	@media (max-width: 720px) {
		.txt {
			width: 100%;
			text-align: center;
			transform: translate(0, 16rem);
		}
		.int .txt {
			text-align: left;
		}
		.name {
			font-size: clamp(1.8rem, 8vw, 3rem);
		}
		.sub {
			font-size: clamp(0.75rem, 3vw, 1.2rem);
		}
		.nav_btn {
			display: flex;
		}
		nav {
			/* Runs past the screen edge so the springy easing never shows a gap */
			--overshoot: 4rem;
			visibility: hidden;
			flex-direction: column;
			justify-content: center;
			align-items: flex-start;
			inset: 0 calc((var(--site-pad) + var(--overshoot)) * -1) auto auto;
			translate: 100% 0;
			padding: var(--bar-height) var(--overshoot) var(--bar-height) 4rem;
			background: linear-gradient(170deg, #02242a 0%, #000 50%, #00221d 90%);
			z-index: 50;
			border-radius: 0 0 var(--radius) var(--radius);
			transition:
				translate 0.26s var(--easing-1),
				visibility 0.26s;
			width: calc(min(85vw, 25rem) + var(--overshoot));
		}
		nav.mobile-state-open {
			visibility: visible;
			translate: 0;
		}
		:global([data-theme='dark']) nav {
			background: #000;
			outline: 1px solid var(--color-accent);
		}
		a {
			font-size: 3rem;
			color: #fff;
			outline-color: #fff;
		}
		a.activeHome {
			color: var(--color-accent);
			opacity: 1;
		}
		.theme-toggle {
			width: 50px;
			height: 50px;
			margin-top: 2rem;
		}
		.theme-toggle img {
			opacity: 1;
		}
		:global([data-theme='light']) .theme-toggle img,
		:global([data-theme='light']) .int .theme-toggle img {
			filter: invert();
		}
	}
	/* @media (max-width: 460px) {
		nav {
			inset: 0 auto auto calc(100% + 5rem);
			padding: var(--bar-height) 0 var(--bar-height) 0;
			align-items: center;
			width: calc(100% + 10rem);
			max-width: unset;
		}
	} */
</style>
