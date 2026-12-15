<script lang="ts">
	import type { Component } from 'svelte';

	let { data }: { data: { id: string; Scene: Component | null } } = $props();

	const Scene = $derived(data.Scene);
</script>

{#if Scene}
	<Scene />
{:else}
	<main class="missing">
		<h1>Unknown GAP scene</h1>
		<p>No scene registered for "{data.id}". Open <a href="/gap-gallery">the GAP gallery</a>.</p>
	</main>
{/if}

<style>
	.missing {
		min-height: 100dvh;
		display: grid;
		place-content: center;
		gap: 0.5rem;
		text-align: center;
		padding: 1.5rem;
	}
	a {
		color: oklch(80% 0.11 205);
	}
</style>
