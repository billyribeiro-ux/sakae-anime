<script lang="ts">
  import '@fontsource-variable/inter';
  const source = [{"label": "Front page", "bucket": "Edit", "amount": 2}, {"label": "Foldout", "bucket": "Design", "amount": 9}, {"label": "Gallery", "bucket": "Photo", "amount": 16}, {"label": "Letters", "bucket": "Edit", "amount": 6}, {"label": "Masthead", "bucket": "Design", "amount": 13}, {"label": "Back page", "bucket": "Photo", "amount": 3}];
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
  <header><b>◩ Proof North</b><small>Issue 07</small></header>
  <h1>Page proofs</h1>
  <section>
    <nav aria-label="Filter">
      {#each ['All',...["Edit", "Design", "Photo"]] as name (name)}
        <button aria-pressed={filter===name} onclick={()=>filter=name}>{name}</button>
      {/each}
    </nav>
    <table>
      <thead>
        <tr><th>Entry</th><th>Group</th><th aria-sort={asc?'ascending':'descending'}><button onclick={()=>asc=!asc}>pp {asc?'↑':'↓'}</button></th></tr>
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
      <button class="action" disabled={!visible.length} onclick={apply}>Approve {visible.length}</button>
      <button disabled={!undo.length} onclick={back}>Undo</button>
      <p aria-live="polite">{rows.length} pending</p>
    </footer>
  </section>
</main>

<style>
  main {
    --paper:#f6f3ea; --ink:#171a21; --key:#c6361c; --on:#fff6e6; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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

  nav,footer {display:flex;gap:.42rem;flex-wrap:wrap;align-items:center}
  footer {margin-top:1rem}
  button {padding:0 .76em}
  button:disabled {cursor:default;opacity:.6}
  section {min-height:495px}
  table {width:100%;border-collapse:collapse;margin-top:1rem}
  td,th {border-bottom:1px solid var(--line);text-align:left;height:clamp(46px,6dvh,68px);padding:0 .4em}
  th:last-child,td:last-child{text-align:right}
  tbody tr {animation:arrive .87s ease-out backwards}
  h1{font-weight:920} td:first-child{font-weight:750}thead {background:var(--ink);color:var(--paper)}@media (min-width:1200px){main {grid-template-columns:1fr 1.8fr;align-items:start}header{grid-column:1/-1}h1 {font-size:5.8vw}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{--key:#ae270b;--on:#fff7eb;background:#ffcbb4;color:#191d26}
header{border-bottom:3px solid}
section{padding:clamp(.4rem,2vw,1.6rem);background:#fdf7eb}
h1{font-size:clamp(4.7rem,9vw,10rem);text-transform:uppercase;line-height:.84;max-width:5em;letter-spacing:-.08em}
th{background:#ac2c15}nav button{padding:.4em .6em}
td:first-child {width:44%}
@media(min-width:1200px){h1{font-size:8.3vw;transform:rotate(-9deg);margin-top:6rem}main{grid-template-columns:1fr 1.4fr}}
header {background:#201b21;color:#ffe9ce;padding:.72rem}
main{gap:2.1rem}
h1 {position:relative}
h1::after{content:"07";position:absolute;font-size:.48em;letter-spacing:-.1em;line-height:1;bottom:27%;right:-12%;padding:.35em;color:white;background:#be2c1b;transform:rotate(16deg);border-radius:50%}
@media(max-width:740px){h1{font-size:18vw;max-width:4em}}
@media(min-width:741px){h1{font-size:7.7vw;max-width:4em}}

  main{background:#ed3521;color:#131c23}
  header{background:#1a1615;color:#fffceb}
  section{background:#1a1615;color:#fffceb;--line:#8c8576;--key:#ef422c;--on:#fffceb}
  h1{color:#fff1bf}
  h1::after {background:#161817;right:-8%}
  @media(max-width:740px){
    h1{font-size:20vw;line-height:.91;letter-spacing:-.085em}
    section{padding:.7rem}td,th{height:46px}
    nav button{padding:.2em .55em}
  }
</style>
