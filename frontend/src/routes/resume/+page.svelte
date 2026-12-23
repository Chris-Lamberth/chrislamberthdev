<script>
	import { fade } from 'svelte/transition';
	import Seo from '#lib/components/Seo.svelte';
	import { absoluteUrl, person } from '#lib/site.js';
</script>

<Seo
	title="Resume, Senior Web Developer"
	description="Resume of Chris Lamberth, Senior Web Developer at Dalton Agency. Experience since 2012, with HTML, CSS, JavaScript, PHP, WordPress and SvelteKit."
	type="profile"
	schema={[{ '@type': 'WebPage', url: absoluteUrl('/resume'), mainEntity: person }]}
/>

<h1 class="hidden">Chris Lamberth's Resume - Web Developer & Graphic Designer</h1>
<div class="container" in:fade={{ duration: 200 }} out:fade={{ duration: 50 }}>
	<div class="resume">
		<div class="details">
			<div>
				<section>
					<h2 class="hl_sm">Career Objective</h2>
					<p>
						Dynamic and creative professional with a comprehensive background in Web Development and
						Graphic Design, seeking to apply my skills in a challenging and innovative environment.
						With a rich history of Web Development, complemented by a strong foundation in Graphic
						Design from the Art Institute of Jacksonville, I'm equipped to contribute effectively on
						digital media projects. My goal is to work with forward-thinking organizations and small
						businesses where I can blend my technical skills and creative vision to produce
						outstanding digital content and web apps. I'm passionate about creating engaging digital
						experiences and committed to staying abreast of the latest industry trends to deliver
						high-quality solutions.
					</p>
				</section>
				<section>
					<h2 class="hl_sm">Design Skills</h2>
					<p><strong>Figma, Photoshop, Illustrator, InDesign, Premiere, After Effects</strong></p>
				</section>
				<section>
					<h2 class="hl_sm">Web Skills</h2>
					<p><strong>HTML, CSS, JavaScript, PHP, WordPress, Node, SvelteKit</strong></p>
				</section>
			</div>
			<div>
				<section>
					<h2 class="hl_sm">Experience</h2>
					<div class="item">
						<p class="dates">2025 - present</p>
						<h3>Dalton Agency</h3>
						<p class="sub">Senior Web Developer</p>
					</div>
					<div class="item">
						<p class="dates">2019 - 2025</p>
						<h3>Dalton Agency</h3>
						<p class="sub">Web Developer</p>
					</div>
					<div class="item">
						<p class="dates">2018 - 2019</p>
						<h3>Bluwave Productions</h3>
						<p class="sub">Operations Coordinator, Graphic Designer</p>
					</div>
					<div class="item">
						<p class="dates">2016 - 2018</p>
						<h3>Bluwave Productions</h3>
						<p class="sub">Digital Production Coordinator</p>
					</div>
					<div class="item">
						<p class="dates">2013 - 2016</p>
						<h3>Bluwave Productions</h3>
						<p class="sub">Assistant Digital Production Manager</p>
					</div>
					<div class="item">
						<p class="dates">2012 - 2013</p>
						<h3>Bluwave Productions</h3>
						<p class="sub">Web Producer</p>
					</div>
				</section>
				<section>
					<h2 class="hl_sm">Education</h2>
					<div class="item">
						<p class="dates">2008 - 2011</p>
						<h3>Art Institute of Jacksonville</h3>
						<p class="sub">BA, Graphic Design</p>
					</div>
				</section>
				<a href="/docs/chris-lamberth-resume.pdf" download class="btn download">
					Download PDF
					<svg
						aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="none"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="lucide lucide-file-down"
					>
						<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
						<polyline points="14 2 14 8 20 8" />
						<path d="M12 18v-6" />
						<path d="m9 15 3 3 3-3" />
					</svg>
				</a>
			</div>
		</div>
	</div>
</div>

<style>
	.resume {
		margin: 0 0 7rem 0;
		color: var(--txt-color);
	}
	h2 {
		margin: 0 0 1em 0;
	}
	p {
		font-size: 1.1rem;
	}
	.download {
		font-family: var(--body);
		font-size: 0.7rem;
		position: relative;
		transition:
			scale 0.1s ease,
			background 0.1s ease,
			border 0.1s ease;
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin: 0 auto 0 0;
		z-index: 10;
		color: var(--txt-color);
		border: 1px solid var(--txt-color);
		letter-spacing: unset;
		line-height: 1;
		width: fit-content;
	}
	.download svg {
		width: 1rem;
		height: 1rem;
		stroke: #000;
		transition: stroke 0.15s linear;
		stroke: var(--txt-color);
	}
	.download:hover,
	.download:focus-visible {
		background: var(--color-accent);
		border: 1px solid var(--color-accent);
		color: #000;
	}
	.download:hover svg,
	.download:focus-visible svg {
		stroke: #000;
	}
	.download:active {
		scale: 0.9;
	}
	.details {
		display: flex;
		flex-direction: row;
		gap: 3rem;
	}
	.details > div {
		flex: 4;
	}
	.details > div:last-child {
		flex: 3;
	}
	.item:not(:last-child) {
		margin: 0 0 1.2rem 0;
	}
	.dates {
		font-family: var(--display);
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		line-height: normal;
	}
	h3 {
		font-size: 1.2rem;
		font-weight: 600;
	}

	.details section:not(:last-child) {
		margin: 0 0 2.2rem 0;
	}
	.details p strong {
		font-weight: 500;
	}
	@media (max-width: 600px) {
		.download {
			display: flex;
			margin: 3rem 0 0 0;
			padding: 1.4rem;
			width: 100%;
			justify-content: center;
			font-size: 1rem;
		}
	}
	@media (max-width: 700px) {
		.details {
			flex-direction: column;
			gap: 2.2rem;
		}
		.resume {
			margin: 0 0 3rem 0;
		}
	}
</style>
