<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const options=["Fan", "Gate", "Rail"];
  let chosen=$state(0);
  let mix=$state([1,0,2,2,1,0]);
</script>

<main>
  <article>
    <header><span>Circuit weaving</span><h1>Relay</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Relay" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each mix as k,i(i)}<g transform="translate({128+i%3*171} {145+228*Math.floor(i/3)})">
 <rect x="-73" y="-104" width="146" height="208" rx="28" fill={k===0?'#143b71':k===1?'#d04b28':'#21655a'}/>
 {#each Array(10) as _,j(j)}<path d="M{-53+11*j} 92Q{16*k*j-105} {38-11*j} {-53+11*j} -92" stroke="#fff9d7" stroke-width="3"/>{/each}</g>{/each}
      </svg>
    </figure>
    <aside>
<nav>{#each options as material,i(i)}<button aria-pressed={chosen===i} onclick={()=>chosen=i}>{material}</button>{/each}</nav>
<span>Set circuit</span>
<div>{#each mix as value,i(i)}<button onclick={()=>mix[i]=chosen}>{i+1} · {options[value]}</button>{/each}</div>
<nav><button class="go" onclick={()=>mix.reverse()}>Reverse</button><button onclick={()=>mix=[1,0,2,2,1,0]}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#e2e6df;--ink:#172535;--key:#14479a;--on:#eff8ff;--wash:#92a2a8;--alt:#e4591c;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.55fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;flex-direction:column-reverse;gap:1em}figure{border-radius:46% 46% 14px 14px;background:linear-gradient(25deg,var(--tint),transparent)}button{border-radius:2px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}div button{padding:0 .12em;font-size:14px}svg :global(*){transition:fill .46s,stroke .46s,transform .55s cubic-bezier(.3,.95,.23,1.23)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
