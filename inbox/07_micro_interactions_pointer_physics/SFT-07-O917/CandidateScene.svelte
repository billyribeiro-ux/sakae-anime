<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const choices=['Rose','Honey','Cocoa'];
  const tone=(i:number)=>['#fa7b9c','#ffc04a','#7a3323'][i];
  let selected=$state(1);
  let pieces=$state([0,1,2,2,0,1]);
  function mix(){pieces=pieces.map((k,i)=>(k+1+i%2)%3)}
</script>

<main>
  <article>
    <header><span>Taiyaki</span><h1>Lucky Fish</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Lucky Fish" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="rotate(-3 300 260)">
<rect x="20" y="47" width="560" height="426" rx="32" fill="#ab412e"/>
<rect x="34" y="61" width="532" height="398" rx="21" stroke="#ffe7a0" stroke-width="3" stroke-dasharray="3 7"/>
{#each pieces as k,i(i)}
<g transform="translate({128+i%3*172} {166+Math.floor(i/3)*184})">
<circle r="81" fill="#2e091a60" stroke="#ffe7a066" stroke-width="6" stroke-dasharray="2 6"/>
{#key k}<g class="drop"><path d="M-50 0 -79 -38 -71 0 -79 35Z" fill="#b96736"/><ellipse rx="68" ry="47" fill="#dd8e49" stroke="#8a3b17" stroke-width="5"/><path d="M-48 0H16" stroke={tone(k)} stroke-width="52" stroke-dasharray="8 12"/><circle cx="42" cy="-7" r="9" fill="#501e17"/><path d="M33 16q9 10 19 -2" stroke="#501e17" stroke-width="5"/></g>{/key}</g>
{/each}</g>
      </svg>
    </figure>
    <aside>
<span>Choose filling</span>
<nav>{#each choices as flavor,i(i)}<button aria-pressed={selected===i} onclick={()=>selected=i}>{flavor}</button>{/each}</nav>
<strong>Set a pocket</strong>
<div>{#each pieces as k,j(j)}<button onclick={()=>pieces[j]=selected}>{j+1} · {choices[k]}</button>{/each}</div>
<button class="go" onclick={mix}>New assortment</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d2d9d2;--ink:#131b1d;--key:#164351;--on:#f2f2e6;--wash:#c84e32;--alt:#f1eed1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.3fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 100% 10%,var(--tint),transparent 70%),var(--paper)}header{text-align:right}aside{border-left:4px solid var(--key);padding-left:1em}figure{border:1px solid var(--line);border-radius:2px 36%}button{border-radius:1.8em 4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}div button{padding:.45em .2em;font-size:14px}.drop{animation:drop .44s cubic-bezier(.2,.8,.2,1.3)}@keyframes drop{from{transform:scale(.2) rotate(36deg)}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
