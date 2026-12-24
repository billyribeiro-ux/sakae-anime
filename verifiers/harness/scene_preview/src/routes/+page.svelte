<script lang="ts">
  import { page } from '$app/state';
  import { asset } from '$app/paths';
  import type { Component } from 'svelte';

  type Scene = { id: string; brand: string; visual_world: string };
  const sceneFiles = import.meta.glob<Component>('../../../../../inbox/03_glsl_shaders_image_planes/SFT-03-O*/CandidateScene.svelte', { import: 'default' });
  const metadata = import.meta.glob<Scene>('../../../../../inbox/03_glsl_shaders_image_planes/SFT-03-O*/meta.json', {
    eager: true, import: 'default',
  });
  const entries = Object.values(metadata)
    .sort((a, b) => a.id.localeCompare(b.id));
  const verdicts = import.meta.glob<{ pass: boolean }>('../../../../../inbox/03_glsl_shaders_image_planes/SFT-03-O*/verdict.json', {
    eager: true, import: 'default',
  });
  const passed = Object.values(verdicts).filter((verdict) => verdict.pass).length;
  const frames = import.meta.glob<string>('../../../../../inbox/03_glsl_shaders_image_planes/SFT-03-O*/renders/*_{t600,t1500}.png', {
    eager: true, import: 'default', query: '?url',
  });
  const describe = (world: string) => world.replaceAll('_', ' ');
  const route = (id: string, view?: string | null) => '?scene=' + encodeURIComponent(id) +
    (view ? '&view=' + encodeURIComponent(view) : '');
  const desktop = (id: string) => frames['../../../../../inbox/03_glsl_shaders_image_planes/' + id + '/renders/enterprise_desktop_1440x900_t1500.png'];
  const mobile = (id: string) => frames['../../../../../inbox/03_glsl_shaders_image_planes/' + id + '/renders/mobile_390x844_t600.png'];

  let filter = $state('');
  const id = $derived(page.url.searchParams.get('scene'));
  const index = $derived(entries.findIndex((scene) => scene.id === id));
  const bare = $derived(page.url.searchParams.has('bare'));
  const view = $derived(page.url.searchParams.get('view'));
  const frame = $derived(view === 'phone' ? 'phone' : view === 'tablet' ? 'tablet' : null);
  const loadScene = $derived(id && sceneFiles['../../../../../inbox/03_glsl_shaders_image_planes/' + id + '/CandidateScene.svelte']);
  const filtered = $derived(entries.filter((scene) =>
    (scene.id + ' ' + scene.brand + ' ' + describe(scene.visual_world)).toLowerCase().includes(filter.trim().toLowerCase()),
  ));
</script>

<svelte:head><title>Fluid optics · Sakae-Anime scene review</title></svelte:head>

{#if id && index >= 0}
  {#if !bare}<nav aria-label="Scene navigation">
    <a href="/">All scenes</a>
    <span>{entries[index].id} · {entries[index].brand}</span>
    <div>
      <a href={route(id)} aria-current={frame === null ? 'page' : undefined}>Live</a>
      <a href={route(id, 'phone')} aria-current={frame === 'phone' ? 'page' : undefined}>Phone</a>
      <a href={route(id, 'tablet')} aria-current={frame === 'tablet' ? 'page' : undefined}>Tablet</a>
      {#if desktop(id)}<a href={desktop(id)} target="_blank" rel="noreferrer">Desktop PNG</a>{/if}
      {#if mobile(id)}<a href={mobile(id)} target="_blank" rel="noreferrer">Mobile PNG</a>{/if}
      {#if index > 0}<a href={route(entries[index - 1].id, frame)} aria-label="Previous scene">←</a>{/if}
      {#if index < entries.length - 1}<a href={route(entries[index + 1].id, frame)} aria-label="Next scene">→</a>{/if}
    </div>
  </nav>{/if}
  {#if !bare && frame}
    <div class="device">
      <iframe title={entries[index].brand + ' on ' + frame} class={frame}
        src={route(id) + '&bare=1'}></iframe>
    </div>
  {:else if loadScene}
    {#await loadScene()}
      <p class="status">Loading scene…</p>
    {:then Candidate}
      <Candidate />
    {:catch error}
      <p class="status" role="alert">{String(error)}</p>
    {/await}
  {/if}
{:else}
  <main>
    <header>
      <p>SAKAE-ANIME / GLSL SHADERS &amp; IMAGE PLANES</p>
      <h1>Fluid <em>optics.</em></h1>
      <label>Find a scene<input type="search" bind:value={filter} placeholder="Search by ID, brand or world" /></label>
    </header>
    <p class="count">{filter.trim() ? filtered.length + " matching scenes" : entries.length + " live previews"} · {passed} verifier passes</p>
    <ul>
      {#each filtered as scene (scene.id)}
        <li>
          <a href={route(scene.id)}>
            <img src={asset(`previews/${scene.id}.jpg`)} alt="" loading="lazy" width="512" height="320" />
            <span>{scene.id} <small>{verdicts['../../../../../inbox/03_glsl_shaders_image_planes/' + scene.id + '/verdict.json']?.pass ? 'Verifier passed' : 'Preview draft'}</small></span>
            <strong>{scene.brand}</strong>
            <span>{describe(scene.visual_world)}</span>
          </a>
        </li>
      {/each}
    </ul>
    {#if !filtered.length}<p>No scenes match this search.</p>{/if}
  </main>
{/if}

<style>
  :global(*) { box-sizing: border-box; }
  :global(html) { background: oklch(16% .019 187); color: oklch(95% .018 86); }
  :global(body) { margin: 0; font: 1rem/1.4 system-ui, sans-serif; }
  main { width: min(100%, 94rem); min-height: 100dvh; margin: auto; padding: clamp(1rem, 5vw, 5rem); }
  header { display: grid; gap: 1rem; border-bottom: 1px solid oklch(45% .03 176); padding-bottom: 2rem; }
  header p, .count { font: .76rem/1.5 ui-monospace, monospace; color: oklch(79% .07 163); }
  h1 { margin: 0; font: 400 clamp(4rem, 13vw, 11rem)/.85 Georgia, serif; letter-spacing: -.075em; }
  label { display: grid; gap: .4rem; width: min(100%, 24rem); font-size: .85rem; }
  input { width: 100%; min-height: 44px; font: inherit; color: inherit; background: oklch(23% .022 180); border: 1px solid oklch(55% .03 170); padding: .65rem .8rem; }
  ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: 1rem; padding: 0; list-style: none; }
  li a { display: grid; gap: .55rem; padding: 1rem; color: inherit; text-decoration: none; border: 1px solid oklch(40% .035 180); }
  li img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
  li span { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .5rem; font: .73rem/1.3 ui-monospace, monospace; color: oklch(81% .07 162); }
  small { font: inherit; }
  strong { font-size: 1.1rem; }
  nav { display: flex; align-items: center; flex-wrap: wrap; gap: 0 .8rem; padding-inline: .8rem; background: oklch(13% .02 183); font-size: .85rem; }
  nav > span { flex: 1; }
  nav div { display: flex; flex-wrap: wrap; gap: .65rem; }
  nav a { display: inline-grid; align-items: center; min-width: 44px; min-height: 44px; color: inherit; text-align: center; }
  nav a[aria-current] { color: oklch(86% .11 162); text-underline-offset: .25em; }
  .device { display: grid; justify-items: center; padding: 1.25rem 0; }
  .device iframe { display: block; max-width: 100%; border: 0; background: oklch(21% .018 185); }
  .phone { width: 390px; height: 844px; }
  .tablet { width: 768px; height: 1024px; }
  .status { padding: 1rem; }
  @media (hover: hover) and (pointer: fine) { li a:hover { border-color: oklch(79% .1 163); } }
  @media (min-width: 768px) { label { justify-self: end; } }
</style>
