<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const lanes = ["Shortlist", "Audition", "Booked"];
  let cards = $state([{"name": "Rosa", "id": 0, "stage": 0}, {"name": "Cole", "id": 1, "stage": 2}, {"name": "Jules", "id": 2, "stage": 1}, {"name": "Nico", "id": 3, "stage": 0}, {"name": "Sue", "id": 4, "stage": 2}, {"name": "Mori", "id": 5, "stage": 1}]);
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
  <header><b>◩ Lattice Set</b><small>Talent board</small></header>
  <nav><h1>Casting</h1><button class="action" disabled={!past.length} onclick={undo}>Undo</button></nav>
  <div class="board">
    {#each lanes as lane,k (lane)}
      <section aria-label={lane} ondragover={(event)=>event.preventDefault()} ondrop={(event)=>{
        event.preventDefault();
        const data=event.dataTransfer?.getData('application/x-Talent'.toLowerCase());
        if (data) move(Number(data),k);
      }}>
        <h2>{lane} / {cards.filter(c=>c.stage===k).length}</h2>
        {#each cards.filter(c=>c.stage===k) as card (card.id)}
          <article draggable="true" ondragstart={(event)=>event.dataTransfer?.setData('application/x-Talent'.toLowerCase(),String(card.id))} style:animation-delay={card.id*83+'ms'}>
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
    --paper:#dee3eb; --ink:#19223a; --key:#35386e; --on:#f3f7ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  section,article{border-radius:1.25em}article button{border-radius:50%}b::first-letter{color:var(--key)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#172536;--ink:#e4effa;--key:#d5ddf1;--on:#112036;color:#e4effa}
section{background:#263749}
article{background:#e1e8f3;color:#172536}
article::before {content:"";width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 53% 35%,#ffcc94 0 24%,transparent 25%),radial-gradient(ellipse at 55% 98%,#ffcc94 0 41%,#92505f 42%)}
article:nth-child(even)::before{filter:hue-rotate(120deg)}
h1 {font-family:Georgia,serif;font-weight:400;font-size:clamp(3.4rem,9vw,9rem)}
@media(min-width:900px){article{display:grid;grid-template-columns:1fr auto auto}article::before{grid-column:1/-1;width:88px;height:88px}}
</style>
