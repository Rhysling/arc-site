<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { siteRoot } from '#lib/site.ts';

	interface Props {
		isFooter?: boolean;
	}

	let { isFooter = false }: Props = $props();

	const topRoutes = siteRoot.children;
	const footerRoutes = [siteRoot, ...topRoutes];

	// Mobile burger menu.
	let menuOpen = $state(false);
	// Desktop: hide a hover dropdown after one of its links is clicked,
	// until the pointer leaves it (client-side navigation keeps :hover active).
	let dropdownSuppressed = $state<string | null>(null);

	afterNavigate(() => {
		menuOpen = false;
	});
</script>

{#if isFooter}
	<nav class="bottom-nav" aria-label="footer navigation">
		{#each footerRoutes as route, i (route.slug)}
			<a href={route.slug}>{route.title}</a>
			{#if i < footerRoutes.length - 1}&nbsp;&nbsp;|&nbsp;&nbsp;{/if}
		{/each}
	</nav>
{:else}
	<nav class="container navbar" aria-label="main navigation">
		<div class="navbar-brand">
			<a href="/" class="navbar-item">
				<img src="/img/arc-logo-sm.png" width="113" height="30" alt="ARC" />
			</a>

			<button
				type="button"
				class="navbar-burger"
				class:is-active={menuOpen}
				aria-label="menu"
				aria-expanded={menuOpen}
				aria-controls="main-menu"
				onclick={() => (menuOpen = !menuOpen)}
			>
				<span aria-hidden="true"></span>
				<span aria-hidden="true"></span>
				<span aria-hidden="true"></span>
			</button>
		</div>

		<div id="main-menu" class="navbar-menu" class:is-active={menuOpen}>
			<div class="navbar-start">
				{#each topRoutes as r (r.slug)}
					{#if r.children.length}
						<div
							class="navbar-item has-dropdown"
							class:is-suppressed={dropdownSuppressed === r.slug}
							role="presentation"
							onmouseleave={() => (dropdownSuppressed = null)}
						>
							<a href={r.slug} class="navbar-link">{r.title}</a>
							<div class="navbar-dropdown">
								{#each r.children as c (c.slug)}
									<a href={c.slug} class="navbar-item" onclick={() => (dropdownSuppressed = r.slug)}>
										{c.title}
									</a>
								{/each}
							</div>
						</div>
					{:else}
						<a href={r.slug} class="navbar-item">{r.title}</a>
					{/if}
				{/each}
			</div>
		</div>
	</nav>
{/if}

<style>
	/* ----- Footer links ----- */
	.bottom-nav a {
		color: #eeeeee;
	}

	/* ----- Main navbar (mobile first) ----- */
	.navbar {
		background-color: #fff;
		min-height: 3.25rem;
		position: relative;
		z-index: 30;

		& a {
			color: var(--arc-blue);

			&:hover {
				color: var(--arc-blue-dark);
			}
		}
	}

	.navbar-brand {
		align-items: stretch;
		display: flex;
		flex-shrink: 0;
		min-height: 3.25rem;

		& .navbar-item {
			align-items: center;
			display: flex;
		}
	}

	.navbar-item,
	.navbar-link {
		display: block;
		line-height: 1.5;
		padding: 0.5rem 0.75rem;
		position: relative;
	}

	.navbar-item img {
		max-height: 1.75rem;
		width: auto;
	}

	a.navbar-item:hover,
	.navbar-link:hover {
		background-color: #fafafa;
	}

	.navbar-burger {
		appearance: none;
		background: none;
		border: none;
		color: var(--arc-text);
		cursor: pointer;
		display: block;
		height: 3.25rem;
		margin-left: auto;
		position: relative;
		width: 3.25rem;

		&:hover {
			background-color: rgb(0 0 0 / 0.05);
		}

		& span {
			background-color: currentColor;
			display: block;
			height: 1px;
			left: calc(50% - 8px);
			position: absolute;
			transform-origin: center;
			transition-duration: 86ms;
			transition-property: background-color, opacity, transform;
			transition-timing-function: ease-out;
			width: 16px;

			&:nth-child(1) {
				top: calc(50% - 6px);
			}
			&:nth-child(2) {
				top: calc(50% - 1px);
			}
			&:nth-child(3) {
				top: calc(50% + 4px);
			}
		}

		&.is-active span {
			&:nth-child(1) {
				transform: translateY(5px) rotate(45deg);
			}
			&:nth-child(2) {
				opacity: 0;
			}
			&:nth-child(3) {
				transform: translateY(-5px) rotate(-45deg);
			}
		}
	}

	.navbar-menu {
		display: none;

		&.is-active {
			background-color: #fff;
			box-shadow: 0 8px 16px rgb(10 10 10 / 0.1);
			display: block;
			padding: 0.5rem 0;
		}
	}

	.navbar-dropdown {
		font-size: 0.875rem;
		padding: 0.5rem 0;

		& .navbar-item {
			padding-left: 1.5rem;
			padding-right: 1.5rem;
		}
	}

	/* ----- Desktop ----- */
	@media (min-width: 1024px) {
		.navbar {
			align-items: stretch;
			display: flex;
		}

		.navbar-burger {
			display: none;
		}

		.navbar-menu,
		.navbar-menu.is-active {
			align-items: stretch;
			background: none;
			box-shadow: none;
			display: flex;
			flex-grow: 1;
			flex-shrink: 0;
			padding: 0;
		}

		.navbar-start {
			align-items: stretch;
			display: flex;
			justify-content: flex-start;
			margin-right: auto;
		}

		.navbar-item,
		.navbar-link {
			align-items: center;
			display: flex;
		}

		.navbar-item.has-dropdown {
			align-items: stretch;
			padding: 0;
		}

		.navbar-link {
			padding-right: 2.5em;

			/* Dropdown arrow */
			&::after {
				border: 3px solid var(--arc-green);
				border-radius: 2px;
				border-right: 0;
				border-top: 0;
				content: ' ';
				display: block;
				height: 0.625em;
				margin-top: -0.4375em;
				pointer-events: none;
				position: absolute;
				right: 1.125em;
				top: 50%;
				transform: rotate(-45deg);
				transform-origin: center;
				width: 0.625em;
			}
		}

		.navbar-dropdown {
			background-color: #fff;
			border-bottom-left-radius: var(--radius-large);
			border-bottom-right-radius: var(--radius-large);
			border-top: 2px solid var(--arc-border);
			box-shadow: 0 8px 8px rgb(10 10 10 / 0.1);
			display: none;
			left: 0;
			min-width: 100%;
			position: absolute;
			top: 100%;
			z-index: 20;

			& .navbar-item {
				padding: 0.375rem 3rem 0.375rem 1rem;
				white-space: nowrap;
			}
		}

		.has-dropdown:hover:not(.is-suppressed) .navbar-dropdown,
		.has-dropdown:focus-within:not(.is-suppressed) .navbar-dropdown {
			display: block;
		}
	}
</style>
