<script lang="ts">
  import '@fontsource-variable/newsreader';
  const parts=[["Cap", 309, 112, "A curved roof with pale spots."], ["Gills", 417, 223, "Fine radial lines beneath the edge."], ["Stalk", 286, 370, "The stem broadens at its foot."]] as const;
  let cursor=$state(0), open=$state(true);
  let item=$derived(parts[cursor]);
  function turn(i:number){cursor=(i+parts.length)%parts.length}
</script>

<main>
<article>
<header><small>Specimen　/　24</small><h1>Toadstool</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Toadstool">
<g stroke-width="4"><path d="M252 214L211 424Q300 475 389 424L343 214Z" fill="var(--wash)"/>
<ellipse cx="300" cy="209" rx="223" ry="62" fill="var(--soft)"/>
{#each Array(18) as _,i (i)}
<path d="M300 192L{94+i*24} {227+34*Math.sin(i/17*3.14)}"/>
{/each}<path d="M68 215Q300 -107 532 215Q300 163 68 215Z" fill="var(--key)"/>
<circle cx="225" cy="129" r="27" fill="var(--on)"/><circle cx="359" cy="144" r="18" fill="var(--on)"/></g>
<path d="M{item[1]} {item[2]}L{item[1]>300?530:70} 32" stroke-width="3" stroke-dasharray="6 5"/>
<circle cx={item[1]} cy={item[2]} r="31" stroke-width="4" stroke="var(--paper)"/>
<circle cx={item[1]} cy={item[2]} r="35" stroke-width="3" stroke="currentColor"/>
<text x={item[1]>300?551:48} y="37" fill="currentColor">{cursor+1}</text>
{#if open}<circle cx={item[1]} cy={item[2]} r="7" fill="var(--paper)"/>{/if}
</svg>
<figcaption>Fruiting body</figcaption>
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
    --paper:#eee7d9; --ink:#242f2f; --key:#185a5a; --on:#fff6d6; --wash:#cf9966; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "f" "c";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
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
  @media(min-width:870px){article{grid-template-areas:"f h" "f c";grid-template-columns:1.7fr minmax(300px,1fr)}}
  article{padding:clamp(16px,2.8vw,42px);border:1px solid var(--line);box-shadow:0 18px 36px #0002}figure{background:radial-gradient(circle,var(--soft) 61%,transparent 61.2%)}h1{color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  nav{align-items:center;gap:24px}nav button{font-size:21px}strong{font:500 clamp(25px,3vw,44px) Georgia}section>button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
