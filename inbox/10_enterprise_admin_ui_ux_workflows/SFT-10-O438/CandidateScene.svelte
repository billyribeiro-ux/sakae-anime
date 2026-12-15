<script lang="ts">
  import '@fontsource-variable/newsreader';
  const lanes = ["Review", "Repair", "Display"];
  let cards = $state([{"name": "Ceramics", "id": 0, "stage": 2}, {"name": "Frames", "id": 1, "stage": 1}, {"name": "Studies", "id": 2, "stage": 0}, {"name": "Reliefs", "id": 3, "stage": 2}, {"name": "Tiles", "id": 4, "stage": 1}, {"name": "Hinges", "id": 5, "stage": 0}]);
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
  <header><b>◩ Folio East</b><small>Item board</small></header>
  <nav><h1>Restoration</h1><button class="action" disabled={!past.length} onclick={undo}>Undo</button></nav>
  <div class="board">
    {#each lanes as lane,k (lane)}
      <section aria-label={lane} ondragover={(event)=>event.preventDefault()} ondrop={(event)=>{
        event.preventDefault();
        const data=event.dataTransfer?.getData('application/x-Item'.toLowerCase());
        if (data) move(Number(data),k);
      }}>
        <h2>{lane} / {cards.filter(c=>c.stage===k).length}</h2>
        {#each cards.filter(c=>c.stage===k) as card (card.id)}
          <article draggable="true" ondragstart={(event)=>event.dataTransfer?.setData('application/x-Item'.toLowerCase(),String(card.id))} style:animation-delay={card.id*83+'ms'}>
            <svg viewBox="0 0 90 48" aria-hidden="true">
              <ellipse cx="44" cy="35" rx={21+card.id*3} ry="11" fill="#e6ac7b" />
              <path d={'M31 4H57V17Q'+(85+card.id)+' 36 50 39H38Q5 33 31 17Z'} fill="#fff4d1" />
              <path d={'M25 '+(22+k*4)+'H63'} fill="none" stroke="#ae7332" stroke-width="3" />
            </svg>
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
    --paper:#f3ead9; --ink:#342d28; --key:#82371b; --on:#fff8e5; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  article {border-left:5px solid var(--key);box-shadow:1px 3px 5px #0001}article b {font-family:"Newsreader Variable",serif;font-weight:540}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#f2e7d9;color:#4b2e23}
.board {display:flex;flex-direction:column;gap:.65em}
section{background:none;border-top:1px solid currentColor;display:flex;flex-wrap:wrap;gap:.5em;padding:.35em 0;align-items:center;min-height:0}
h2 {width:100%;border:0}
article{margin:0;background:#733f30;color:#fff8eb;border:0;padding:.55em;flex:1;min-width:min(225px,100%)}
article button{border-color:#ab746e}
h1{font-size:clamp(3.35rem,9vw,9rem);font-style:italic}
@media(min-width:768px){h2{width:22%;font-size:1.4em}section {min-height:15dvh}article {border-radius:0 3.5rem 3.5rem 0;padding:1.2em}}
  main{background:#122925;color:#ecede4;--line:#63706a;--key:#edbd8f;--on:#0a2625}
  article{background:transparent;color:#fbefd0;gap:.55rem;border-radius:0}
  article svg{width:24%;height:56px}
  article button{border:1px solid #998672;border-radius:50%}
  @media(max-width:767px){.board{gap:.2rem}article{padding:.21rem}article svg{width:27%}h1{font-size:3rem}nav{flex-wrap:nowrap}main{gap:1.3rem}}
</style>
