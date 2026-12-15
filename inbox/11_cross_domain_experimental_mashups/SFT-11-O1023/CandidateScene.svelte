<script lang="ts">
  import '@fontsource-variable/fraunces';
  const options=["Plum", "Lemon", "Lime"];
  let chosen=$state(0);
  let mix=$state([1,0,2,2,1,0]);
</script>

<main>
  <article>
    <header><span>Edible planets</span><h1>Night Picnic</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Night Picnic" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="translate(300 268)">{#each mix as k,i(i)}<g transform="rotate({i*60}) translate(0 -162)"><circle r={52+k*9} fill={['#773568','#e8b445','#85a535'][k]}/><ellipse rx="82" ry="24" transform="rotate(-21)" stroke="#64422a" stroke-width="4"/><path d="M0 -42Q-20 -99 33 -87Q51 -58 0 -42" fill="#256248"/></g>{/each}<circle r="65" fill="#faa744"/></g>
      </svg>
    </figure>
    <aside>
<nav>{#each options as material,i(i)}<button aria-pressed={chosen===i} onclick={()=>chosen=i}>{material}</button>{/each}</nav>
<span>Set planet</span>
<div>{#each mix as value,i(i)}<button onclick={()=>mix[i]=chosen}>{i+1} · {options[value]}</button>{/each}</div>
<nav><button class="go" onclick={()=>mix.reverse()}>Reverse</button><button onclick={()=>mix=[1,0,2,2,1,0]}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.64fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:1px solid;padding-bottom:1em}h1{font-style:italic}aside{padding-top:8px}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}div button{padding:0 .12em;font-size:14px}svg :global(*){transition:fill .46s,stroke .46s,transform .55s cubic-bezier(.3,.95,.23,1.23)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
