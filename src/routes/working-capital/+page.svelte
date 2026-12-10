<script lang="ts">
	import Summary from '#lib/components/Summary.svelte';
	import Qualifications from '#lib/components/Qualifications.svelte';
</script>

<section class="section page">
	<div class="container">
		<div class="arc-head">Working Capital</div>

		<div class="grid-main">
			<div class="box">
				<img class="card-img" src="/img/sq-find-working-capital.png" alt="Questions" />
				<div class="arc-subhead">Where can you find working capital for your research?</div>
				<div>
					One of the greatest challenges innovative and entrepreneurial companies face is access to
					working capital – the money you need to get started and grow your business. Finding a source
					for these funds can be a huge distraction and a tremendous waste of time and energy. And,
					your alternatives are not very appealing:
					<ul class="bullets">
						<li>
							Do you finance the initial work yourself? How much can you afford? What if there are
							multiple owners? Will they all contribute?
						</li>
						<li>
							Banks, when they will lend at all, require personal guarantees from the company’s owners
							and executives. They only lend to profitable business with hard collateral.
						</li>
						<li>
							Angel investors can take a long time to find, present to, and close. You need offering
							documents and lawyers. And, now you have partners – with you forever, asking questions,
							needing reports.
						</li>
						<li>
							Venture capitalists can fund you – at a great cost. You work for them and they get
							(almost) all the upside if you succeed. Is that why you started your own company?
						</li>
					</ul>
				</div>
				<p class="more">
					<a href="/arc-solution">We understand and we can help you. Here's how. &gt;&gt;</a>
				</p>
			</div>

			<div class="box">
				<Qualifications />
			</div>
		</div>
	</div>

	<Summary />
</section>
