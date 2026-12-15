<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const options = ["1080p", "2K", "4K"];
  let step = $state(0);
  let kind = $state(2);
  let count = $state(7);
  const total = $derived(count*(8+kind*4));
  function next(){
    if (step===3) {step=0;kind=0;count=1}
    else step++;
  }
</script>

<main>
  <header><b>◩ Cobalt Edit</b><small>Local estimates</small></header>
  <article>
    <figure>
      <svg viewBox="0 0 300 210" aria-hidden="true">
        {#each Array(25) as _,n (n)}
          <g style:animation-delay={n*43+'ms'}>
            <path d={'M15 '+(8*n)+'L'+(60+90*kind)+' '+(140-4*n)+'L285 '+(18+n*8)} stroke="var(--key)" stroke-width="3" fill="none"/>
          </g>
        {/each}
      </svg>
      <figcaption>{count} × {options[kind]}　/　${total}</figcaption>
    </figure>
    <section>
      <small>{step===3?'Estimate ready':'Step '+(step+1)+' of 3'}</small>
      <h1>Export</h1>
      {#if step===0}
        <nav aria-label="Select Frame">
          {#each options as name,k (name)}
            <button aria-pressed={k===kind} onclick={()=>kind=k}>{name}</button>
          {/each}
        </nav>
      {:else if step===1}
        <label>Clips　{count}<input type="range" min="1" max="40" bind:value={count}/></label>
      {:else}
        <p aria-live="polite">{step===2?'Review':'Confirmed'} · {count} × ${8+4*kind} = ${total}</p>
      {/if}
      <footer>
        {#if step>0&&step<3}<button onclick={()=>step--}>Back</button>{/if}
        <button class="action" onclick={next}>{['Continue','Review','Confirm estimate','New estimate'][step]} →</button>
      </footer>
    </section>
  </article>
</main>

<style>
  main {
    --paper:#e2e6df; --ink:#172535; --key:#14479a; --on:#eff8ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main {padding:clamp(18px,4vw,68px);display:grid;align-content:center;gap:clamp(20px,4vh,42px)}
  header {display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:1.2rem}
  header b {font:700 1.1rem system-ui;letter-spacing:-.045em}
  small {font:600 .72rem/1.3 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  button[aria-pressed=true],.action {color:var(--on);background:var(--key);border-color:transparent}
  p {margin:0}

  @keyframes arrive {from {transform:translateY(16px);opacity:.45}}
  @media (min-width:768px){main {padding-inline:6vw}}

  article,section {display:grid;gap:1.5rem}
  article {align-items:center}
  figure {margin:0;padding:1rem;background:var(--soft)}
  figcaption {font-size:1.2em;padding-top:1rem}
  svg {display:block;width:100%}
  g {animation:arrive 1.15s ease backwards}
  nav,footer {display:flex;gap:.4rem;flex-wrap:wrap}
  nav button {padding-inline:.68em}
  input {display:block;min-height:46px;width:100%;accent-color:var(--key)}
  @media(min-width:900px){article{grid-template-columns:1fr 1fr;gap:6vw}h1{font-size:6.1vw}}
  figure{background:none;border:1px dashed var(--key)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:linear-gradient(120deg,#121a3d,#0a4453);--ink:#e5f5fc;--key:#49fcef;--on:#082342;--line:#558ba1}
figure {padding:2em 1em;background:#072233}
g path{stroke:var(--key)}
h1 {font-size:clamp(3.8rem,8vw,9rem)}
nav{display:grid;grid-template-columns:repeat(3,1fr)}
@media(min-width:900px){article{display:flex;flex-direction:column;gap:1.8rem}section{grid-template-columns:1fr 1fr 1fr;align-items:center}
small{grid-column:1/-1}figure{width:100%}svg{height:37dvh}h1{font-size:5.1vw}}
</style>
