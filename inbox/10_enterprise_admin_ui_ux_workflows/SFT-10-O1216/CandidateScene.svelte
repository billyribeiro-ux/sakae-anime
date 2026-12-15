<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const jobs=["Ash", "Cove", "Gale", "Gate"];
  let index=$state(0);
  const seed=[1,3,2,1];
  let values=$state([...seed]);
  let draft=$state(2);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=2}
</script>

<main>
  <article>
    <header><span>Cab control</span><h1>Night Ride</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Cab control"><rect width="600" height="520" fill="#401723"/><path d="M37 395V262L133 237 216 127H367L454 229 547 265V395Z" fill="#fcbb42"/><path d="M209 219 245 156H351L407 219Z" fill="#271526"/><path d="M72 278H527" stroke="#1a161d" stroke-width="15" stroke-dasharray="18 18"/>{#each [148,430] as x(x)}<circle cx={x} cy="389" r="60" fill="#141219" stroke="#baa582" stroke-width="16"/>{/each}</svg><section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{["—","Lou","Vi","Jay"][values[i]]}</strong></button>{/each}</section><output>{jobs[index]} · {["—","Lou","Vi","Jay"][current]} </output>
    </figure>
    <aside>
<nav>{#each ["Lou","Vi","Jay"] as person,i(i)}<button aria-pressed={draft===i+1} onclick={()=>draft=i+1}>{person}</button>{/each}</nav><button class="go" disabled={current===draft} onclick={()=>{values[index]=draft}}>Assign</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061a21;--ink:#f8eed2;--key:#f48a52;--on:#190e0e;--wash:#233e4b;--alt:#7ee7c7;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}figure{padding:12px;border:1px solid var(--line);background:var(--tint)}
  section{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-block:9px}section button{border-radius:2em}output{border-bottom:5px double var(--ink)}svg{border-radius:50% 50% 0 0}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
