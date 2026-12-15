<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const jobs=["Lens", "Iris", "Hood", "Case"];
  let index=$state(0);
  const seed=[1,3,2,1];
  let values=$state([...seed]);
  let draft=$state(2);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=2}
</script>

<main>
  <article>
    <header><span>Optical repair</span><h1>Mercury</h1></header>
    <figure>
<output>{jobs[index]} · {["—","Lou","Vi","Jay"][current]} </output><svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Optical repair"><rect width="600" height="520" fill="#b6bce3"/>{#each Array(7) as _,i(i)}<circle cx={164+39*i} cy={311-18*i} r="132" fill="#2a23464f" stroke="#493896" stroke-width="15"/>{/each}<ellipse cx="344" cy="164" rx="39" ry="56" fill="#faf4ee"/></svg>
    </figure>
    <aside>
<section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{["—","Lou","Vi","Jay"][values[i]]}</strong></button>{/each}</section><nav>{#each ["Lou","Vi","Jay"] as person,i(i)}<button aria-pressed={draft===i+1} onclick={()=>draft=i+1}>{person}</button>{/each}</nav><button class="go" disabled={current===draft} onclick={()=>{values[index]=draft}}>Assign</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a121f;--ink:#fdeaff;--key:#fab5eb;--on:#301528;--wash:#4d344f;--alt:#8a9ef5;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}main{background:linear-gradient(155deg,var(--tint) 51%,var(--paper) 51%)}
  section{display:grid;grid-template-columns:1fr 1fr;gap:7px}section button{border-radius:50%;aspect-ratio:1;max-height:142px}strong{display:block}figure{display:grid;justify-items:center;gap:9px}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
