<script lang="ts" module>
	export type IconName = 'play' | 'close' | 'check' | 'warning' | 'envelope';
</script>

<script lang="ts">
	interface Props {
		name: IconName;
		size?: string;
		class?: string;
	}

	let { name, size = '1em', class: className = '' }: Props = $props();
</script>

<!-- Simple inline SVG icons (replace Font Awesome). Colour follows currentColor. -->
<svg
	class={['icon', className]}
	width={size}
	height={size}
	viewBox="0 0 24 24"
	aria-hidden="true"
	focusable="false"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
>
	{#if name === 'play'}
		<path d="M7 4.5v15l12-7.5z" fill="currentColor" />
	{:else if name === 'close'}
		<rect x="3" y="3" width="18" height="18" rx="2.5" />
		<path d="M8.5 8.5l7 7M15.5 8.5l-7 7" />
	{:else if name === 'check'}
		<path d="M4.5 12.5l5 5 10-11" />
	{:else if name === 'warning'}
		<path d="M12 3.5L2.5 20h19z" />
		<path d="M12 10v4.5M12 17.5v.01" />
	{:else if name === 'envelope'}
		<rect x="3" y="5" width="18" height="14" rx="2" />
		<path d="M3.5 6l8.5 7 8.5-7" />
	{/if}
</svg>

<style>
	.icon {
		display: inline-block;
		flex-shrink: 0;
		vertical-align: -0.125em;
	}
</style>
