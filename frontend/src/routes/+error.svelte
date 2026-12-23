<script>
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} ⚡ Chris Lamberth</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="container">
	<div class="wrapper">
		<div>
			<p>error</p>
			<h1>{page.status}</h1>
			<p class="message">{page.error?.message}</p>
		</div>
		<a href="/" class="btn">Home</a>
	</div>
</div>

<style>
	h1,
	p {
		color: var(--txt-color);
	}
	.message {
		font-size: 1.5em;
		text-transform: lowercase;
	}
	.wrapper {
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2rem;
	}
</style>
