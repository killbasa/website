<script lang="ts">
	import { onMount } from 'svelte';
	import TimeDisplay from '#components/TimeDisplay.svelte';
	import { page } from '$app/state';

	const duration = page.url.searchParams.get('s') ?? '0';

	const parsed = Number.parseInt(duration, 10);
	const seconds = Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
	const initialMs = (seconds + 1) * 1000;

	let remaining = $state(initialMs);

	const minute = $derived(Math.floor(remaining / 60_000));
	const second = $derived(Math.floor((remaining % 60_000) / 1_000));

	onMount(() => {
		if (seconds === 0) {
			remaining = 0;
			return;
		}

		const start = Date.now();
		let frame: number;

		const run = () => {
			remaining = Math.max(0, initialMs - (Date.now() - start));
			if (remaining > 0) {
				frame = requestAnimationFrame(run);
			}
		};

		frame = requestAnimationFrame(run);

		return () => {
			cancelAnimationFrame(frame);
		};
	});
</script>

<TimeDisplay units={[minute, second]} />
