<script lang="ts">
	import type { Attachment } from 'svelte/attachments';

	const leakyLoop: Attachment<HTMLDivElement> = (el) => {
		let tick = 0;
		const loop = () => {
			tick += 0.05;
			el.style.transform = `translateX(${Math.sin(tick) * 24}px)`;
			// Intentionally leaky RAF (never cancelled on unmount) to verify the leak gate catches it
			window.requestAnimationFrame(loop);
		};
		window.requestAnimationFrame(loop);
	};
</script>

<main class="leaky-stage">
	<div class="box" {@attach leakyLoop}>Leaky RAF Fixture</div>
</main>

<style>
	.leaky-stage {
		min-height: 100dvh;
		display: grid;
		place-items: center;
	}

	.box {
		padding: 1rem 2rem;
		border: 1px solid oklch(80% 0.05 90);
	}
</style>
