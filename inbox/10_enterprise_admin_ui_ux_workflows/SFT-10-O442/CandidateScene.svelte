<script lang="ts">
  import '@fontsource-variable/newsreader';
  const options = ["Folio", "Canvas", "Gicl\u00e9e"];
  let step = $state(0);
  let kind = $state(1);
  let count = $state(6);
  const total = $derived(count*(42+kind*4));
  function next(){
    if (step===3) {step=0;kind=0;count=1}
    else step++;
  }
</script>

<main>
  <header><b>◩ Ecru Studio</b><small>Local estimates</small></header>
  <article>
    <figure>
      <svg viewBox="0 0 300 210" aria-hidden="true">
        {#each Array(25) as _,n (n)}
          <g style:animation-delay={n*43+'ms'}>
            <rect width={280-n*9} height={190-n*6} x={10+n*4.5} y={10+n*3} fill={n%2?'var(--paper)':'var(--key)'} transform={'rotate('+(kind+1)*n+' 150 105)'}/>
          </g>
        {/each}
      </svg>
      <figcaption>{count} × {options[kind]}　/　${total}</figcaption>
    </figure>
    <section>
      <small>{step===3?'Estimate ready':'Step '+(step+1)+' of 3'}</small>
      <h1>Collection</h1>
      {#if step===0}
        <nav aria-label="Select Scale">
          {#each options as name,k (name)}
            <button aria-pressed={k===kind} onclick={()=>kind=k}>{name}</button>
          {/each}
        </nav>
      {:else if step===1}
        <label>Editions　{count}<input type="range" min="1" max="40" bind:value={count}/></label>
      {:else}
        <p aria-live="polite">{step===2?'Review':'Confirmed'} · {count} × ${42+4*kind} = ${total}</p>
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
    --paper:#fcf5eb; --ink:#2d2331; --key:#593367; --on:#fbf2dd; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  section {grid-row:1}h1 {font-style:italic}figure{background:transparent}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#342437;color:#fbebd9;--key:#f1ab9c;--ink:#fbebd9;--paper:#432347;--on:#20151f;--line:#8f7c92}
figure{border-radius:28px;background:#31122e}
svg {border-radius:50%}
@media(min-width:768px){figure{rotate:-7deg}}
</style>
