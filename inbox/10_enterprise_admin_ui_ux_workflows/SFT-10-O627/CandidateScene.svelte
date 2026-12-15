<script lang="ts">
  import '@fontsource-variable/archivo';
  const parts=[["Awn", 186, 68, "A thin bristle extends past the cluster."], ["Spikelet", 354, 231, "Follow the overlapping pairs."], ["Leaf", 388, 384, "The blade points outward."]] as const;
  let cursor=$state(0), open=$state(true);
  let item=$derived(parts[cursor]);
  function turn(i:number){cursor=(i+parts.length)%parts.length}
</script>

<main>
<article>
<header><small>Specimen　/　27</small><h1>Wheat</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Wheat">
<g stroke-width="4"><path d="M300 472V48" stroke-width="9"/>{#each Array(6) as _,i (i)}
<path d="M300 {117+i*49}q-91 -2 -88 -78q88 12 88 78q91 -2 88 -78q-88 12 -88 78M212 {39+i*49}l-49 -38M388 {39+i*49}l49 -38" fill="var(--light)"/>
{/each}<path d="M300 437Q377 300 510 323L300 462Z" fill="var(--wash)"/></g>
<path d="M{item[1]} {item[2]}L{item[1]>300?530:70} 32" stroke-width="3" stroke-dasharray="6 5"/>
<circle cx={item[1]} cy={item[2]} r="31" stroke-width="4" stroke="var(--paper)"/>
<circle cx={item[1]} cy={item[2]} r="35" stroke-width="3" stroke="currentColor"/>
<text x={item[1]>300?551:48} y="37" fill="currentColor">{cursor+1}</text>
{#if open}<circle cx={item[1]} cy={item[2]} r="7" fill="var(--paper)"/>{/if}
</svg>
<figcaption>Grass spike</figcaption>
</figure>
<section>

<nav><button aria-label="Back" onclick={()=>turn(cursor-1)}>←</button><output>{cursor+1} / {parts.length}</output><button aria-label="Next" onclick={()=>turn(cursor+1)}>→</button></nav>
<strong>{open?item[0]:'Name this part'}</strong>
<p>{open?item[3]:'Use the ring as a clue.'}</p>
<button onclick={()=>open=!open}>{open?'Hide label':'Reveal label'}</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#1a1919; --ink:#f6f4ec; --key:#eef654; --wash:#5e51e1; --light:#f35a33;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "c" "f";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
  article>*{min-width:0}
  header{grid-area:h}
  small{font:650 clamp(11px,1.1vw,16px)/1.4 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1{font-size:clamp(38px,5vw,76px);margin-top:.18em}
  figure{grid-area:f;margin:0}
  figcaption{font:italic clamp(16px,1.6vw,26px)/1.3 Georgia;text-align:center;padding:10px}
  svg{display:block;width:100%;max-height:70dvh;animation:rise 1.35s cubic-bezier(.16,.7,.22,1) both}
  @keyframes rise{from{transform:translateY(21px) scale(.91);opacity:.1}}
  section{grid-area:c;display:grid;gap:14px}
  button{font-weight:600;transition:.2s;min-height:48px;padding:.5em .7em}
  button:active{transform:scale(.98)}
  @media(min-width:870px){article{grid-template-areas:"h c" "f f";grid-template-columns:1fr 1fr}}
  header{border-left:12px solid;padding-left:18px}article{gap:12px}svg{max-height:50dvh}figure{background:linear-gradient(90deg,var(--soft),var(--paper),var(--soft))}button{border-radius:8px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  nav{align-items:center;gap:24px}nav button{font-size:21px}strong{font:500 clamp(25px,3vw,44px) Georgia}section>button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
