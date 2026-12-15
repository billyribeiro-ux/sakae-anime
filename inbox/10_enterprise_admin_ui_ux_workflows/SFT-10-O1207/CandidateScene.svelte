<script lang="ts">
  import '@fontsource-variable/archivo';
  const jobs=["Bass", "Kick", "Keys", "Mic"];
  let index=$state(0);
  const seed=[13, 7, 15, 23];
  let values=$state([...seed]);
  let draft=$state(1);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=1}
</script>

<main>
  <article>
    <header><span>Rigging crew</span><h1>Concert Kit</h1></header>
    <figure>
<output>{jobs[index]} · {current||"Done"} </output><svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Rigging crew"><rect width="600" height="520" fill="#fb632a"/>{#each Array(4) as _,i(i)}<path d="M{140*i+63} 0V{94+i*81}" stroke="#151519" stroke-width="7"/><circle cx={i*140+63} cy={94+i*81} r="67" fill="#151519"/><circle cx={i*140+63} cy={94+i*81} r="37" stroke="#fafd5f" stroke-width="21"/>{/each}</svg>
    </figure>
    <aside>
<section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{values[i]||"✓"}</strong></button>{/each}</section><label>Lots · {draft}<input type="range" min="1" max="9" bind:value={draft}/></label><button class="go"  onclick={()=>{values[index]+=draft}}>Add lots</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fb5a23;--ink:#1b1312;--key:#1d1917;--on:#fff3bc;--wash:#ff9a22;--alt:#411ec1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  section{display:grid;grid-template-columns:1fr 1fr;gap:7px}section button{border-radius:50%;aspect-ratio:1;max-height:142px}strong{display:block}figure{display:grid;justify-items:center;gap:9px}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
