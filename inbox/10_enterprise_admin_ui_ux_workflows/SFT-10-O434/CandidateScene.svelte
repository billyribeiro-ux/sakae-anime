<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const sessions = ["Today", "Tomorrow", "Friday"];
  const numbers = Array.from({length:24},(_,i)=>i+1);
  let period = $state(0);
  let reserved = $state(sessions.map((_,j)=>numbers.filter(n=>(n*3+j+14)%7<2)));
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
  <header><b>◩ Loft Meridian</b><small>Floor 8</small></header>
  <article>
    <h1>Desk pass</h1>
    <nav aria-label="Session">
      {#each sessions as session,k (session)}
        <button aria-pressed={period===k} onclick={()=>{period=k;held=[];message=''}}>{session}</button>
      {/each}
    </nav>
  </article>
  <section aria-label="Choose a desk">
    {#each numbers as n (n)}
      <button aria-label={'desk '+n} aria-pressed={held.includes(n)} disabled={reserved[period].includes(n)}
        style:animation-delay={(n%6+Math.floor(n/6))*58+'ms'}
        onclick={()=>toggle(n)}>{n}</button>
    {/each}
  </section>
  <aside>
    <small>{numbers.length-reserved[period].length} open</small>
    <p aria-live="polite">{message||('desk selection · '+(held.join(', ')||'none'))}</p>
    <button class="action" onclick={book} disabled={!held.length}>Confirm {held.length}</button>
  </aside>
</main>

<style>
  main {
    --paper:#f2e6ce; --ink:#292725; --key:#7c471f; --on:#f6f1e0; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Rethink Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  section button:nth-child(3n+1){border-left:4px solid var(--key)} section {padding-block:1em;border-block:1px solid var(--line)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#dfc892;--ink:#22231d;--key:#253f43;--on:#f8edca}
aside{background:#253f43;color:#f8edca;--key:#f8edca;--on:#253f43;padding:1.1rem}
section{border:0;gap:10px;grid-template-columns:repeat(4,1fr)}
section button{background:#fff3d2;color:#27221b;border:0;border-radius:2px 28px 0 0;font-size:1.36em}
section button[aria-pressed=true]{background:#253f43;color:#fff3d2}
section button:disabled{background:#916f49;color:#241b11}
@media(min-width:850px){main{grid-template-columns:1fr 1.65fr}header,aside{grid-column:1/-1}article{display:grid;gap:2rem;align-content:center}section {grid-template-columns:repeat(6,1fr)}}
</style>
