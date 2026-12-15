<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {flushSync} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Peak", "Wild", "Trail"];
  const colors=["#13808e", "#e09332", "#433c8a"];
  let open=$state(-1);
  let saved=$state<number[]>([]);
  function show(i:number){
    if(prefersReducedMotion.current||!document.startViewTransition){open=i;return}
    document.startViewTransition(()=>flushSync(()=>{open=i}));
  }
  function toggle(){saved=saved.includes(open)?saved.filter(k=>k!==open):[...saved,open]}
</script>

<main>
  <article>
    <header><span>Travel tags</span><h1>Altitude</h1></header>
    <figure><svg class="hero" viewBox="0 0 600 220" aria-hidden="true"><circle cx="353" cy="119" r="76" fill="#fbac53"/><path d="M0 220 195 36 237 88 336 170 440 81 600 220Z" fill="#507795"/><path d="M0 220 195 36 114 220M331 220 440 81 484 220" fill="#cbcacc"/><path d="M178 188 282 109 396 219H108Z" fill="#08212a"/></svg>
<div class={{detail:open!==-1}}>
{#each colors as color,i(i)}
{#if open===-1||open===i}
<button style:view-transition-name={'product-'+i} onclick={()=>show(open===i?-1:i)}>
<svg viewBox="-125 -125 250 250" fill={color} aria-hidden="true"><path d="M-74 101V-66L0 -106 74 -66V101Z"/><circle cy="-65" r="14" fill="var(--paper)"/><path d="M-57 69 0 -17 57 69" fill="#fcf4e2"/></svg>
<strong>{labels[i]}</strong>
{#if open===i}<small>Close ×</small>{/if}</button>
{/if}{/each}</div>
    </figure>
    <aside>
{#if open===-1}
<output>Open a design</output>
{:else}
<output>{labels[open]} · €{419+open*14}</output>
<button class="go" aria-pressed={saved.includes(open)} onclick={toggle}>{saved.includes(open)?'Remove from list':'Save to list'}</button>
<button onclick={()=>show(-1)}>← Collection</button>
{/if}
<span>Saved　{saved.length} / 3</span>
    </aside>
  </article>
</main>

<style>
  main{--paper:#091a19;--ink:#eff8e6;--key:#66e3ad;--on:#112924;--wash:#2a4c44;--alt:#f69e53;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(345px,1fr) 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}
  div{display:grid;gap:12px;padding:5px}div button{padding:9px 4px;display:grid;justify-items:center;align-items:center;gap:9px}svg{width:100%;max-height:50dvh;display:block;filter:drop-shadow(0 8px 4px #210a1d28)}output{font:italic clamp(23px,2.3vw,43px) Georgia,serif}small{font:14px monospace}div.detail{grid-template-columns:1fr}div.detail button{background:var(--tint);border-radius:16px;font-size:1.3em}div{grid-template-columns:repeat(3,1fr);background:linear-gradient(145deg,var(--tint),var(--paper));gap:2px}div:not(.detail) button{border:0;box-shadow:none;background:none}div:not(.detail) button:nth-child(2){margin-top:70px}div:not(.detail) button:not(:nth-child(2)){margin-bottom:70px}
  svg.hero{height:auto;width:100%;display:block;max-height:30dvh}figure{background:#173445;border-radius:36% 36% 0 0;color:#ffedb0}div:not(.detail){background:none}main{--paper:#e27549;--ink:#24141d;--key:#53243d;--on:#fffcca}div.detail{color:var(--ink)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
