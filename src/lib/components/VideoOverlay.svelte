<script lang="ts">
	import Icon from './Icon.svelte';
	import { video } from '#lib/video.svelte.ts';

	const close = () => (video.open = false);

	function onKeydown(e: KeyboardEvent) {
		if (video.open && e.key === 'Escape') close();
	}
</script>

<svelte:window onkeydown={onKeydown} />

{#if video.open}
	<!-- Clicking anywhere on the backdrop closes the video; Escape also closes it. -->
	<div class="video-overlay" role="presentation" onclick={close}>
		<button type="button" class="video-close" aria-label="Close video" onclick={close}>
			<Icon name="close" size="3em" />
		</button>
		<div class="video-box">
			<!-- The iframe exists only while open, so closing stops playback. -->
			<iframe
				src="https://www.youtube.com/embed/vgpTJ-2pmto?controls=1&autoplay=1"
				title="ARC Video"
				allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
				allowfullscreen
			></iframe>
		</div>
	</div>
{/if}

<style>
	.video-overlay {
		background-color: rgb(0 0 0 / 0.5);
		cursor: pointer;
		inset: 0;
		position: fixed;
		z-index: 100;
	}

	.video-close {
		background: none;
		border: none;
		color: #ffffff;
		cursor: pointer;
		opacity: 0.8;
		padding: 0;
		position: fixed;
		right: 3rem;
		top: 3rem;

		&:hover {
			opacity: 1;
		}
	}

	.video-box {
		border: 10px solid var(--arc-green);
		height: 360px;
		left: 50%;
		position: fixed;
		top: 50%;
		transform: translate(-50%, -50%);
		width: 620px;

		@media (max-width: 768px) {
			border-width: 7px;
			height: 270px;
			width: 465px;
		}

		@media (max-width: 540px) {
			border-width: 5px;
			height: 180px;
			width: 310px;
		}
	}

	iframe {
		height: 100%;
		left: 0;
		position: absolute;
		top: 0;
		width: 100%;
	}
</style>
