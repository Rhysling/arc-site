<script lang="ts">
	// Hides its content when scrolling down and reveals it when scrolling up.
	// Originally adapted from "svelte-headroom".
	import type { Snippet } from 'svelte';

	interface Props {
		offset?: number;
		tolerance?: number;
		duration?: string;
		children: Snippet;
	}

	let { offset = 0, tolerance = 0, duration = '300ms', children }: Props = $props();

	let pinned = $state(true);
	let lastY = 0;

	function onScroll() {
		const y = window.scrollY;
		const scrolled = lastY - y;
		lastY = y;

		if (y < offset) {
			pinned = true;
		} else if (scrolled !== 0 && Math.abs(scrolled) >= tolerance) {
			pinned = scrolled > 0;
		}
	}
</script>

<svelte:window onscroll={onScroll} />

<div class="headroom" class:unpin={!pinned} style:transition-duration={duration}>
	{@render children()}
</div>

<style>
	.headroom {
		position: fixed;
		top: 0;
		width: 100%;
		z-index: 10;
		transform: translateY(0%);
		transition: transform 300ms linear;
	}

	.unpin {
		transform: translateY(-100%);
	}
</style>
