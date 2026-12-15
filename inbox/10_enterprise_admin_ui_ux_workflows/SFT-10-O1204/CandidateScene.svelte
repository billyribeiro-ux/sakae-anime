<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const jobs=["East", "West", "Hall", "Rise"];
  let index=$state(0);
  const seed=[10, 12, 6, 15];
  let values=$state([...seed]);
  let draft=$state(1);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=1}
</script>

<main>
  <article>
    <header><span>Concrete delivery</span><h1>Block Lead</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Concrete delivery"><rect width="600" height="520" fill="#343031"/>{#each Array(6) as _,i(i)}<path transform="translate({i*45} {-18*i})" d="M45 214 142 175 244 211V448L142 487 45 448Z" fill="#cea776" stroke="#383438" stroke-width="4"/><path transform="translate({i*45} {-18*i})" d="M142 253V483L244 445V211Z" fill="#704626"/>{/each}</svg><section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{values[i]||"✓"}</strong></button>{/each}</section><output>{jobs[index]} · {current||"Done"} </output>
    </figure>
    <aside>
<button class="go" disabled={current===0} onclick={()=>{values[index]=0}}>Pour all</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d0cfbe;--ink:#222720;--key:#47412a;--on:#fff6de;--wash:#b39a48;--alt:#545750;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.38fr}header{align-self:end}aside{align-self:start}}
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}h1{letter-spacing:-.055em}
  section{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-block:9px}section button{border-radius:2em}output{border-bottom:5px double var(--ink)}svg{border-radius:50% 50% 0 0}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
