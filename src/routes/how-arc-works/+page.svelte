<script lang="ts">
	import Summary from '#lib/components/Summary.svelte';
	import Qualifications from '#lib/components/Qualifications.svelte';
</script>

<section class="section page">
	<div class="container">
		<div class="arc-head">How ARC Works</div>

		<div class="grid-main">
			<div class="box">
				<img class="card-img" src="/img/sq-fed-research-projects2.png" alt="Capitol building" />
				<div class="arc-subhead">Federal Research Contracts</div>
				<div>
					Federally sponsored research contracts are an excellent way for entrepreneurial companies to
					develop exciting new technologies with outstanding commercial potential. When you receive a
					Small Business Innovation Research (SBIR) contract with an agency of the National Institutes
					of Health (NIH), Department of Defense (DOD) or other government branch or a subcontract from
					a federal grant to a university or other research institution, you have earned the
					opportunity to serve one of the most demanding customers in the world. Best of all, you are
					funding your company by earning revenue, not just raising money from investors.
				</div>
				<p class="more">
					<a href="/working-capital">Unfortunately, winning the contract is not enough. &gt;&gt;</a>
				</p>
			</div>

			<div class="box">
				<Qualifications />
			</div>
		</div>
	</div>

	<Summary />
</section>
