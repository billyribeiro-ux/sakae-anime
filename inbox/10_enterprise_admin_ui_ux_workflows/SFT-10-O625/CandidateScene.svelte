<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const parts=[["Petal", 290, 95, "One of five broad lobes."], ["Anther", 300, 175, "An oval held on a slender line."], ["Center", 300, 250, "Notice where the spokes converge."]] as const;
  let cursor=$state(0), open=$state(true);
  let item=$derived(parts[cursor]);
  function turn(i:number){cursor=(i+parts.length)%parts.length}
</script>

<main>
<article>
<header><small>Specimen　/　25</small><h1>Pear flower</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Pear flower">
<path d="M148 490Q251 362 300 250Q458 92 593 37" stroke="#374122" stroke-width="14"/>
<path d="M172 439Q-4 367 50 116Q195 261 172 439Z M361 215Q360 84 572 78Q542 224 361 215Z M159 462Q347 339 525 447Q382 541 159 462Z" fill="#3f5d39" stroke-width="4"/>
<g stroke-width="4">{#each Array(5) as _,i (i)}
<path d="M300 250C125 25 460 -51 300 250Z" transform="rotate({i*72} 300 250)" fill="var(--wash)"/>
{/each}{#each Array(13) as _,i (i)}
<g transform="rotate({i*360/13} 300 250)"><path d="M300 250V175"/><ellipse cx="300" cy="175" rx="16" ry="8" fill="var(--light)"/></g>
{/each}<circle cx="300" cy="250" r="31" fill="var(--key)"/></g>
<path d="M{item[1]} {item[2]}L{item[1]>300?530:70} 32" stroke-width="3" stroke-dasharray="6 5"/>
<circle cx={item[1]} cy={item[2]} r="31" stroke-width="4" stroke="var(--paper)"/>
<circle cx={item[1]} cy={item[2]} r="35" stroke-width="3" stroke="currentColor"/>
<text x={item[1]>300?551:48} y="37" fill="currentColor">{cursor+1}</text>
{#if open}<circle cx={item[1]} cy={item[2]} r="7" fill="var(--paper)"/>{/if}
</svg>
<figcaption>Flower face</figcaption>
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
    --paper:#ede6fc; --ink:#2a1449; --key:#531fad; --wash:#bd80ef; --light:#fd7137;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"f" "h" "c";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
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
  @media(min-width:870px){article{grid-template-areas:"f h" "f c";grid-template-columns:1.75fr minmax(320px,1fr)}}
  header{text-align:right}small{color:var(--key)}figure{border:1px solid var(--line);border-radius:20px;box-shadow:0 4px 0 var(--line)}button{border-radius:6px}section{background:var(--soft);padding:20px;border-radius:20px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  nav{align-items:center;gap:24px}nav button{font-size:21px}strong{font:500 clamp(25px,3vw,44px) Georgia}section>button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
