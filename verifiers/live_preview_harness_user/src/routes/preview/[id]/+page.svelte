<script lang="ts">
	import type { Component } from 'svelte';
	import Q001 from '#lib/scenes/SFT-10-Q001.svelte';
	import Q002 from '#lib/scenes/SFT-10-Q002.svelte';
	import Q003 from '#lib/scenes/SFT-10-Q003.svelte';
	import Q004 from '#lib/scenes/SFT-10-Q004.svelte';
	import Q005 from '#lib/scenes/SFT-10-Q005.svelte';
	import Q006 from '#lib/scenes/SFT-10-Q006.svelte';
	import Q007 from '#lib/scenes/SFT-10-Q007.svelte';
	import Q008 from '#lib/scenes/SFT-10-Q008.svelte';
	import Q009 from '#lib/scenes/SFT-10-Q009.svelte';
	import Q010 from '#lib/scenes/SFT-10-Q010.svelte';
	import N001 from '#lib/scenes/SFT-02-N001.svelte';
	import N002 from '#lib/scenes/SFT-02-N002.svelte';
	import N003 from '#lib/scenes/SFT-02-N003.svelte';
	import N004 from '#lib/scenes/SFT-02-N004.svelte';
	import N005 from '#lib/scenes/SFT-02-N005.svelte';
	import N006 from '#lib/scenes/SFT-02-N006.svelte';
	import N007 from '#lib/scenes/SFT-02-N007.svelte';
	import N008 from '#lib/scenes/SFT-02-N008.svelte';
	import N009 from '#lib/scenes/SFT-02-N009.svelte';
	import N010 from '#lib/scenes/SFT-02-N010.svelte';
	import N011 from '#lib/scenes/SFT-02-N011.svelte';
	import N012 from '#lib/scenes/SFT-02-N012.svelte';
	import N013 from '#lib/scenes/SFT-02-N013.svelte';
	import N014 from '#lib/scenes/SFT-02-N014.svelte';
	import N015 from '#lib/scenes/SFT-02-N015.svelte';
	import N016 from '#lib/scenes/SFT-02-N016.svelte';
	import N017 from '#lib/scenes/SFT-02-N017.svelte';
	import N018 from '#lib/scenes/SFT-02-N018.svelte';
	import N019 from '#lib/scenes/SFT-02-N019.svelte';
	import N020 from '#lib/scenes/SFT-02-N020.svelte';
	import Q701 from '#lib/scenes/SFT-07-Q001.svelte';
	import Q702 from '#lib/scenes/SFT-07-Q002.svelte';
	import Q703 from '#lib/scenes/SFT-07-Q003.svelte';
	import Q704 from '#lib/scenes/SFT-07-Q004.svelte';
	import Q705 from '#lib/scenes/SFT-07-Q005.svelte';
	import Q706 from '#lib/scenes/SFT-07-Q006.svelte';
	import Q707 from '#lib/scenes/SFT-07-Q007.svelte';
	import Q708 from '#lib/scenes/SFT-07-Q008.svelte';
	import Q709 from '#lib/scenes/SFT-07-Q009.svelte';
	import Q710 from '#lib/scenes/SFT-07-Q010.svelte';
	import Q711 from '#lib/scenes/SFT-07-Q011.svelte';
	import Q712 from '#lib/scenes/SFT-07-Q012.svelte';
	import Q713 from '#lib/scenes/SFT-07-Q013.svelte';
	import Q714 from '#lib/scenes/SFT-07-Q014.svelte';
	import Q715 from '#lib/scenes/SFT-07-Q015.svelte';
	import Q716 from '#lib/scenes/SFT-07-Q016.svelte';

	let { data }: { data: { id: string } } = $props();

	const scenes: Record<string, Component> = {
		'SFT-10-Q001': Q001,
		'SFT-10-Q002': Q002,
		'SFT-10-Q003': Q003,
		'SFT-10-Q004': Q004,
		'SFT-10-Q005': Q005,
		'SFT-10-Q006': Q006,
		'SFT-10-Q007': Q007,
		'SFT-10-Q008': Q008,
		'SFT-10-Q009': Q009,
		'SFT-10-Q010': Q010,
		'SFT-02-N001': N001,
		'SFT-02-N002': N002,
		'SFT-02-N003': N003,
		'SFT-02-N004': N004,
		'SFT-02-N005': N005,
		'SFT-02-N006': N006,
		'SFT-02-N007': N007,
		'SFT-02-N008': N008,
		'SFT-02-N009': N009,
		'SFT-02-N010': N010,
		'SFT-02-N011': N011,
		'SFT-02-N012': N012,
		'SFT-02-N013': N013,
		'SFT-02-N014': N014,
		'SFT-02-N015': N015,
		'SFT-02-N016': N016,
		'SFT-02-N017': N017,
		'SFT-02-N018': N018,
		'SFT-02-N019': N019,
		'SFT-02-N020': N020,
		'SFT-07-Q001': Q701,
		'SFT-07-Q002': Q702,
		'SFT-07-Q003': Q703,
		'SFT-07-Q004': Q704,
		'SFT-07-Q005': Q705,
		'SFT-07-Q006': Q706,
		'SFT-07-Q007': Q707,
		'SFT-07-Q008': Q708,
		'SFT-07-Q009': Q709,
		'SFT-07-Q010': Q710,
		'SFT-07-Q011': Q711,
		'SFT-07-Q012': Q712,
		'SFT-07-Q013': Q713,
		'SFT-07-Q014': Q714,
		'SFT-07-Q015': Q715,
		'SFT-07-Q016': Q716
	};

	const Scene = $derived(scenes[data.id]);
</script>

{#if Scene}
	<Scene />
{:else}
	<main class="missing">
		<h1>Unknown scene</h1>
		<p>No scene registered for “{data.id}”. Open <a href="/gallery">the gallery</a>.</p>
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
