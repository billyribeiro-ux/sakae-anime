<script lang="ts">
  import '@fontsource-variable/inter';
  const sessions = ["10 am", "2 pm", "6 pm"];
  const numbers = Array.from({length:18},(_,i)=>i+1);
  let period = $state(0);
  let reserved = $state(sessions.map((_,j)=>numbers.filter(n=>(n*3+j+6)%7<2)));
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
  <header><b>◩ Type Bureau</b><small>Lab West</small></header>
  <article>
    <h1>Open studio</h1>
    <nav aria-label="Session">
      {#each sessions as session,k (session)}
        <button aria-pressed={period===k} onclick={()=>{period=k;held=[];message=''}}>{session}</button>
      {/each}
    </nav>
  </article>
  <section aria-label="Choose a bench">
    {#each numbers as n (n)}
      <button aria-label={'bench '+n} aria-pressed={held.includes(n)} disabled={reserved[period].includes(n)}
        style:animation-delay={(n%6+Math.floor(n/6))*58+'ms'}
        onclick={()=>toggle(n)}>{n}</button>
    {/each}
  </section>
  <aside>
    <small>{numbers.length-reserved[period].length} open</small>
    <p aria-live="polite">{message||('bench selection · '+(held.join(', ')||'none'))}</p>
    <button class="action" onclick={book} disabled={!held.length}>Confirm {held.length}</button>
  </aside>
</main>

<style>
  main {
    --paper:#f6f3ea; --ink:#171a21; --key:#c6361c; --on:#fff6e6; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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

  main {padding-inline:10px}
  article,aside,nav {display:flex;gap:.48rem;justify-content:space-between;flex-wrap:wrap;align-items:center}
  section {display:grid;grid-template-columns:repeat(6,1fr);gap:2px}
  section button {min-width:44px;min-height:48px;padding:0;font-size:1.1em;animation:arrive 1.05s ease backwards}
  button:disabled {background:var(--soft);color:var(--ink);opacity:.52;cursor:default;text-decoration:line-through}
  @media (min-width:768px){main {padding-inline:7vw}section {gap:1vw}section button {min-height:10dvh}}
  h1 {text-transform:uppercase}section button{border:2px solid currentColor;font-weight:800}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#202126;color:#faf9ed;--ink:#faf9ed;--paper:#202126;--line:#969595;--key:#ffca40;--on:#252627}
section{background:#ffc240;padding:20px;gap:7px;grid-template-columns:repeat(5,1fr)}
section button{border-color:#111;color:#181923;font-weight:900}
section button[aria-pressed=true]{background:#252627;color:#ffc240}
section button:disabled{background:#e87931;color:#221b17}
@media(min-width:768px){section{grid-template-columns:repeat(6,1fr);padding:3vw;transform:rotate(-2deg)}}

</style>
