<script lang="ts">
  import '@fontsource-variable/archivo';
  const lanes = ["Demo", "Mix", "Master"];
  let cards = $state([{"name": "Signal", "id": 0, "stage": 1}, {"name": "Raft", "id": 1, "stage": 0}, {"name": "Rally", "id": 2, "stage": 2}, {"name": "Wild", "id": 3, "stage": 1}, {"name": "Mint", "id": 4, "stage": 0}, {"name": "Path", "id": 5, "stage": 2}]);
  let past = $state<{id:number;lane:number}[]>([]);
  function move(id:number, lane:number) {
    if (!Number.isInteger(id)||!cards[id]||lane<0||lane>=lanes.length||lane===cards[id].stage) return;
    past.push({id,lane:cards[id].stage});
    cards[id].stage=lane;
  }
  function undo() {
    const item = past.pop();
    if (item) cards[item.id].stage=item.lane;
  }
</script>

<main>
  <header><b>◩ Overture Lab</b><small>Track board</small></header>
  <nav><h1>Mix board</h1><button class="action" disabled={!past.length} onclick={undo}>Undo</button></nav>
  <div class="board">
    {#each lanes as lane,k (lane)}
      <section aria-label={lane} ondragover={(event)=>event.preventDefault()} ondrop={(event)=>{
        event.preventDefault();
        const data=event.dataTransfer?.getData('application/x-Track'.toLowerCase());
        if (data) move(Number(data),k);
      }}>
        <h2>{lane} / {cards.filter(c=>c.stage===k).length}</h2>
        {#each cards.filter(c=>c.stage===k) as card (card.id)}
          <article draggable="true" ondragstart={(event)=>event.dataTransfer?.setData('application/x-Track'.toLowerCase(),String(card.id))} style:animation-delay={card.id*83+'ms'}>
            <b>{card.name}</b>
            <button disabled={k===0} aria-label={'Move '+card.name+' back'} onclick={()=>move(card.id,k-1)}>←</button>
            <button disabled={k===2} aria-label={'Advance '+card.name} onclick={()=>move(card.id,k+1)}>→</button>
          </article>
        {/each}
      </section>
    {/each}
  </div>
</main>

<style>
  main {
    --paper:#1a1919; --ink:#f6f4ec; --key:#eef654; --on:#1a1616; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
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
  .action {color:var(--on);background:var(--key);border-color:transparent}
  h2 {margin:0}

  @keyframes arrive {from {transform:translateY(16px);opacity:.45}}
  @media (min-width:768px){main {padding-inline:6vw}}

  nav {display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem}
  .board {display:grid;gap:1rem;align-items:stretch}
  section {padding:.7rem;background:var(--soft)}
  h2 {font-size:1em;border-bottom:1px solid var(--line);padding-bottom:.5rem}
  article {display:flex;align-items:center;gap:.3rem;padding:.48rem;background:var(--paper);cursor:grab;margin-top:.6rem;animation:arrive .82s ease-out backwards}
  article b {margin-right:auto;font-size:1.15em;letter-spacing:-.03em}
  article button {padding:0}
  button:disabled {opacity:.45;cursor:default}
  @media(min-width:900px){.board{grid-template-columns:repeat(3,1fr)}section{min-height:40dvh;padding:1.6vw}article{min-height:105px}}
  section{border-top:8px solid var(--key)}article {border:2px solid var(--ink);text-transform:uppercase}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
