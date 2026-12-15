<script lang="ts">
  import '@fontsource-variable/archivo';
  const source = [{"label": "Downwind", "bucket": "Rock", "amount": 11}, {"label": "Bright", "bucket": "Pop", "amount": 18}, {"label": "Sparrow", "bucket": "Folk", "amount": 8}, {"label": "Echo", "bucket": "Rock", "amount": 15}, {"label": "Lookout", "bucket": "Pop", "amount": 5}, {"label": "Treble", "bucket": "Folk", "amount": 12}];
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
  <header><b>◩ Waxgate</b><small>Side B</small></header>
  <div class="sleeve">
    <h1>Mastering</h1>
    <div class="vinyl" aria-hidden="true"><b>{visible.length}</b></div>
  </div>
  <section>
    <nav aria-label="Filter">
      {#each ['All',...["Rock", "Pop", "Folk"]] as name (name)}
        <button aria-pressed={filter===name} onclick={()=>filter=name}>{name}</button>
      {/each}
    </nav>
    <table>
      <thead>
        <tr><th>Entry</th><th>Group</th><th aria-sort={asc?'ascending':'descending'}><button onclick={()=>asc=!asc}>min {asc?'↑':'↓'}</button></th></tr>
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
      <button class="action" disabled={!visible.length} onclick={apply}>Publish {visible.length}</button>
      <button disabled={!undo.length} onclick={back}>Undo</button>
      <p aria-live="polite">{rows.length} pending</p>
    </footer>
  </section>
</main>

<style>
  main {
    --paper:#2425ce; --ink:#fdf9dc; --key:#e4fb51; --on:#0f121a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  nav button {border:2px solid currentColor}section{border:2px solid var(--ink);padding:1rem} td{font-weight:800;text-transform:uppercase}@media (min-width:1200px){main {grid-template-columns:1fr 1.8fr;align-items:start}header{grid-column:1/-1}h1 {font-size:5.8vw}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
  .sleeve {display:grid;grid-template-columns:1fr auto;align-items:center;gap:1rem}
  .vinyl {background:repeating-radial-gradient(#171719 0 3px,#29292b 3px 5px);width:clamp(108px,31vw,394px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;transform:rotate(-22deg)}
  .vinyl b {width:43%;aspect-ratio:1;border-radius:50%;display:grid;place-content:center;color:#151423;background:#eff44c;font-size:clamp(1.8rem,6vw,6rem);font-weight:860;line-height:1}
  h1{font-size:clamp(2rem,7vw,5rem)}
  @media(max-width:740px){h1{font-size:8.8vw}.sleeve{gap:.4rem}}
  @media(min-width:1200px){.sleeve {grid-template-columns:1fr;gap:2.2rem}h1{font-size:5.4vw}}
</style>
