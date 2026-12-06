<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		children,
	}: {
		children: Snippet;
	} = $props();
</script>

<div class="bg-alt rounded-lg shadow-md p-5">
	{@render children()}
</div>
