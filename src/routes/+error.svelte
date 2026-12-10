<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	// Unknown pages reached by client-side navigation go home, matching the server redirect.
	onMount(() => {
		if (page.status === 404) goto('/', { replaceState: true });
	});
</script>

<section class="section page">
	<div class="container">
		{#if page.status !== 404}
			<div class="arc-head">Something went wrong</div>
			<div class="box" style="max-width:600px; margin:0 auto;">
				<p>Sorry, we couldn't load this page. Please try again, or <a href="/">return home</a>.</p>
			</div>
		{/if}
	</div>
</section>
