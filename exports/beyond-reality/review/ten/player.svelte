<script lang="ts">
  import { page } from '$app/state';
  import { goto } from '$app/navigation';
  import { catalogue } from '#lib/catalogue';
  const key = $derived(page.url.searchParams.get('scene') ?? '');
  const index = $derived(catalogue.findIndex(entry => entry.id === key));
  const selected = $derived(catalogue[index]);

  const vol = $derived(key ? Number(page.url.searchParams.get('from') ?? 0) : Number(page.url.searchParams.get('volume') || 0));
  const home = $derived('/?volume=' + vol);
  function step(offset: number) {
    if(page.url.searchParams.get('list') === '1'){
      const saved = JSON.parse(sessionStorage.getItem('queue'+vol) || '[]') as string[];
      const here = saved.indexOf(key);
      if(here>=0 && saved.length===1)return;
      if(here>=0 && saved.length>1){
        const target=saved[(here + offset + saved.length)%saved.length];
        if(catalogue.some(r=>r.id===target)){
          void goto('/?scene='+target+'&list=1&from='+vol,{ replaceState:true });
          return;
        }
      }
    }
    const next = catalogue[(index + offset + catalogue.length) % catalogue.length];
    void goto('/?scene=' + next.id, { replaceState: true });
  }
  function keys(event: KeyboardEvent) {
    if (!selected || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey ||
        document.querySelector('dialog[open], [popover]:popover-open') ||
        (event.target instanceof Element && event.target.closest('input,select,textarea,[contenteditable],[role=slider]'))) return;
    if (event.key.startsWith("Arrow") && document.querySelector(".folio-press .issue,.folio-impression .issue")) return;
    if (event.key === 'Escape') void goto(home);
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  }
</script>
<svelte:head><title>{selected ? selected.title + ' · ' + key : 'Sakae Anime · All scenes'}</title></svelte:head>
<svelte:window onkeydown={keys}/>
{#if selected}
  {#key key}
  {#if 'n' in selected}
    {#await selected.load()}
      <div class="wait">Opening {selected.title}…</div>
    {:then scene}
      <div data-study={key}><scene.default index={selected.n}/></div>
    {:catch}
      <div class="wait">Couldn’t load {selected.title}. <a href={home}>Return to the gallery</a></div>
    {/await}
  {:else}
  {#await selected.load()}
    <div class="wait">Opening {selected.title}…</div>
  {:then scene}
    <div data-study={key}>
      <scene.default />
    </div>
  {:catch}
    <div class="wait">Couldn’t load {selected.title}. <a href={home}>Return to the gallery</a></div>
  {/await}
  {/if}
  {/key}
    <nav aria-label="Scene controls">
      <a href={home} aria-label="All scenes">▦</a>
      <button aria-label="Previous scene" onclick={() => step(-1)}>←</button>
      <button aria-label="Next scene" onclick={() => step(1)}>→</button>
    </nav>
{:else}
  <iframe src={'/gallery.html?volume='+vol + '&dept=' + Number(page.url.searchParams.get('dept')) + '&style=' + Number(page.url.searchParams.get('style')) + '&collection=' + encodeURIComponent(page.url.searchParams.get('collection') ?? '') + '&tech=' + encodeURIComponent(page.url.searchParams.get('tech') ?? '')} title="Scene gallery"></iframe>
{/if}
<style>
  [data-study] {display:contents}
  .wait {display:grid;place-content:center;min-height:100dvh;font:500 1rem system-ui}
  iframe {display:block;width:100%;height:100dvh;border:0}
  nav {position:fixed;z-index:99999;display:flex;bottom:0;left:50%;translate:-50% 0;background:#0e1118f2;color:#fff;border-radius:12px 12px 0 0;border:1px solid #fff4;border-bottom:0}
  nav :where(button,a){font:500 20px/1 system-ui;display:grid;place-content:center;min-height:44px;width:48px;background:none;border:0;text-decoration:none;color:inherit;cursor:pointer}
  nav :focus-visible{outline:2px solid #ff923f;outline-offset:-3px}
  @media (pointer:coarse){nav{position:relative;left:auto;translate:none;justify-content:center;border:none;border-radius:0;padding-bottom:env(safe-area-inset-bottom)}}
  @media (hover:hover) and (pointer:fine){
    nav:not(:hover,:focus-within){translate:-50% calc(100% - 7px);opacity:.5}
    nav :where(button,a):hover{color:#ff923f}
  }
  @media (prefers-reduced-motion:no-preference){nav{transition:translate .18s,opacity .18s}}
</style>

