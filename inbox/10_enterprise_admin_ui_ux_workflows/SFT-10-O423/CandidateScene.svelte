<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {flip} from 'svelte/animate';
  const original = [{"key": "Rinse", "value": 12}, {"key": "Slice", "value": 21}, {"key": "Simmer", "value": 14}, {"key": "Sear", "value": 7}, {"key": "Plate", "value": 16}];
  let jobs = $state(original.map(row=>({...row})));
  const sum = $derived(jobs.reduce((t,x)=>t+x.value,0));
  function move(i:number, step:number) {
    const copy = jobs.slice();
    copy.splice(i+step,0,...copy.splice(i,1));
    jobs = copy;
  }
</script>

<main>
  <header><b>◩ Olio Foods</b><small>Sequence</small></header>
  <section>
    <h1>Prep flow</h1><button class="action" onclick={()=>jobs=original.map(row=>({...row}))}>Reset</button>
  </section>
  <ol>
    {#each jobs as job,k (job.key)}
      <li animate:flip={{duration:()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:530}}>
        <div style:animation-delay={85*k+'ms'}>
          <svg viewBox="0 0 200 125">{#each Array(k+3) as _,j (j)}<ellipse cx="100" cy="62" rx="48" ry="21" transform={'rotate('+j*42+' 100 62)'} fill="none" stroke="var(--key)" stroke-width="5"/>{/each}</svg>
          <label>{job.key}
            <input aria-label={job.key+' min'} type="range" min="1" max="30" bind:value={job.value}/>{job.value} min
          </label>
          <aside>
            <button disabled={k===0} aria-label={'Earlier '+job.key} onclick={()=>move(k,-1)}>←</button>
            <button disabled={k===jobs.length-1} aria-label={'Later '+job.key} onclick={()=>move(k,1)}>→</button>
          </aside>
        </div>
      </li>
    {/each}
  </ol>
  <footer aria-live="polite">Total　<b>{sum} min</b></footer>
</main>

<style>
  main {
    --paper:#102f29; --ink:#f4f0cb; --key:#c7e66d; --on:#203125; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main {padding:clamp(18px,4vw,68px);display:grid;align-content:center;gap:clamp(20px,4vh,42px)}
  header {display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:1.2rem}
  header b {font:700 1.1rem system-ui;letter-spacing:-.045em}
  small {font:600 .72rem/1.3 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  .action {color:var(--on);background:var(--key);border-color:transparent}

  @keyframes arrive {from {transform:translateY(16px);opacity:.45}}
  @media (min-width:768px){main {padding-inline:6vw}}

  ol {display:grid;gap:.5rem;list-style:none;margin:0;padding:0}
  li div {display:grid;grid-template-columns:1fr 1.45fr auto;align-items:center;background:var(--soft);padding:.55rem;gap:.5rem;animation:arrive .82s ease backwards}
  svg {width:100%}
  label {display:grid;min-width:0;font-weight:bold}
  input {height:44px;margin:0;min-width:0;width:100%;accent-color:var(--key)}
  aside,section {display:flex;gap:.25rem;align-items:center;justify-content:space-between;flex-wrap:wrap}
  aside button {padding:0;flex:1}
  button:disabled {opacity:.32;cursor:default}
  footer {font-size:1.45em;text-align:right}
  @media(min-width:768px){ol {grid-template-columns:repeat(5,1fr)}li div{grid-template-columns:1fr;padding:1.2vw;gap:2vw}}
  li div{border-radius:1.1rem}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#f6eace;--ink:#19352f;--key:#154634;--on:#fff3d6;--paper:#f6eace;--soft:#cad7af;color:var(--ink)}
li:nth-child(odd) div{background:#ea9a5f}
li div{border-radius:3em;padding:1em}
button{border-radius:99px;border-color:#19352f}
h1{font-style:italic}
@media(min-width:768px){ol {grid-template-columns:repeat(3,1fr)}li div{grid-template-columns:1fr 1fr;gap:8px}aside{grid-column:1/-1}}
</style>
