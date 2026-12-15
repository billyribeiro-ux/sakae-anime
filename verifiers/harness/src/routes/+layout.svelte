<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

{@render children()}

<style>
	:global(*, *::before, *::after) {
		box-sizing: border-box;
	}

	:global(html, body) {
		margin: 0;
		padding: 0;
		min-height: 100dvh;
		overflow-x: clip;
		background: oklch(14% 0.01 260);
		color: oklch(95% 0.01 90);
		font-family: system-ui, -apple-system, sans-serif;
	}
</style>
