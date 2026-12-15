<script lang="ts">
  import '@fontsource-variable/newsreader';
  const jobs=["Pear", "Urn", "Blue", "Clay"];
  let index=$state(0);
  const seed=[4, 5, 14, 8];
  let values=$state([...seed]);
  let draft=$state(1);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=1}
</script>

<main>
  <article>
    <header><span>Pottery delivery</span><h1>Vessel Van</h1></header>
    <figure>
<section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{values[i]||"✓"}</strong></button>{/each}</section><svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Pottery delivery"><rect width="600" height="520" fill="#edc886"/><ellipse cx="290" cy="459" rx="240" ry="32" fill="#98512a"/><path d="M204 44H388Q296 158 475 221Q524 333 370 456H216Q59 342 122 214Q294 117 204 44" fill="#874526"/><ellipse cx="296" cy="44" rx="95" ry="21" fill="#37241d"/><path d="M113 257Q300 342 487 257" stroke="#efa761" stroke-width="47"/></svg>
    </figure>
    <aside>
<output>{jobs[index]} · {current||"Done"} </output><button class="go" disabled={current===0} onclick={()=>{values[index]=0}}>Crate all</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f3ead9;--ink:#342d28;--key:#82371b;--on:#fff8e5;--wash:#a3ad8f;--alt:#c18961;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  article{border-top:8px double currentColor;border-bottom:8px double currentColor;padding-block:28px}header{text-align:center}aside{align-self:center}button{border:1px solid;border-radius:7px}h1{font-style:italic}main{background:linear-gradient(-35deg,var(--paper) 63%,var(--tint) 63%)}
  section{display:grid;grid-template-columns:1fr 1fr}section button{display:flex;justify-content:space-between;align-items:center}figure{border-inline-start:7px solid var(--key);padding-left:11px}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
