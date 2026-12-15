<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const jobs=["M31", "M57", "M92", "M51"];
  let index=$state(0);
  const seed=[15, 21, 8, 9];
  let values=$state([...seed]);
  let draft=$state(1);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=1}
</script>

<main>
  <article>
    <header><span>Telescope slots</span><h1>Dome Log</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Telescope slots"><rect width="600" height="520" fill="#341529"/>{#each Array(100) as _,i(i)}<circle cx={Math.abs(300+284*Math.sin(i*59))} cy={i*173%510} r={i%7+1} fill="#8fcafc"/>{/each}<circle cx="318" cy="256" r="142" fill="#db614d"/><path d="M169 269Q323 311 461 267" stroke="#f8c984" stroke-width="47"/><ellipse transform="rotate(-26 318 256)" cx="318" cy="256" rx="285" ry="58" stroke="#aed2ed" stroke-width="17"/></svg><section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{values[i]||"✓"}</strong></button>{/each}</section>
    </figure>
    <aside>
<output>{jobs[index]} · {current||"Done"} min</output><label>Add {draft*5} min<input type="range" min="1" max="6" bind:value={draft}/></label><button class="go"  onclick={()=>{values[index]+=draft*5}}>Delay</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061828;--ink:#dff4ff;--key:#6ee9ff;--on:#081e2b;--wash:#184d68;--alt:#ff9745;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  article{border-top:8px double currentColor;border-bottom:8px double currentColor;padding-block:28px}header{text-align:center}aside{align-self:center}button{border:1px solid;border-radius:7px}h1{font-style:italic}article{border-inline:1px solid var(--line);padding:clamp(7px,1vw,18px)}
  section{display:flex;flex-wrap:wrap;gap:2px}section button{flex:1;border-radius:0;padding:1em .3em}svg{border-radius:60px 60px 0 0}strong{display:block}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  main{background:#5e2848;--paper:#492441;--ink:#f8ead5;--key:#ffb244;--on:#311730}figure{border:8px double var(--key);padding:18px}section{display:grid;grid-template-columns:1fr 1fr}svg{background:#341529;border-radius:60% 16% 60% 16%}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
