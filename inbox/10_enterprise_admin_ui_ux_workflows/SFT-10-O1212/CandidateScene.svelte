<script lang="ts">
  import '@fontsource-variable/newsreader';
  const jobs=["Oak", "Mill", "Bay", "Dale"];
  let index=$state(0);
  const seed=[18, 11, 24, 19];
  let values=$state([...seed]);
  let draft=$state(1);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=1}
</script>

<main>
  <article>
    <header><span>Bottle return</span><h1>Milk Run</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Bottle return"><rect width="600" height="520" fill="#dbc4b1"/>{#each [0,1,2] as k(k)}<path transform="translate({56+170*k} {32+78*(k%2)})" d="M34 16H111Q94 104 143 145V377H3V145Q48 104 34 16" fill="#edf0e9"/><path d="M{93+170*k} {51+78*(k%2)}h69" stroke="#388799" stroke-width="26"/>{/each}</svg><section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{values[i]||"✓"}</strong></button>{/each}</section>
    </figure>
    <aside>
<output>{jobs[index]} · {current||"Done"} </output><label>To {jobs[(index+1)%4]} · {draft}<input type="range" min="1" max="4" bind:value={draft}/></label><button class="go" disabled={current<draft} onclick={()=>{values[(index+1)%4]+=draft;values[index]-=draft}}>Transfer</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fcf5eb;--ink:#2d2331;--key:#593367;--on:#fbf2dd;--wash:#e1bf9f;--alt:#967650;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:minmax(307px,1fr) 1.55fr}}
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}h1{font-style:italic}header{padding-block-end:11px;border-bottom:3px double var(--ink)}
  section{display:flex;flex-wrap:wrap;gap:2px}section button{flex:1;border-radius:0;padding:1em .3em}svg{border-radius:60px 60px 0 0}strong{display:block}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
