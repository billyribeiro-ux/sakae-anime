<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const lanes = ["Field", "Sorting", "Packed"];
  let cards = $state([{"name": "Plum", "id": 0, "stage": 0}, {"name": "Peach", "id": 1, "stage": 2}, {"name": "Pear", "id": 2, "stage": 1}, {"name": "Apple", "id": 3, "stage": 0}, {"name": "Grape", "id": 4, "stage": 2}, {"name": "Fig", "id": 5, "stage": 1}]);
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
  <header><b>◩ Kanda Dept</b><small>Crop board</small></header>
  <nav><h1>Harvest</h1><button class="action" disabled={!past.length} onclick={undo}>Undo</button></nav>
  <div class="board">
    {#each lanes as lane,k (lane)}
      <section aria-label={lane} ondragover={(event)=>event.preventDefault()} ondrop={(event)=>{
        event.preventDefault();
        const data=event.dataTransfer?.getData('application/x-Crop'.toLowerCase());
        if (data) move(Number(data),k);
      }}>
        <h2>{lane} / {cards.filter(c=>c.stage===k).length}</h2>
        {#each cards.filter(c=>c.stage===k) as card (card.id)}
          <article draggable="true" ondragstart={(event)=>event.dataTransfer?.setData('application/x-Crop'.toLowerCase(),String(card.id))} style:animation-delay={card.id*83+'ms'}>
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
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --on:#190f0a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  section {background:none;border:1px solid var(--line)}article{background:var(--soft);border-radius:50px;padding-inline:.8em}button{border-radius:50px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#e4e2c2;--paper:#e4e2c2;--ink:#243325;--soft:#c9cca7;--key:#983c1e}
section {border:0}
article{background:transparent;border-bottom:1px solid #777;border-radius:0}
article::before {content:"";background:#c95120;width:24px;height:29px;border-radius:50% 0;transform:rotate(63deg)}
section:nth-child(2) article::before{background:#376236}
section:nth-child(3) article::before{background:#726529}
h1 {font-size:clamp(4.4rem,10vw,10rem)}
@media(min-width:900px){section {border:1px solid #a9a989;border-radius:9rem 9rem 0 0;padding-top:5rem}h2{text-align:center}}
</style>
