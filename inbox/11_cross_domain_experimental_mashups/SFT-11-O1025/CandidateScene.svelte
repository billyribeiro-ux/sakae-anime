<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const options=["Violet", "Mint", "Fire"];
  let chosen=$state(0);
  let mix=$state([1,0,2,2,1,0]);
</script>

<main>
  <article>
    <header><span>Chromatic pages</span><h1>Aurora Book</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Aurora Book" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each mix as k,i(i)}<g transform="rotate({i*28-70} 301 385)">
 <rect x="239" y={75-20*k} width="123" height={324+20*k} rx="12" fill={['#bc75ff','#6eeddb','#ff7846'][k]} stroke="var(--paper)" stroke-width="4"/>
 <path d="M265 90V300M279 90V300M297 90V300" stroke="#fff7" stroke-width="8"/>
 <circle cx="303" cy="380" r="18" fill="#ffdc81"/></g>{/each}
      </svg>
    </figure>
    <aside>
<nav>{#each options as material,i(i)}<button aria-pressed={chosen===i} onclick={()=>chosen=i}>{material}</button>{/each}</nav>
<span>Set leaf</span>
<div>{#each mix as value,i(i)}<button onclick={()=>mix[i]=chosen}>{i+1} · {options[value]}</button>{/each}</div>
<nav><button class="go" onclick={()=>mix.reverse()}>Reverse</button><button onclick={()=>mix=[1,0,2,2,1,0]}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#101335;--ink:#f2f2ff;--key:#99c2ff;--on:#091223;--wash:#5031c2;--alt:#fc74ac;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:repeating-linear-gradient(120deg,var(--paper) 0 24px,var(--tint) 24px 25px)}article{background:var(--paper);border:1px solid;padding:clamp(9px,2vw,25px)}button{box-shadow:2px 2px var(--ink)}h1{text-transform:uppercase}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}div button{padding:0 .12em;font-size:14px}svg :global(*){transition:fill .46s,stroke .46s,transform .55s cubic-bezier(.3,.95,.23,1.23)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
