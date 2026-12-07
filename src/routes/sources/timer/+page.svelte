<script lang="ts">
	import { onMount } from 'svelte';
	import { SvelteDate } from 'svelte/reactivity';
	import TimeDisplay from '#components/TimeDisplay.svelte';

	const time = new SvelteDate();

	const hour = $derived(time.getHours());
	const minute = $derived(time.getMinutes());
	const second = $derived(time.getSeconds());
	const centisecond = $derived(Math.floor(time.getMilliseconds() / 10));

	onMount(() => {
		let frame: number;

		const run = () => {
			time.setTime(Date.now());
			frame = requestAnimationFrame(run);
		};

		frame = requestAnimationFrame(run);

		return () => {
			cancelAnimationFrame(frame);
		};
	});
</script>

<TimeDisplay units={[hour, minute, second, centisecond]} />
