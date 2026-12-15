<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const options=["Ink", "Sun", "Foam"];
  let chosen=$state(0);
  let mix=$state([1,0,2,2,1,0]);
</script>

<main>
  <article>
    <header><span>Painted sound</span><h1>River Score</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="River Score" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each mix as k,i(i)}<path d="M63 {78+i*73}Q147 {k*71+i*65} 230 {82+i*65}T410 {74+i*57}T553 {k*29+i*69+52}" stroke={['#a3cca4','#fe7742','#edeaca'][k]} stroke-width={13+13*k}/><circle cx={70+i*88} cy={78+i*73} r={25+k*12} stroke="#222126" fill={['#e57e49','#f1bf5b','#8aa985'][k]} stroke-width="6"/>{/each}
      </svg>
    </figure>
    <aside>
<nav>{#each options as material,i(i)}<button aria-pressed={chosen===i} onclick={()=>chosen=i}>{material}</button>{/each}</nav>
<span>Set stroke</span>
<div>{#each mix as value,i(i)}<button onclick={()=>mix[i]=chosen}>{i+1} · {options[value]}</button>{/each}</div>
<nav><button class="go" onclick={()=>mix.reverse()}>Reverse</button><button onclick={()=>mix=[1,0,2,2,1,0]}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1b2223;--ink:#f1ead1;--key:#ff6b50;--on:#190f0a;--wash:#4d5e64;--alt:#e9c889;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(34px,4vw,57px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.5fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;flex-direction:row-reverse;border-block:2px solid;padding-block:.55em}aside{align-self:center}button{border-radius:2em}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}div button{padding:0 .12em;font-size:14px}svg :global(*){transition:fill .46s,stroke .46s,transform .55s cubic-bezier(.3,.95,.23,1.23)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
