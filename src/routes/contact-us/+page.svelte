<script lang="ts">
	import { onMount } from 'svelte';
	import { TURNSTILE_SITE_KEY } from '$app/env/public';
	import Summary from '#lib/components/Summary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import {
		isValidCompany,
		isValidEmail,
		isValidName,
		maxLengths,
		type ContactMessage
	} from '#lib/contact.ts';

	const empty = (): ContactMessage => ({ name: '', email: '', company: '', phone: '', message: '' });

	let msg = $state(empty());

	// null = not checked yet, true / false after the field loses focus.
	let nameOk = $state<boolean | null>(null);
	let emailOk = $state<boolean | null>(null);
	let companyOk = $state<boolean | null>(null);
	let emailValidationMessage = $state('');
	let validationSummaryMessage = $state('');
	let isSubmitting = $state(false);
	let isDone = $state(false);

	const isAllValid = $derived(nameOk && emailOk && companyOk);

	const validateName = () => {
		msg.name = msg.name.trim();
		nameOk = isValidName(msg.name);
	};

	const validateEmail = () => {
		msg.email = msg.email.trim();
		if (msg.email === '') {
			emailValidationMessage = 'Email required.';
			emailOk = false;
			return;
		}
		emailOk = isValidEmail(msg.email);
		emailValidationMessage = emailOk ? '' : "Email address doesn't look right.";
	};

	const validateCompany = () => {
		msg.company = msg.company.trim();
		companyOk = isValidCompany(msg.company);
	};

	// ----- Cloudflare Turnstile -----

	const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

	let turnstileEl = $state<HTMLDivElement>();
	let widgetId: string | undefined;
	let token = $state('');

	function loadTurnstile(): Promise<void> {
		if (window.turnstile) return Promise.resolve();
		return new Promise((resolve, reject) => {
			let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
			if (!script) {
				script = document.createElement('script');
				script.src = TURNSTILE_SRC;
				script.async = true;
				document.head.appendChild(script);
			}
			script.addEventListener('load', () => resolve(), { once: true });
			script.addEventListener('error', () => reject(new Error('Turnstile failed to load')), {
				once: true
			});
		});
	}

	function renderTurnstile() {
		if (!window.turnstile || !turnstileEl || widgetId !== undefined) return;
		widgetId = window.turnstile.render(turnstileEl, {
			sitekey: TURNSTILE_SITE_KEY,
			action: 'contact',
			theme: 'light',
			callback: (t) => (token = t),
			'expired-callback': () => (token = ''),
			'error-callback': () => (token = '')
		});
	}

	function removeTurnstile() {
		if (widgetId !== undefined) window.turnstile?.remove(widgetId);
		widgetId = undefined;
		token = '';
	}

	function resetTurnstile() {
		token = '';
		if (widgetId !== undefined) window.turnstile?.reset(widgetId);
	}

	onMount(() => {
		loadTurnstile()
			.then(renderTurnstile)
			.catch(() => {
				validationSummaryMessage =
					'The verification check could not load.  Please call or email us directly.';
			});
		return removeTurnstile;
	});

	// Re-create the widget when returning to the form after a successful send.
	$effect(() => {
		if (!isDone && turnstileEl) renderTurnstile();
	});

	// ----- Actions -----

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		validateName();
		validateEmail();
		validateCompany();

		if (!isAllValid) {
			validationSummaryMessage = 'Please make the changes noted above.';
			return;
		}
		if (!token) {
			validationSummaryMessage = 'Please complete the verification check.';
			return;
		}

		isSubmitting = true;
		validationSummaryMessage = '';

		try {
			const res = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...msg, token })
			});
			const result = await res.json().catch(() => null);

			if (res.ok && result?.ok) {
				removeTurnstile();
				isDone = true;
			} else {
				validationSummaryMessage =
					result?.message ?? 'Something went wrong.  Please call or email us directly.';
				resetTurnstile();
			}
		} catch (err) {
			console.error('Error:', err);
			validationSummaryMessage = 'Something went wrong.  Please call or email us directly.';
			resetTurnstile();
		} finally {
			isSubmitting = false;
		}
	}

	function cancel() {
		msg = empty();
		nameOk = null;
		emailOk = null;
		companyOk = null;
		emailValidationMessage = '';
		validationSummaryMessage = '';
		isDone = false;
	}

	const stateClass = (ok: boolean | null) =>
		ok === null ? 'is-info' : ok ? 'is-success' : 'is-danger';
</script>

<section class="section page">
	<div class="container">
		<div class="arc-head">Contact Us</div>

		{#if !isDone}
			<form class="box main-content" onsubmit={submit} novalidate>
				<div class="field">
					<label for="your-name" class="label">
						Name
						<span class="required" title="Required">(*)</span>
					</label>
					<div class="control has-icon-right">
						<input
							id="your-name"
							name="name"
							autocomplete="name"
							class={['input', stateClass(nameOk)]}
							type="text"
							placeholder="Your name"
							maxlength={maxLengths.name}
							aria-invalid={nameOk === false}
							bind:value={msg.name}
							onblur={validateName}
						/>
						{#if nameOk !== null}
							<span class="icon right"><Icon name={nameOk ? 'check' : 'warning'} /></span>
						{/if}
					</div>
					<p class={['help', nameOk === false && 'is-danger']}>
						{#if nameOk === false}Please include your name.{:else}&nbsp;{/if}
					</p>
				</div>

				<div class="field">
					<label for="email" class="label">
						Email
						<span class="required" title="Required">(*)</span>
					</label>
					<div class="control has-icon-left has-icon-right">
						<input
							id="email"
							name="email"
							autocomplete="email"
							class={['input', stateClass(emailOk)]}
							type="email"
							placeholder="Your email"
							maxlength={maxLengths.email}
							aria-invalid={emailOk === false}
							bind:value={msg.email}
							onblur={validateEmail}
						/>
						<span class="icon left"><Icon name="envelope" /></span>
						{#if emailOk !== null}
							<span class="icon right"><Icon name={emailOk ? 'check' : 'warning'} /></span>
						{/if}
					</div>
					<p class={['help', emailOk === false && 'is-danger']}>
						{#if emailOk === false}{emailValidationMessage}{:else}&nbsp;{/if}
					</p>
				</div>

				<div class="field">
					<label for="your-company" class="label">
						Company / Organization
						<span class="required" title="Required">(*)</span>
					</label>
					<div class="control has-icon-right">
						<input
							id="your-company"
							name="company"
							autocomplete="organization"
							class={['input', stateClass(companyOk)]}
							type="text"
							placeholder="Your company / organization"
							maxlength={maxLengths.company}
							aria-invalid={companyOk === false}
							bind:value={msg.company}
							onblur={validateCompany}
						/>
						{#if companyOk !== null}
							<span class="icon right"><Icon name={companyOk ? 'check' : 'warning'} /></span>
						{/if}
					</div>
					<p class={['help', companyOk === false && 'is-danger']}>
						{#if companyOk === false}
							Please include the name of your company or organization.
						{:else}&nbsp;{/if}
					</p>
				</div>

				<div class="field">
					<label for="phone" class="label">Phone Number</label>
					<div class="control">
						<input
							id="phone"
							name="phone"
							autocomplete="tel"
							class="input is-info"
							type="tel"
							placeholder="Phone"
							maxlength={maxLengths.phone}
							bind:value={msg.phone}
						/>
					</div>
				</div>

				<div class="field">
					<label for="message" class="label">Message</label>
					<div class="control">
						<textarea
							id="message"
							name="message"
							class="textarea is-info"
							placeholder="How can we help you?"
							maxlength={maxLengths.message}
							bind:value={msg.message}
						></textarea>
					</div>
				</div>

				<div class="field turnstile" bind:this={turnstileEl}></div>

				<div class="field buttons">
					<button type="submit" class="button is-link" disabled={!isAllValid || isSubmitting}>
						{isSubmitting ? 'Sending…' : 'Submit'}
					</button>
					<button type="button" class="button is-link is-light" onclick={cancel}>Cancel</button>
				</div>

				<p class="summary-message" role="alert">{validationSummaryMessage}&nbsp;</p>
			</form>
		{:else}
			<div class="box main-content sent">
				<div class="arc-subhead sent-head">Your Message is Sent</div>

				<dl>
					<dt>Name</dt>
					<dd>{msg.name}</dd>

					<dt>Email</dt>
					<dd>{msg.email}</dd>

					<dt>Company / Organization</dt>
					<dd>{msg.company}</dd>

					<dt>Phone</dt>
					<dd>{msg.phone || 'None'}</dd>

					<dt>Message</dt>
					<dd class="message">{msg.message || 'None'}</dd>
				</dl>

				<hr />
				<div class="done">
					<a href="/" class="button is-link" onclick={cancel}>Done</a>
				</div>
			</div>
		{/if}
	</div>

	<Summary />
</section>

<style>
	.main-content {
		margin: 0 auto;
		max-width: 600px;
	}

	.field:not(:last-child) {
		margin-bottom: 0.75rem;
	}

	.label {
		color: var(--arc-text-strong);
		display: block;
		font-weight: 700;
		margin-bottom: 0.5em;
	}

	.required {
		color: var(--arc-danger);
		font-size: 0.75rem;
		font-weight: 400;
	}

	.control {
		position: relative;
	}

	.input,
	.textarea {
		background-color: #fff;
		border: 2px solid transparent;
		border-radius: var(--radius);
		color: var(--arc-text-strong);
		font-size: 1rem;
		max-width: 100%;
		width: 100%;

		&::placeholder {
			color: rgb(54 54 54 / 0.3);
		}

		&:focus {
			outline: none;
		}

		&.is-info {
			border-color: var(--arc-info);

			&:focus {
				box-shadow: 0 0 0 0.125em rgb(62 142 208 / 0.25);
			}
		}

		&.is-success {
			border-color: var(--arc-success);

			&:focus {
				box-shadow: 0 0 0 0.125em rgb(72 199 142 / 0.25);
			}
		}

		&.is-danger {
			border-color: var(--arc-danger);

			&:focus {
				box-shadow: 0 0 0 0.125em rgb(241 70 104 / 0.25);
			}
		}
	}

	.input {
		height: 2.5em;
		line-height: 1.5;
		padding: calc(0.5em - 2px) calc(0.75em - 2px);
	}

	.textarea {
		display: block;
		line-height: 1.5;
		max-height: 40em;
		min-height: 8em;
		padding: calc(0.75em - 2px);
		resize: vertical;
	}

	.has-icon-left .input {
		padding-left: 2.5em;
	}

	.has-icon-right .input {
		padding-right: 2.5em;
	}

	.icon {
		align-items: center;
		color: #b5b5b5;
		display: flex;
		height: 2.5em;
		justify-content: center;
		pointer-events: none;
		position: absolute;
		top: 0;
		width: 2.5em;
		z-index: 4;

		&.left {
			left: 0;
		}

		&.right {
			right: 0;
		}
	}

	.control:focus-within .icon {
		color: var(--arc-text);
	}

	.help {
		display: block;
		font-size: 0.75rem;
		margin-top: 0.25rem;

		&.is-danger {
			color: var(--arc-danger);
		}
	}

	.turnstile:empty {
		display: none;
	}

	.buttons {
		display: flex;
		gap: 0.75rem;
	}

	.summary-message {
		color: var(--arc-danger);
		font-size: 0.75rem;
	}

	/* ----- Sent confirmation ----- */

	.sent {
		padding: 2rem 1.25rem;
	}

	.sent-head {
		padding-bottom: 1.5rem;
	}

	dl {
		display: grid;
		gap: 0 1rem;
		grid-template-columns: 200px minmax(0, 1fr);

		@media (max-width: 540px) {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	dt {
		font-weight: bold;
	}

	dd {
		margin: 0;
		padding: 0 0 0.5rem;
	}

	.message {
		white-space: pre-wrap;
	}

	.done {
		text-align: center;
	}
</style>
