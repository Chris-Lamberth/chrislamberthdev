<script>
	const formEndpoint = 'https://formspree.io/f/myyqeova';
	let name = $state('');
	let email = $state('');
	let message = $state('');
	let alertMessage = $state('');
	let alertMessageType = $state('');
	let submitting = $state(false);

	/** @param {SubmitEvent & { currentTarget: HTMLFormElement }} event */
	const submitForm = async (event) => {
		event.preventDefault();
		if (submitting) return;
		const formData = new FormData(event.currentTarget);
		submitting = true;
		alertMessage = '';

		try {
			const response = await fetch(formEndpoint, {
				method: 'POST',
				body: formData,
				headers: {
					Accept: 'application/json'
				}
			});

			if (response.ok) {
				alertMessage = 'Message Sent!';
				alertMessageType = 'success';
				name = '';
				email = '';
				message = '';
			} else {
				const data = await response.json();
				alertMessage = data.error || 'There was an error submitting the form.';
				alertMessageType = 'error';
			}
		} catch {
			alertMessage = 'There was an error submitting the form.';
			alertMessageType = 'error';
		} finally {
			submitting = false;
		}
	};
</script>

<div class="card">
	<h2 id="contact-heading" class="section-headline">reach out</h2>
	<p>Got a rad project or just want to say hello? Shoot me a message and let's chat.</p>

	<form action={formEndpoint} method="post" aria-labelledby="contact-heading" onsubmit={submitForm}>
		<div class="field">
			<label class="hidden" for="name">name</label>
			<input
				type="text"
				bind:value={name}
				id="name"
				name="name"
				placeholder="name"
				autocomplete="name"
				required
			/>
		</div>
		<div class="field">
			<label class="hidden" for="email">email</label>
			<input
				type="email"
				bind:value={email}
				id="email"
				name="email"
				placeholder="email"
				autocomplete="email"
				autocapitalize="none"
				spellcheck="false"
				required
			/>
		</div>
		<div class="field">
			<label class="hidden" for="message">message</label>
			<textarea
				bind:value={message}
				name="message"
				id="message"
				placeholder="message"
				required
				cols="30"
				rows="5"></textarea>
		</div>
		<div class="bottom">
			<p class="msg {alertMessageType}" role="status">{alertMessage}</p>
			<button type="submit" disabled={submitting}>{submitting ? 'sending…' : 'send'}</button>
		</div>
	</form>
</div>

<style>
	.card {
		border-radius: var(--radius);
		padding: 3rem;
	}
	.card h2 {
		margin: 0 0 calc(var(--headline-pad) / 2) 0;
	}
	.card p {
		margin: 0 0 var(--headline-pad) 0;
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	input,
	textarea {
		width: 100%;
		padding: 0.7rem;
		font-size: 1rem;
		border-radius: 0.5em;
		color: #fff;
		box-shadow:
			0 0 0 0px #000,
			0 0 0 0px #00ffcc;
		transition: box-shadow 0.1s ease-in-out;
	}
	/* Full opacity because Firefox fades placeholders below readable contrast */
	input::placeholder,
	textarea::placeholder {
		color: #8bb1ae;
		opacity: 1;
	}
	.bottom {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 1rem;
	}
	.msg {
		margin: 0;
		font-size: 0.9rem;
	}
	.card p.error {
		color: rgb(255, 98, 0);
	}
	.card p.success {
		color: #00ffcc;
	}

	input:focus,
	textarea:focus {
		outline-color: transparent;
		box-shadow:
			0 0 0 2px #000,
			0 0 0 4px #00ffcc;
	}

	form button {
		letter-spacing: 0.03em;
		font-size: 1rem;
		padding: 1em;
		border-radius: 0.6em;
		min-width: 120px;
		box-shadow:
			0 0 0 0px #000,
			0 0 0 0px #00ffcc;
		transition:
			scale 0.1s ease-in-out,
			box-shadow 0.1s ease-in-out,
			background 0.1s linear,
			color 0.1s linear;
	}
	form button:focus-visible {
		outline-color: transparent;
		box-shadow:
			0 0 0 2px #000,
			0 0 0 4px #00ffcc;
	}
	form button:active {
		scale: 0.9;
	}

	/* light theme */
	:global([data-theme='light']) .card {
		background: linear-gradient(100deg, #02242a 0%, #000 50%, #00221d 90%);
	}
	:global([data-theme='light']) h2,
	:global([data-theme='light']) p {
		color: #fff;
	}
	:global([data-theme='light']) form button {
		background: rgba(0, 0, 0, 0);
		border: 1px solid var(--color-accent);
		color: var(--color-accent);
	}
	:global([data-theme='light']) form button:hover {
		background: var(--color-accent);
		color: #000;
	}
	:global([data-theme='light']) input,
	:global([data-theme='light']) textarea {
		background: linear-gradient(90deg, #003037 0%, #003f33 100%);
		border: none;
	}
	/* dark theme */
	:global([data-theme='dark']) .card {
		background: linear-gradient(130deg, #1f1f1f 0%, #000 100%);
		border: 0.5px solid #313131;
	}
	:global([data-theme='dark']) h2,
	:global([data-theme='dark']) p {
		color: var(--txt-color);
	}
	:global([data-theme='dark']) form button {
		background: linear-gradient(10deg, #000 0%, #252525 100%);
		border: 1px solid #313131;
		color: #fff;
	}
	:global([data-theme='dark']) form button:hover,
	:global([data-theme='dark']) form button:focus-visible {
		background: var(--color-accent);
		color: #000;
	}
	:global([data-theme='dark']) input::placeholder,
	:global([data-theme='dark']) textarea::placeholder {
		color: #8a8a8a;
	}
	:global([data-theme='dark']) input,
	:global([data-theme='dark']) textarea {
		background: linear-gradient(10deg, #000 0%, #0b0b0b 100%);
		border: 0.5px solid #313131;
	}

	@media (width <= 600px) {
		.card {
			padding: 2rem;
		}
		input,
		textarea {
			padding: 1rem;
		}
		.bottom {
			flex-direction: column-reverse;
		}
		.bottom p {
			margin: 0;
		}
		form button {
			width: 100%;
			padding: 1.4rem;
		}
	}
</style>
