<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {flip} from 'svelte/animate';
  const original = [{"key": "Estuary", "value": 6}, {"key": "Valley", "value": 15}, {"key": "Quarry", "value": 8}, {"key": "Highland", "value": 17}, {"key": "Coda", "value": 10}];
  let jobs = $state(original.map(row=>({...row})));
  const sum = $derived(jobs.reduce((t,x)=>t+x.value,0));
  function move(i:number, step:number) {
    const copy = jobs.slice();
    copy.splice(i+step,0,...copy.splice(i,1));
    jobs = copy;
  }
</script>

<main>
  <header><b>◩ Canyon Crew</b><small>Sequence</small></header>
  <section>
    <h1>Shot list</h1><button class="action" onclick={()=>jobs=original.map(row=>({...row}))}>Reset</button>
  </section>
  <ol>
    {#each jobs as job,k (job.key)}
      <li animate:flip={{duration:()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:530}}>
        <div style:animation-delay={85*k+'ms'}>
          <svg viewBox="0 0 200 125"><circle cx={36+34*k} cy="45" r="29" fill="var(--key)"/><path d={'M0 88L'+(k*39)+' 35L200 119V125H0Z'} fill="var(--ink)"/></svg>
          <label>{job.key}
            <input aria-label={job.key+' sec'} type="range" min="1" max="30" bind:value={job.value}/>{job.value} sec
          </label>
          <aside>
            <button disabled={k===0} aria-label={'Earlier '+job.key} onclick={()=>move(k,-1)}>←</button>
            <button disabled={k===jobs.length-1} aria-label={'Later '+job.key} onclick={()=>move(k,1)}>→</button>
          </aside>
        </div>
      </li>
    {/each}
  </ol>
  <footer aria-live="polite">Total　<b>{sum} sec</b></footer>
</main>

<style>
  main {
    --paper:#211624; --ink:#f8e4da; --key:#fdbc63; --on:#2c111a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  li div{border-top:6px dotted var(--paper);border-bottom:6px dotted var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
