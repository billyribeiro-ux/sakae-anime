<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const jobs=["Hill", "Silk", "Moss", "Sun"];
  let index=$state(0);
  const seed=[1,3,2,1];
  let values=$state([...seed]);
  let draft=$state(2);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=2}
</script>

<main>
  <article>
    <header><span>Tea packing</span><h1>Kumo Box</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Tea packing"><rect width="600" height="520" fill="#b4c4a9"/><circle cx="362" cy="198" r="153" fill="#ea6146"/><path d="M39 177Q128 532 459 427L508 177Z" fill="#37463a"/><ellipse cx="275" cy="177" rx="234" ry="59" fill="#889b4b" stroke="#eee2cf" stroke-width="19"/></svg><section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{["—","Lou","Vi","Jay"][values[i]]}</strong></button>{/each}</section>
    </figure>
    <aside>
<output>{jobs[index]} · {["—","Lou","Vi","Jay"][current]} </output><nav>{#each ["Lou","Vi","Jay"] as person,i(i)}<button aria-pressed={draft===i+1} onclick={()=>draft=i+1}>{person}</button>{/each}</nav><button class="go" disabled={current===draft} onclick={()=>{values[index]=draft}}>Assign</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d2d9d2;--ink:#131b1d;--key:#164351;--on:#f2f2e6;--wash:#c84e32;--alt:#f1eed1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.74fr 1fr}header{align-self:end}aside{align-self:start}}
  article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}aside{background:var(--tint);padding:15px}figure{border-radius:14px}
  section{display:flex;flex-wrap:wrap;gap:2px}section button{flex:1;border-radius:0;padding:1em .3em}svg{border-radius:60px 60px 0 0}strong{display:block}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
