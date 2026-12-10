<script lang="ts">
	import Icon from './Icon.svelte';
	import { video } from '#lib/video.svelte.ts';
</script>

<div class="qualifications">
	<p class="q-head">Who qualifies for financing</p>
	<img src="/img/arc-logo-med.png" alt="ARC" />
	<p class="q-subhead">Here are the key criteria:</p>
	<ul>
		<li>
			Are you either a direct federal research contract recipient or a subcontractor through a
			university, research institution, or major prime contractor?
		</li>
		<li>Have you successfully completed at least one such contract?</li>
		<li>Are you currently performing on one or more such contracts?</li>
		<li>
			Do you have (or expect to have) sufficient remaining balances on your contracts to support a
			minimum loan size of $1,000,000?
		</li>
	</ul>
	<div class="video">
		<p class="q-head" style="margin:1rem 0 0;">See ARC Overview Video</p>
		<div class="video-wrapper">
			<img src="/img/arc-head-video-side.jpg" alt="See Video" />
			<button type="button" class="play-button" onclick={() => (video.open = true)}>
				<Icon name="play" />
				Play Video
			</button>
		</div>
	</div>
</div>

<style>
	.q-head,
	.q-subhead {
		font-family: var(--font-heading);
		font-weight: bold;
	}

	.q-head {
		font-size: 1.3rem;
	}

	.q-subhead {
		font-size: 1.1rem;
	}

	img {
		display: block;
		margin: 1rem auto;
	}

	ul {
		list-style-type: disc;
		margin-left: 0.5rem;
		padding-left: 0;

		& li {
			font-family: var(--font-italic);
			font-size: 1.1rem;
			font-style: italic;
			margin: 0 0 0 10px;
		}
	}

	.video-wrapper {
		margin: 0;
		position: relative;

		& img {
			margin: 0.5rem auto;
		}
	}
</style>
