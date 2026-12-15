<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const parts=[["Flipper", 238, 353, "A fin tucked along the side."], ["Flukes", 497, 212, "Two broad lobes at the tail."], ["Blow", 136, 123, "A forked spray above the back."]] as const;
  let cursor=$state(0), open=$state(true);
  let item=$derived(parts[cursor]);
  function turn(i:number){cursor=(i+parts.length)%parts.length}
</script>

<main>
<article>
<header><small>Specimen　/　26</small><h1>Gray whale</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Gray whale">
<g stroke-width="4"><path d="M50 246Q64 99 286 171Q405 219 448 241Q451 139 555 141L529 249L562 339Q473 349 448 269Q286 383 114 342Q29 320 50 246Z" fill="var(--wash)"/>
<path d="M185 292Q190 430 319 402L253 275" fill="var(--key)"/>
<path d="M49 277Q122 296 169 254M128 161Q150 106 90 93M128 161Q117 101 174 62" stroke-width="7"/>
<circle cx="144" cy="222" r="11" fill="currentColor"/></g>
<path d="M{item[1]} {item[2]}L{item[1]>300?530:70} 32" stroke-width="3" stroke-dasharray="6 5"/>
<circle cx={item[1]} cy={item[2]} r="31" stroke-width="4" stroke="var(--paper)"/>
<circle cx={item[1]} cy={item[2]} r="35" stroke-width="3" stroke="currentColor"/>
<text x={item[1]>300?551:48} y="37" fill="currentColor">{cursor+1}</text>
{#if open}<circle cx={item[1]} cy={item[2]} r="7" fill="var(--paper)"/>{/if}
</svg>
<figcaption>Marine silhouette</figcaption>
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
    --paper:#d2d9d2; --ink:#131b1d; --key:#164351; --on:#f2f2e6; --wash:#c84e32; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"f c" "f h";grid-template-columns:2fr minmax(300px,1fr)}}
  small{background:var(--key);color:var(--on);padding:6px}header{border-bottom:8px solid;padding-bottom:14px}figure{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:12px 12px}button{border-width:2px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  nav{align-items:center;gap:24px}nav button{font-size:21px}strong{font:500 clamp(25px,3vw,44px) Georgia}section>button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
