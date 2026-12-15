<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {flushSync} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Ruby", "Ice", "Jet"];
  const colors=["#13808e", "#e09332", "#ac5436"];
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
    <header><span>Gem cuts</span><h1>Ice Room</h1></header>
    <figure>
<div class={{detail:open!==-1}}>
{#each colors as color,i(i)}
{#if open===-1||open===i}
<button style:view-transition-name={'product-'+i} onclick={()=>show(open===i?-1:i)}>
<svg viewBox="-125 -125 250 250" fill={color} aria-hidden="true"><path d="M-109 -34 -73 -80H73L109 -34 0 96Z"/><path d="M-58 -34H58L0 96Z" fill="#fff5"/><path d="M-58 -34 0 -80 58 -34Z" fill="#fff9"/></svg>
<strong>{labels[i]}</strong>
{#if open===i}<small>Close ×</small>{/if}</button>
{/if}{/each}</div>
    </figure>
    <aside>
{#if open===-1}
<output>View the collection</output>
{:else}
<output>{labels[open]} · €{436+open*14}</output>
<button class="go" aria-pressed={saved.includes(open)} onclick={toggle}>{saved.includes(open)?'Remove from list':'Save to list'}</button>
<button onclick={()=>show(-1)}>← Collection</button>
{/if}
<span>Saved　{saved.length} / 3</span>
    </aside>
  </article>
</main>

<style>
  main{--paper:#101335;--ink:#f2f2ff;--key:#99c2ff;--on:#091223;--wash:#5031c2;--alt:#fc74ac;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}
  div{display:grid;gap:12px;padding:5px}div button{padding:9px 4px;display:grid;justify-items:center;align-items:center;gap:9px}svg{width:100%;max-height:50dvh;display:block;filter:drop-shadow(0 8px 4px #210a1d28)}output{font:italic clamp(23px,2.3vw,43px) Georgia,serif}small{font:14px monospace}div.detail{grid-template-columns:1fr}div.detail button{background:var(--tint);border-radius:16px;font-size:1.3em}div{grid-template-columns:1fr 1fr}div:not(.detail) button:last-child{grid-column:1/-1;grid-template-columns:1fr 1fr;background:var(--tint)}div:not(.detail) svg{max-height:23dvh}
  main{--paper:#eeccd9;--ink:#32253d;--key:#701848;--on:#fff1d2}div:not(.detail){display:flex;align-items:center;gap:0;justify-content:center}div:not(.detail) button{width:32%;grid-template-columns:1fr!important;box-shadow:none;border:0;min-height:180px;background:linear-gradient(60deg,#fff7,transparent)!important;border-radius:50% 50% 0 0}div:not(.detail) button:nth-child(odd){margin-top:100px}strong{font-family:Georgia;font-style:italic}div:not(.detail) svg{transform:scale(1.13)}figure:has(div:not(.detail)){border-radius:50%;background:#ffffff4d;padding:3% 5% 9%}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
