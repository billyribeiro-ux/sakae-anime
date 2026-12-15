<script lang="ts">
 import Scene from '#lib/art/Scene.svelte';
 import { page } from '$app/state';
 let selected=$state<number|null>(null);
 const current=$derived(selected ?? Number(page.url.searchParams.get('i')||0));
 function switchStudy(e:MessageEvent) {
   if(e.source===window && e.data?.channel==='review' && Number.isInteger(e.data.index)) {
     window.scrollTo(0,0);
     selected=e.data.index;
   }
 }
</script>
<svelte:window onmessage={switchStudy}/>
{#key current}
 {#if current>=0}
  <div data-study={current}><Scene index={current}/></div>
 {:else}
  <div data-study="-1"></div>
 {/if}
{/key}
<style>
 div{display:contents}
</style>
