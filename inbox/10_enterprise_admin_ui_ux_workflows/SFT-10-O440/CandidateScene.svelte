<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const lanes = ["Pending", "Running", "Done"];
  let cards = $state([{"name": "RT-07", "id": 0, "stage": 1}, {"name": "XL-56", "id": 1, "stage": 0}, {"name": "NC-11", "id": 2, "stage": 2}, {"name": "ZA-76", "id": 3, "stage": 1}, {"name": "YN-42", "id": 4, "stage": 0}, {"name": "PW-90", "id": 5, "stage": 2}]);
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
  <header><b>◩ Torus Space</b><small>Trial board</small></header>
  <nav><h1>Test runs</h1><button class="action" disabled={!past.length} onclick={undo}>Undo</button></nav>
  <div class="board">
    {#each lanes as lane,k (lane)}
      <section aria-label={lane} ondragover={(event)=>event.preventDefault()} ondrop={(event)=>{
        event.preventDefault();
        const data=event.dataTransfer?.getData('application/x-Trial'.toLowerCase());
        if (data) move(Number(data),k);
      }}>
        <h2>{lane} / {cards.filter(c=>c.stage===k).length}</h2>
        {#each cards.filter(c=>c.stage===k) as card (card.id)}
          <article draggable="true" ondragstart={(event)=>event.dataTransfer?.setData('application/x-Trial'.toLowerCase(),String(card.id))} style:animation-delay={card.id*83+'ms'}>
            <b>{card.name}</b>
            <svg viewBox="0 0 120 40" aria-hidden="true">
              {#each Array(30) as _,j (j)}
                <rect x={4*j} width="3" height={9+30*Math.abs(Math.sin(card.id+j*.42+k))} fill="currentColor"/>
              {/each}
            </svg>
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
    --paper:#e2e6df; --ink:#172535; --key:#14479a; --on:#eff8ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  section{border:1px dashed var(--line)}article {color:var(--key);font-family:monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
  main {background:linear-gradient(150deg,#dff4f1,#859baf);--ink:#041d33;--line:#68849c;--key:#12375a;--on:#f3fffd}
  nav {border-block:1px solid currentColor;padding-block:1rem}
  h1 {font-size:clamp(2.75rem,7vw,6rem);text-transform:uppercase;letter-spacing:-.05em}
  section {background:transparent;border:0}
  section:nth-child(2) {background:#0b3b66;--key:#ddf8ff;color:#fff}
  article {background:transparent;border:1px solid var(--line)}
  article svg {width:25%;height:40px}
  @media(min-width:768px){
    .board {display:flex;flex-direction:column}
    section {min-height:0;padding:1rem;display:flex;align-items:center;gap:.8rem;flex-wrap:wrap}
    article {margin:0;min-height:84px;flex:1 0 282px}
    h2 {width:20%;font-family:monospace;border-bottom:none}
  }
</style>
