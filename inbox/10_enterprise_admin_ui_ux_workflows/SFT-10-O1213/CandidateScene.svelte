<script lang="ts">
  import '@fontsource-variable/inter';
  const jobs=["Card", "Seal", "Book", "Zine"];
  let index=$state(0);
  const seed=[11, 12, 24, 8];
  let values=$state([...seed]);
  let draft=$state(1);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=1}
</script>

<main>
  <article>
    <header><span>Print queues</span><h1>Press Call</h1></header>
    <figure>
<output>{jobs[index]} · {current||"Done"} </output><svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Print queues"><rect width="600" height="520" fill="#ed4431"/>{#each Array(11) as _,j(j)}<rect x={152-j*8} y={89+j*18} width="417" height="204" transform="skewX(-6)" fill={j===10?"#f5d554":"#fff4ce"} stroke="#1e213b" stroke-width="5"/>{/each}<text x="70" y="421" font-size="143" fill="#151731">Aa</text></svg>
    </figure>
    <aside>
<section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{values[i]||"✓"}</strong></button>{/each}</section><label>To {jobs[(index+1)%4]} · {draft}<input type="range" min="1" max="4" bind:value={draft}/></label><button class="go" disabled={current<draft} onclick={()=>{values[(index+1)%4]+=draft;values[index]-=draft}}>Transfer</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f8f8f4;--ink:#07172b;--key:#1943b6;--on:#fff9e5;--wash:#f45725;--alt:#c7daed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  section{display:grid;grid-template-columns:1fr 1fr;gap:7px}section button{border-radius:50%;aspect-ratio:1;max-height:142px}strong{display:block}figure{display:grid;justify-items:center;gap:9px}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
