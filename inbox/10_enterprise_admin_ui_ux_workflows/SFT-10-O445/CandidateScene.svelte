<script lang="ts">
  import '@fontsource-variable/inter';
  const options = ["Smooth", "Vellum", "Metallic"];
  let step = $state(0);
  let kind = $state(1);
  let count = $state(9);
  const total = $derived(count*(19+kind*4));
  function next(){
    if (step===3) {step=0;kind=0;count=1}
    else step++;
  }
</script>

<main>
  <header><b>◩ Press West</b><small>Local estimates</small></header>
  <article>
    <figure>
      <svg viewBox="0 0 300 210" aria-hidden="true">
        {#each Array(25) as _,n (n)}
          <g style:animation-delay={n*43+'ms'}>
            <rect x={15+10*n} y="16" width={n%3+kind+3} height="176" fill={n%4?'var(--key)':'var(--ink)'}/>
          </g>
        {/each}
      </svg>
      <figcaption>{count} × {options[kind]}　/　${total}</figcaption>
    </figure>
    <section>
      <small>{step===3?'Estimate ready':'Step '+(step+1)+' of 3'}</small>
      <h1>Ticket stock</h1>
      {#if step===0}
        <nav aria-label="Select Cut">
          {#each options as name,k (name)}
            <button aria-pressed={k===kind} onclick={()=>kind=k}>{name}</button>
          {/each}
        </nav>
      {:else if step===1}
        <label>Sheets　{count}<input type="range" min="1" max="40" bind:value={count}/></label>
      {:else}
        <p aria-live="polite">{step===2?'Review':'Confirmed'} · {count} × ${19+4*kind} = ${total}</p>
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
    --paper:#f8f8f4; --ink:#07172b; --key:#1943b6; --on:#fff9e5; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  section{grid-row:1}h1{text-transform:uppercase}figure{background:var(--paper);border:3px solid var(--ink)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#ff702f;color:#191717;--ink:#191717;--key:#191717;--on:#fff4ca;--line:#191717}
figure {background:#fcf0d4;box-shadow:6px 6px #191717}
figcaption {font-family:monospace}
h1 {font-weight:920;letter-spacing:-.08em}
@media(min-width:900px){figure {transform:rotate(7deg)}}
</style>
