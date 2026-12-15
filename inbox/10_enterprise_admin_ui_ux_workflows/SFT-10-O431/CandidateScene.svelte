<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const sessions = ["Friday", "Saturday", "Sunday"];
  const numbers = Array.from({length:32},(_,i)=>i+1);
  let period = $state(0);
  let reserved = $state(sessions.map((_,j)=>numbers.filter(n=>(n*3+j+2)%7<2)));
  let held = $state<number[]>([]);
  let message = $state('');
  function toggle(n:number) {
    message='';
    held = held.includes(n) ? held.filter(x=>x!==n) : [...held,n];
  }
  function book() {
    reserved[period].push(...held);
    message='Booked '+held.join(', ');
    held=[];
  }
</script>

<main>
  <header><b>◩ Orchard Film</b><small>Screen 2</small></header>
  <article>
    <h1>Matinée</h1>
    <nav aria-label="Session">
      {#each sessions as session,k (session)}
        <button aria-pressed={period===k} onclick={()=>{period=k;held=[];message=''}}>{session}</button>
      {/each}
    </nav>
  </article>
  <section aria-label="Choose a seat">
    {#each numbers as n (n)}
      <button aria-label={'seat '+n} aria-pressed={held.includes(n)} disabled={reserved[period].includes(n)}
        style:animation-delay={(n%8+Math.floor(n/8))*58+'ms'}
        onclick={()=>toggle(n)}>{n}</button>
    {/each}
  </section>
  <aside>
    <small>{numbers.length-reserved[period].length} open</small>
    <p aria-live="polite">{message||('seat selection · '+(held.join(', ')||'none'))}</p>
    <button class="action" onclick={book} disabled={!held.length}>Confirm {held.length}</button>
  </aside>
</main>

<style>
  main {
    --paper:#061a21; --ink:#f8eed2; --key:#f48a52; --on:#190e0e; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  button[aria-pressed=true],.action {color:var(--on);background:var(--key);border-color:transparent}
  p {margin:0}

  @keyframes arrive {from {transform:translateY(16px);opacity:.45}}
  @media (min-width:768px){main {padding-inline:6vw}}

  main {padding-inline:10px}
  article,aside,nav {display:flex;gap:.48rem;justify-content:space-between;flex-wrap:wrap;align-items:center}
  section {display:grid;grid-template-columns:repeat(8,1fr);gap:2px}
  section button {min-width:44px;min-height:48px;padding:0;font-size:1.1em;animation:arrive 1.05s ease backwards}
  button:disabled {background:var(--soft);color:var(--ink);opacity:.52;cursor:default;text-decoration:line-through}
  @media (min-width:768px){main {padding-inline:7vw}section {gap:1vw}section button {min-height:10dvh}}
  section button {border-radius:44% 44% 6% 6%;border-bottom:4px solid var(--key)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#2e0d15;--paper:#2e0d15;--soft:#512534;--key:#ffb770;--ink:#fff1c7;--line:#b16d5f}
h1 {font-size:clamp(4.6rem,10vw,10rem);font-family:Georgia,serif;font-style:italic;font-weight:400}
section{gap:7px;grid-template-columns:repeat(6,1fr)}
section::before{content:"Screen";grid-column:1/-1;text-align:center;letter-spacing:1em;text-transform:uppercase;font:500 .74em monospace;border-top:3px solid;padding:.6em 0;border-radius:50%;margin-bottom:1em}
section button {background:#582232;border-color:#7c4051;border-bottom:4px solid #cf7959}
section button:nth-child(2n+1){transform:translateY(5px)}
@media(min-width:768px){section {grid-template-columns:repeat(8,1fr);gap:1vw}}

</style>
