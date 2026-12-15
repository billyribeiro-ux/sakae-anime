<script lang="ts">
	import type { Component } from 'svelte';
	import GAP001 from '#lib/gap-scenes/GAP-001/CandidateScene.svelte';
	import GAP002 from '#lib/gap-scenes/GAP-002/CandidateScene.svelte';
	import GAP003 from '#lib/gap-scenes/GAP-003/CandidateScene.svelte';
	import GAP004 from '#lib/gap-scenes/GAP-004/CandidateScene.svelte';
	import GAP005 from '#lib/gap-scenes/GAP-005/CandidateScene.svelte';
	import GAP006 from '#lib/gap-scenes/GAP-006/CandidateScene.svelte';
	import GAP007 from '#lib/gap-scenes/GAP-007/CandidateScene.svelte';
	import GAP008 from '#lib/gap-scenes/GAP-008/CandidateScene.svelte';
	import GAP009 from '#lib/gap-scenes/GAP-009/CandidateScene.svelte';
	import GAP010 from '#lib/gap-scenes/GAP-010/CandidateScene.svelte';
	import GAP011 from '#lib/gap-scenes/GAP-011/CandidateScene.svelte';
	import GAP012 from '#lib/gap-scenes/GAP-012/CandidateScene.svelte';
	import GAP013 from '#lib/gap-scenes/GAP-013/CandidateScene.svelte';
	import GAP014 from '#lib/gap-scenes/GAP-014/CandidateScene.svelte';
	import GAP015 from '#lib/gap-scenes/GAP-015/CandidateScene.svelte';
	import GAP016 from '#lib/gap-scenes/GAP-016/CandidateScene.svelte';
	import GAP017 from '#lib/gap-scenes/GAP-017/CandidateScene.svelte';
	import GAP018 from '#lib/gap-scenes/GAP-018/CandidateScene.svelte';
	import GAP019 from '#lib/gap-scenes/GAP-019/CandidateScene.svelte';
	import GAP020 from '#lib/gap-scenes/GAP-020/CandidateScene.svelte';
	import GAP021 from '#lib/gap-scenes/GAP-021/CandidateScene.svelte';
	import GAP022 from '#lib/gap-scenes/GAP-022/CandidateScene.svelte';
	import GAP023 from '#lib/gap-scenes/GAP-023/CandidateScene.svelte';
	import GAP024 from '#lib/gap-scenes/GAP-024/CandidateScene.svelte';
	import GAP025 from '#lib/gap-scenes/GAP-025/CandidateScene.svelte';

	let { data }: { data: { id: string } } = $props();

	const scenes: Record<string, Component> = {
		'GAP-001': GAP001,
		'GAP-002': GAP002,
		'GAP-003': GAP003,
		'GAP-004': GAP004,
		'GAP-005': GAP005,
		'GAP-006': GAP006,
		'GAP-007': GAP007,
		'GAP-008': GAP008,
		'GAP-009': GAP009,
		'GAP-010': GAP010,
		'GAP-011': GAP011,
		'GAP-012': GAP012,
		'GAP-013': GAP013,
		'GAP-014': GAP014,
		'GAP-015': GAP015,
		'GAP-016': GAP016,
		'GAP-017': GAP017,
		'GAP-018': GAP018,
		'GAP-019': GAP019,
		'GAP-020': GAP020,
		'GAP-021': GAP021,
		'GAP-022': GAP022,
		'GAP-023': GAP023,
		'GAP-024': GAP024,
		'GAP-025': GAP025
	};

	const Scene = $derived(scenes[data.id]);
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
