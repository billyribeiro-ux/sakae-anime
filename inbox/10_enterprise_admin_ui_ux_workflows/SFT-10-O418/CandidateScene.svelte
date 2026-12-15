<script lang="ts">
  import '@fontsource-variable/newsreader';
  const source = [{"label": "Len A.", "bucket": "View", "amount": 8}, {"label": "Ria P.", "bucket": "Suite", "amount": 15}, {"label": "Tom B.", "bucket": "Loft", "amount": 5}, {"label": "Inez J.", "bucket": "View", "amount": 12}, {"label": "Suki M.", "bucket": "Suite", "amount": 2}, {"label": "Dev R.", "bucket": "Loft", "amount": 9}];
  let rows = $state([...source]);
  let undo = $state<(typeof source)[]>([]);
  let filter = $state('All');
  let asc = $state(true);
  const visible = $derived(rows.filter(r=>filter==='All'||filter===r.bucket).sort((a,b)=>asc?a.amount-b.amount:b.amount-a.amount));
  function apply() {
    undo.push([...rows]);
    rows=rows.filter(row=>!visible.some(item=>item.label===row.label));
  }
  function back() {
    const last = undo.pop();
    if (last) rows=last;
  }
</script>

<main>
  <header><b>◩ Monte Rooms</b><small>Guest log</small></header>
  <h1>Arrivals</h1>
  <section>
    <nav aria-label="Filter">
      {#each ['All',...["Suite", "Loft", "View"]] as name (name)}
        <button aria-pressed={filter===name} onclick={()=>filter=name}>{name}</button>
      {/each}
    </nav>
    <table>
      <thead>
        <tr><th>Entry</th><th>Group</th><th aria-sort={asc?'ascending':'descending'}><button onclick={()=>asc=!asc}>nights {asc?'↑':'↓'}</button></th></tr>
      </thead>
      <tbody>
        {#each visible as row,k (row.label)}
          <tr style:animation-delay={k*95+'ms'}>
            <td>{row.label}</td><td>{row.bucket}</td><td>{row.amount}</td>
          </tr>
        {:else}
          <tr><td colspan="3">Nothing left in this view</td></tr>
        {/each}
      </tbody>
    </table>
    <footer>
      <button class="action" disabled={!visible.length} onclick={apply}>Check in {visible.length}</button>
      <button disabled={!undo.length} onclick={back}>Undo</button>
      <p aria-live="polite">{rows.length} pending</p>
    </footer>
  </section>
</main>

<style>
  main {
    --paper:#eee7d9; --ink:#242f2f; --key:#185a5a; --on:#fff6d6; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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

  nav,footer {display:flex;gap:.42rem;flex-wrap:wrap;align-items:center}
  footer {margin-top:1rem}
  button {padding:0 .76em}
  button:disabled {cursor:default;opacity:.6}
  section {min-height:495px}
  table {width:100%;border-collapse:collapse;margin-top:1rem}
  td,th {border-bottom:1px solid var(--line);text-align:left;height:clamp(46px,6dvh,68px);padding:0 .4em}
  th:last-child,td:last-child{text-align:right}
  tbody tr {animation:arrive .87s ease-out backwards}
  tr:nth-child(even){background:var(--soft)}nav button {border:0}h1{text-align:center}nav {justify-content:center}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{--paper:#241d1c;--soft:#4b3830;--ink:#fff0d7;--key:#d6ad77;--on:#211e1c;background:#251f1b;color:var(--ink);gap:1.05em}
h1{font-size:clamp(4rem,9vw,10rem);font-style:italic}
h1::before,h1::after{content:"✴";font-size:.37em;vertical-align:middle;color:var(--key)}
h1::before{margin-right:.9em}h1::after{margin-left:.9em}
footer {justify-content:center}
table{margin-top:1.5em}
th{text-transform:uppercase;font-size:.75em}
td:nth-child(2){font-style:italic}
@media(min-width:768px){section{margin:auto;width:min(100%,870px)}td:first-child{font:500 1.7em "Newsreader Variable",serif}}
main{background:#c5c9a6;color:#261f1b;--paper:#c5c9a6;--ink:#261f1b;--key:#2d3325;--on:#f8f1dc}
nav{display:flex;justify-content:center}
tr:nth-child(even){background:transparent}
td,th {border-color:#62694a}
td:first-child::before{content:"◈";color:#363e24;margin-right:.58em}
footer{background:#343c2e;color:#fff8e9;padding:1rem}
footer .action{background:#d5e6a0;color:#26281e}
@media(min-width:768px){section{display:grid;grid-template-columns:1fr 5fr;gap:1.5rem;max-width:1200px}nav {display:grid;align-content:center}footer{grid-column:1/-1}}

</style>
