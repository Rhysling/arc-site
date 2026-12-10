<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { findRoute } from '#lib/site.ts';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import VideoOverlay from '#lib/components/VideoOverlay.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const title = $derived(
		`ARC - ${findRoute(page.url.pathname)?.title ?? 'American Research Capital'}`
	);
</script>

<svelte:head>
	<title>{title}</title>
</svelte:head>

<VideoOverlay />
<Header isHome={page.url.pathname === '/'} />

<main>
	{@render children()}
</main>

<Footer />
