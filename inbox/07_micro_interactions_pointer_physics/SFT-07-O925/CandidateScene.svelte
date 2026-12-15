<script lang="ts">
  import '@fontsource-variable/newsreader';
  let heat=$state(2);
  let faces=$state([2,0,0,0]);
  let face=$state(0);
</script>

<main>
  <article>
    <header><span>Marshmallow roast</span><h1>Toast Club</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Toast Club" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="rotate(21 300 225)"><path d="M-20 193H533" stroke="#854120" stroke-width="21"/><rect x="165" y="54" width="270" height="260" rx="75" fill="hsl(31 76% {96-faces[face]*13}%)" stroke="#a65f32" stroke-width="4"/>
{#each Array(faces[face]*17) as _,i(i)}<circle cx={198+i*91%194} cy={89+i*53%188} r={3+i%11} fill="#69231044"/>{/each}<path d="M208 133V245" stroke="#fff6" stroke-width="26"/></g>
{#each Array(7) as _,j(j)}<g transform="translate({89+j*70} 458)"><path d="M0 0Q-64 -22 0 {-44-heat*31-27*Math.sin(j*8)}Q64 -22 0 0" fill={j%2?'#ff6f34':'#ffae24'}/></g>{/each}
<path d="M46 476H554" stroke="#3d2121" stroke-width="31" stroke-dasharray="47 11"/>
      </svg>
    </figure>
    <aside>
<span>Side {face+1} / 4　·　Toast {faces[face]} / 5</span>
<label>Heat · {heat}<input type="range" min="1" max="3" bind:value={heat}/></label>
<nav><button class="go" disabled={faces[face]===5} onclick={()=>faces[face]=Math.min(5,faces[face]+heat)}>Roast</button><button onclick={()=>face=(face+1)%4}>Turn</button></nav>
<button onclick={()=>{faces=[0,0,0,0];face=0}}>New marshmallow</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f3ead9;--ink:#342d28;--key:#82371b;--on:#fff8e5;--wash:#a3ad8f;--alt:#c18961;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.5fr 1fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid;padding-block:16px}h1{letter-spacing:-.065em}figure{border:2px dashed var(--line);border-radius:36px}button{border-radius:2em}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}rect{transition:fill .6s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
