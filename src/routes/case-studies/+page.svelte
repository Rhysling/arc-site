<script lang="ts">
	const cards = [
		{
			slug: 'hnu-photonics',
			logo: '/img/cases/logo-hnu-photonics.jpg',
			name: 'H Nu Photonics',
			text: 'HNu Photonics is a science and technology company creating cutting-edge technologies and transforming innovative ideas into state-of-the-art products with commercial, scientific and military applications. The focus of the company is renewable energy, defense photonics, specialized optics, and medical imaging technologies.'
		},
		{
			slug: 'hawaii-bio',
			logo: '/img/cases/logo-hawaii-bio.jpg',
			name: 'Hawaii Biotech',
			text: 'Hawaii Biotech, Inc., the oldest and largest biotech company in Hawaii, focuses on the research and development of vaccines for established and emerging infectious diseases.'
		},
		{
			slug: 'iq-analog',
			logo: '/img/cases/logo-iq-analog.jpg',
			name: 'IQ-Analog Corporation',
			text: 'IQ-Analog Corporation is a U.S. domestic fabless semiconductor company focused on delivering antenna processor integrated circuits with unmatched performance in high speed analog / digital data conversion.'
		},
		{
			slug: 'biomarker-strategies',
			logo: '/img/cases/logo-bms.jpg',
			name: 'Biomarker Strategies',
			text: 'BioMarker Strategies has developed the proprietary and recently patented SnapPath® Cancer Diagnostics System for predictive tests to guide targeted drug development and treatment selection for patients with solid tumor malignancies.'
		},
		{
			slug: 'kineta',
			logo: '/img/cases/logo-kineta.jpg',
			name: 'Kineta, Inc.',
			text: 'Kineta fills a void in the biopharmaceutical industry by efficiently advancing therapies from discovery to clinical proof of concept.'
		}
	];
</script>

<section class="section page">
	<div class="container">
		<div class="arc-head">Case Studies</div>

		<div class="grid-3">
			{#each cards as c (c.slug)}
				<div class="box">
					<a href="/case/{c.slug}">
						<img class="card-img" src={c.logo} alt={c.name} />
					</a>
					<div class="arc-subhead">{c.name}</div>
					{c.text}
					<p><a href="/case/{c.slug}">More &gt;&gt;</a></p>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.arc-subhead {
		margin: 0.5rem 0;
	}
</style>
