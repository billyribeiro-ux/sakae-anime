<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {flushSync} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Arc", "Ring", "Rail"];
  const colors=["#633557", "#df4559", "#13808e"];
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
    <header><span>Lighting</span><h1>Midtown</h1></header>
    <figure>
<div class={{detail:open!==-1}}>
{#each colors as color,i(i)}
{#if open===-1||open===i}
<button style:view-transition-name={'product-'+i} onclick={()=>show(open===i?-1:i)}>
<svg viewBox="-125 -125 250 250" fill={color} aria-hidden="true"><path d="M0 -119V-64" stroke="currentColor" stroke-width="5"/><circle r="52" fill="#ffdd83"/><path d="M-98 19Q-95 -76 0 -76T98 19Z"/></svg>
<strong>{labels[i]}</strong>
{#if open===i}<small>Close ×</small>{/if}</button>
{/if}{/each}</div>
    </figure>
    <aside>
{#if open===-1}
<output>Choose a piece</output>
{:else}
<output>{labels[open]} · €{283+open*14}</output>
<button class="go" aria-pressed={saved.includes(open)} onclick={toggle}>{saved.includes(open)?'Remove from list':'Save to list'}</button>
<button onclick={()=>show(-1)}>← Collection</button>
{/if}
<span>Saved　{saved.length} / 3</span>
    </aside>
  </article>
</main>

<style>
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  article{border-top:8px double currentColor;border-bottom:8px double currentColor;padding-block:28px}header{text-align:center}aside{align-self:center}button{border:1px solid;border-radius:7px}h1{font-style:italic}
  div{display:grid;gap:12px;padding:5px}div button{padding:9px 4px;display:grid;justify-items:center;align-items:center;gap:9px}svg{width:100%;max-height:50dvh;display:block;filter:drop-shadow(0 8px 4px #210a1d28)}output{font:italic clamp(23px,2.3vw,43px) Georgia,serif}small{font:14px monospace}div.detail{grid-template-columns:1fr}div.detail button{background:var(--tint);border-radius:16px;font-size:1.3em}div{grid-template-columns:repeat(3,1fr)}div button{min-height:clamp(190px,32vw,408px);border-radius:80px 80px 5px 5px;background:var(--tint)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
