<script lang="ts">
	import Headroom from './Headroom.svelte';
	import NavBar from './NavBar.svelte';
	import Icon from './Icon.svelte';
	import { video } from '#lib/video.svelte.ts';

	interface Props {
		isHome: boolean;
	}

	let { isHome }: Props = $props();
</script>

<Headroom offset={50}>
	<div class="arc-nav">
		<NavBar />
	</div>
</Headroom>

{#if isHome}
	<div class="logo">
		<img src="/img/arc-logo4.png" alt="American Research Capital" />
	</div>
	<div class="head">
		<img src="/img/arc-head.jpg" alt="" />
		{#if !video.open}
			<button type="button" class="play-button" onclick={() => (video.open = true)}>
				<Icon name="play" />
				Play Video
			</button>
		{/if}
	</div>
	<div class="subhead">Financing Designed for Research</div>
{:else}
	<div class="head2">
		<img src="/img/arc-head4.jpg" alt="" />
	</div>
{/if}

<style>
	.logo {
		margin: 60px 0 0;
		width: 100%;

		& img {
			display: block;
			margin: 0 auto;
			max-height: 150px;
			padding: 0 0.5rem;
			width: auto;
		}
	}

	.arc-nav {
		background-color: #fff;
		margin: 0;
		width: 100%;
	}

	.head,
	.head2 {
		margin: 0;
		width: 100%;

		& img {
			display: block;
			height: auto;
			margin: 0 auto;
			width: auto;
		}
	}

	.head {
		background-image: url('/img/arc-head-bg.jpg');
		position: relative;
	}

	.head2 {
		background-image: url('/img/arc-head4-bg.jpg');
		margin-top: 60px;
	}

	.play-button {
		@media (max-width: 768px) {
			font-size: 1rem;
			height: 50px;
			width: 140px;
		}
	}

	.subhead {
		background-color: #0174b7;
		color: white;
		font-family: 'Montserrat', serif;
		font-size: 1.5rem;
		padding: 4px;
		text-align: center;
		width: 100%;

		@media (min-width: 1024px) {
			font-size: 2.5rem;
		}
	}
</style>
