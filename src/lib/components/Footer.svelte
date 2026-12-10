<script lang="ts">
	import NavBar from './NavBar.svelte';

	const yr = new Date().getFullYear() - 2000;
</script>

<footer>
	<section class="section arc-footer">
		<div class="container columns">
			<div>
				<div class="arc-subhead">CONTACT US</div>
				<div class="arc-title">American Research Capital, LLC</div>
				5608 17th Avenue NW, Suite 1614
				<br />
				Seattle, WA 98107
			</div>

			<div>
				<div class="arc-subhead">PHONE &amp; EMAIL</div>
				<span class="arc-title">Main Phone:</span>
				(206) 494-0288
				<br />
				<span class="arc-title">Luke Fouke:</span>
				(206) 853-1652
				<br />
				<span class="arc-title">Robert Kummer:</span>
				(206) 818-2855
				<br />
				<br />
				<a href="mailto:info@american-research-capital.com?subject=Web Inquiry" class="arc-title">
					info@american-research-capital.com
				</a>
			</div>
		</div>
	</section>

	<section class="section arc-footer-bottom">
		<div class="container bottom-row">
			<div>&copy;2015-{yr} - American Research Capital, LLC</div>
			<div>
				<NavBar isFooter />
			</div>
		</div>
	</section>
</footer>

<style>
	.arc-footer {
		background-color: #222222;
		color: #dddddd;
		font-size: 13px;
		padding: 1rem;
	}

	.columns {
		display: grid;
		gap: 1.5rem;
		grid-template-columns: minmax(0, 1fr);

		@media (min-width: 769px) {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.arc-footer-bottom {
		background-color: #333333;
		color: #eeeeee;
		font-size: 12px;
		padding: 1rem 1rem 2rem;
	}

	.bottom-row {
		display: flex;
		flex-direction: column;

		@media (min-width: 769px) {
			flex-direction: row;
			justify-content: space-between;
		}
	}

	.arc-subhead {
		color: #919191;
		margin: 0 0 0.25rem;
	}

	.arc-title {
		color: #ffffff;
		font-weight: bold;
		margin: 0;
	}
</style>
