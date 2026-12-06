<script lang="ts">
	import { tick } from 'svelte';
	import Badge from '#components/Badge.svelte';
	import Card from '#components/Card.svelte';
	import type { EventItem } from './events.remote';
	import { getEvents } from './events.remote';

	const events = await getEvents();

	let dialog: HTMLDialogElement;
	let focused = $state<EventItem>();

	async function focusImage(event: EventItem): Promise<void> {
		focused = event;
		// Render the image before opening so the dialog can focus its close button.
		await tick();
		dialog.showModal();
	}
</script>

<svelte:head>
	<title>Events | KB</title>
</svelte:head>

<section class="flex flex-col gap-4 mx-auto max-w-4xl py-4 p-2 lg:p-8">
	<ul class="flex flex-col gap-4 list-none">
		{#each events as event (event.name)}
			{const hasPerformers = $derived(
				event.performers && event.performers.length > 0,
			)}

			<li>
				<Card>
					<article class="flex flex-col gap-5 md:flex-row">
						<div class="w-full max-w-sm mx-auto shrink-0 md:w-64 md:mx-0">
							<button
								type="button"
								class="block w-full rounded-md cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2"
								aria-label="Enlarge {event.name} image"
								onclick={() => focusImage(event)}
							>
								<img
									src={event.image}
									alt={event.name}
									class="w-full rounded-md"
								/>
							</button>
						</div>

						<div class="flex flex-col gap-3 min-w-0">
							<header class="flex flex-col gap-1">
								<div class="flex flex-wrap items-center gap-x-3 gap-y-1">
									<h2 class="font-bold">{event.name}</h2>
									<Badge content={event.role.title} />
								</div>
								<p class="text-sm opacity-70">
									{event.date} · {event.location}
								</p>
							</header>

							{#if event.description}
								<p>{@html event.description}</p>
							{/if}

							{#if event.links.length > 0 || hasPerformers}
								<dl class="grid grid-cols-[5rem_1fr] gap-x-4 gap-y-2 text-sm">
									{#if event.links.length > 0}
										<dt class="opacity-70">Links</dt>
										<dd>
											<ul class="flex flex-wrap gap-x-4 gap-y-1 list-none">
												{#each event.links as link (link.url)}
													<li>
														<a
															href={link.url}
															class="anchor"
															target="_blank"
															rel="noopener noreferrer"
															>{link.label}</a
														>
													</li>
												{/each}
											</ul>
										</dd>
									{/if}

									{#if hasPerformers}
										<dt class="opacity-70">Performers</dt>
										<dd>
											<ul class="flex flex-wrap gap-x-4 gap-y-1 list-none">
												{#each event.performers as performer (performer.name)}
													<li>
														<a
															href={performer.url}
															class="anchor"
															target="_blank"
															rel="noopener noreferrer"
															>{performer.name}</a
														>
													</li>
												{/each}
											</ul>
										</dd>
									{/if}
								</dl>
							{/if}
						</div>
					</article>
				</Card>
			</li>
		{/each}
	</ul>
</section>

<dialog
	bind:this={dialog}
	class="h-dvh w-screen max-h-none max-w-none overscroll-contain bg-black/80"
	onclose={() => (focused = undefined)}
>
	{#if focused}
		<button
			type="button"
			class="flex size-full items-center justify-center p-4 cursor-zoom-out"
			aria-label="Close {focused.name} image"
			onclick={() => dialog.close()}
		>
			<img
				src={focused.image}
				alt={focused.name}
				class="max-h-full max-w-full rounded-md"
			/>
		</button>
	{/if}
</dialog>
