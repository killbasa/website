<script lang="ts">
	import { page } from '$app/state';

	let {
		units,
	}: {
		units: number[];
	} = $props();

	const bgColor = page.url.searchParams.get('bg') ?? 'transparent';
	const textColor = page.url.searchParams.get('text') ?? 'black';

	const fmtDigit = (t: number, pos: number): string =>
		t.toString().padStart(2, '0')[pos];
</script>

<section
	class="flex items-center justify-center min-h-dvh"
	style="background-color: {bgColor}; color: {textColor}"
>
	<time>
		{#each units as unit, i (i)}
			{#if i > 0}
				<span>:</span>
			{/if}
			<span>{fmtDigit(unit, 0)}</span>
			<span>{fmtDigit(unit, 1)}</span>
		{/each}
	</time>
</section>

<style>
	time {
		display: flex;
		font-size: clamp(2.25rem, 16vw, 10rem);
		line-height: 1;
		font-variant-numeric: tabular-nums;

		span {
			display: inline-block;

			&:nth-child(3n) {
				padding-inline: 0.25rem;
			}
		}
	}
</style>
