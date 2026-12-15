<script lang="ts">
	import CandidateScene from '#lib/candidate/CandidateScene.svelte';

	let mounted = $state(true);

	function handleMessage(event: MessageEvent) {
		if (event.data === 'verifier:unmount') {
			mounted = false;
		} else if (event.data === 'verifier:remount') {
			mounted = true;
		}
	}
</script>

<svelte:window onmessage={handleMessage} />

{#if mounted}
	<CandidateScene />
{:else}
	<main data-verifier-unmounted="true" aria-label="Unmounted probe stage"></main>
{/if}
