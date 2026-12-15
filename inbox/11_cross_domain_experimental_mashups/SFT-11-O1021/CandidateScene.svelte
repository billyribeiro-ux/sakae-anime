<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const options=["Tower", "Dome", "Flute"];
  let chosen=$state(0);
  let mix=$state([1,0,2,2,1,0]);
</script>

<main>
  <article>
    <header><span>Clockwork skyline</span><h1>Tower Clock</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Tower Clock" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each mix as k,i(i)}<g transform="translate({65+94*i} 446)">
 <rect x="-42" y={-180-87*k} width="84" height={180+87*k} fill={['#a86237','#dfb667','#696454'][k]}/>
 {#each Array(6+3*k) as _,j(j)}<path d="M-27 {-23-j*27}H27" stroke="#543418" stroke-width="13" stroke-dasharray="6 16"/>{/each}
 <circle cy={-180-87*k} r="45" fill="#fff4d1" stroke="#7d492b" stroke-width="6"/><path d="M0 19V-27M0 0H21" transform="translate(0 {-180-87*k}) rotate({30*(i+k)})" stroke="#9c2e24" stroke-width="5"/></g>{/each}
      </svg>
    </figure>
    <aside>
<nav>{#each options as material,i(i)}<button aria-pressed={chosen===i} onclick={()=>chosen=i}>{material}</button>{/each}</nav>
<span>Set module</span>
<div>{#each mix as value,i(i)}<button onclick={()=>mix[i]=chosen}>{i+1} · {options[value]}</button>{/each}</div>
<nav><button class="go" onclick={()=>mix.reverse()}>Reverse</button><button onclick={()=>mix=[1,0,2,2,1,0]}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d0cfbe;--ink:#222720;--key:#47412a;--on:#fff6de;--wash:#b39a48;--alt:#545750;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.35fr}header{align-self:end}aside{align-self:start}}
  main{background:linear-gradient(140deg,var(--paper) 56%,var(--tint) 56%)}h1{line-height:.94;text-transform:uppercase}button{border-radius:5px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}div button{padding:0 .12em;font-size:14px}svg :global(*){transition:fill .46s,stroke .46s,transform .55s cubic-bezier(.3,.95,.23,1.23)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
