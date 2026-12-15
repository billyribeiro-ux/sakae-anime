<script lang="ts">
  import '@fontsource-variable/fraunces';
  const jobs=["Lily", "Rose", "Iris", "Bud"];
  let index=$state(0);
  const seed=[1,3,2,1];
  let values=$state([...seed]);
  let draft=$state(2);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=2}
</script>

<main>
  <article>
    <header><span>Bouquet prep</span><h1>Foxglove</h1></header>
    <figure>
<section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{["—","Lou","Vi","Jay"][values[i]]}</strong></button>{/each}</section><svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Bouquet prep"><rect width="600" height="520" fill="#fbcebd"/>{#each Array(7) as _,i(i)}<g transform="rotate({i*23-67} 300 406)"><path d="M300 510V117" stroke="#476343" stroke-width="9"/><ellipse cx="300" cy={136+i%2*92} rx="61" ry="104" fill={i%2?"#e05364":"#9d3457"}/></g>{/each}</svg>
    </figure>
    <aside>
<output>{jobs[index]} · {["—","Lou","Vi","Jay"][current]} </output><nav>{#each ["Lou","Vi","Jay"] as person,i(i)}<button aria-pressed={draft===i+1} onclick={()=>draft=i+1}>{person}</button>{/each}</nav><button class="go" disabled={current===draft} onclick={()=>{values[index]=draft}}>Assign</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}main{background:radial-gradient(ellipse at bottom left,var(--tint),transparent 70%),var(--paper)}figure{border-block:1px solid var(--line);padding-block:6px}
  section{display:grid;grid-template-columns:1fr 1fr}section button{display:flex;justify-content:space-between;align-items:center}figure{border-inline-start:7px solid var(--key);padding-left:11px}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
