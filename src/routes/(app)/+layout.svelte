<script lang="ts">
	import type { ResolvedPathname } from '$app/types';
	import type { LayoutProps } from './$types';
	import { getEvents } from './events/events.remote';

	let { children }: LayoutProps = $props();

	const events = await getEvents();

	const links: { label: string; href: ResolvedPathname }[] = [
		{ label: 'Home', href: '/' },
		{ label: 'Events', href: '/events' },
		{ label: 'Oshi', href: '/oshi' },
	];
</script>

<svelte:head>
	<link
		rel="preload"
		fetchpriority="high"
		as="image"
		href="/images/ProfilePicture.webp"
	/>

	{#each events as { image } (image)}
		<link rel="preload" as="image" href={image} />
	{/each}
</svelte:head>

<div class="app flex flex-col min-h-screen bg-primary text-primary">
	<header class="flex justify-center">
		<nav>
			<ul class="flex h-header">
				{#each links as { href, label } (href)}
					<li>
						<a {href} class="flex items-center h-full px-4 hover:underline">
							{label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</header>

	<main class="flex flex-col flex-1">
		{@render children()}
	</main>
</div>

<style>
	/* fix overscroll bg */
	:global(html:has(.app)) {
		background-color: var(--background);
	}
</style>
