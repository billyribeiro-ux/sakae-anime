<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const labels = ["Overland", "Riverside", "Dustland", "Badlands", "Longing"];
  const initial = [31, 22, 37, 13, 19];
  let saved = $state([...initial]);
  let loads = $state([...initial]);
  let active = $state(0);
  const total = $derived(loads.reduce((a,b)=>a+b,0));
  const dirty = $derived(loads.some((n,j)=>n!==saved[j]));
</script>

<main>
  <header><b>◩ Haze House</b><small>Reel length</small></header>
  <h1>Screening</h1>
  <article>
  <form onsubmit={(event)=>{event.preventDefault(); saved=[...loads]}}>
    {#each loads as n,j (j)}
      <label>{labels[j]}
        <input type="range" min="0" max={Math.min(50,n+160-total)} value={n} onfocus={()=>active=j} oninput={(event)=>{active=j; loads[j]=event.currentTarget.valueAsNumber}}/>
        <b>{n}</b>
      </label>
    {/each}
    <footer>
      <button type="button" onclick={()=>loads=[...saved]}>Revert</button>
      <button class="action" disabled={!dirty}>Save plan</button>
      <p aria-live="polite">{dirty?'Draft':'Saved locally'}</p>
    </footer>
  </form>
  <section>
    <div class="spools">
      {#each loads as n,j (j)}<i style:height={n*2+'%'} class={{selected:j===active}}>{n}</i>{/each}
    </div>
    <h2>{total} / 160 m</h2>
    <small>{160-total} m remaining</small>
  </section>
  </article>
</main>

<style>
  main {
    --paper:#061a21; --ink:#f8eed2; --key:#f48a52; --on:#190e0e; --wash:#233e4b; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  h2,p {margin:0}

  @keyframes arrive {from {transform:translateY(16px);opacity:.45}}
  @media (min-width:768px){main {padding-inline:6vw}}

  article {display:grid;align-items:center;gap:24px}
  section {background:var(--soft);padding:1rem;text-align:center}
  h2 {letter-spacing:-.055em;font-size:clamp(2rem,4vw,4.2rem)}
  label {border-bottom:1px solid var(--line);display:grid;align-items:center;grid-template-columns:6.7em 1fr 2em;gap:.75rem;min-height:55px}
  input {accent-color:var(--key);width:100%;margin:0;min-width:0;height:46px}
  footer {margin-top:1rem;display:flex;gap:.6rem;flex-wrap:wrap;align-items:center}
  button:disabled {opacity:.65;cursor:default}
  @media (min-width:768px){article {gap:6vw;grid-template-columns:1fr 1fr}label {min-height:74px}}
  .spools {height:clamp(150px,35dvh,385px);display:flex;align-items:end;justify-content:center;gap:4%}
  i {font-style:normal;background:var(--ink);color:var(--paper);width:15%;display:grid;place-items:center;animation:arrive 1.1s both}
  .selected {background:var(--key);color:var(--on)}
  i {background:repeating-linear-gradient(to bottom,var(--ink) 0 9px,var(--wash) 9px 11px);font-weight:750}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
form{padding:1.4rem;background:#ffd8a5;color:#21141b}
label {border-color:#a6775d}
input{accent-color:#55291c}
button{border-color:#603122}
section{background:#061a21}
.spools{transform:skew(-10deg);height:clamp(175px,37dvh,390px)}
h1{font-size:clamp(3.5rem,8vw,8rem);font-style:italic}
@media(min-width:768px){section{grid-row:1;grid-column:1}}
</style>
