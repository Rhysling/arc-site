<script lang="ts">
	import type { Component } from 'svelte';
	import Summary from '#lib/components/Summary.svelte';
	import HnuPhotonics from '#lib/cases/HnuPhotonics.svelte';
	import HawaiiBiotech from '#lib/cases/HawaiiBiotech.svelte';
	import IqAnalog from '#lib/cases/IqAnalog.svelte';
	import BioMarkerStrategies from '#lib/cases/BioMarkerStrategies.svelte';
	import Kineta from '#lib/cases/Kineta.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const content: Record<string, Component> = {
		'hnu-photonics': HnuPhotonics,
		'hawaii-bio': HawaiiBiotech,
		'iq-analog': IqAnalog,
		'biomarker-strategies': BioMarkerStrategies,
		kineta: Kineta
	};

	const study = $derived(data.study);
	const Content = $derived(content[study.slug]);
</script>

<section class="section page">
	<div class="container">
		<div class="arc-head">{study.title}</div>

		<div class="box main-content case-content clearfix">
			{#if study.siteUrl}
				<a href={study.siteUrl} target="_blank" rel="noreferrer">
					<img src={study.logoPath} alt="" class="logo" />
				</a>
			{:else}
				<img src={study.logoPath} alt="" class="logo" />
			{/if}

			<Content />
		</div>
	</div>

	<Summary />
</section>

<style>
	.main-content {
		margin: 0 auto;
		max-width: 600px;
	}

	.logo {
		display: block;
		margin-bottom: 1rem;
	}
</style>
