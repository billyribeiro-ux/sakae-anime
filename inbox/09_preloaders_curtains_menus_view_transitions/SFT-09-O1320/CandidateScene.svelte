<script lang="ts">
  import '@fontsource-variable/inter';
  import {prefersReducedMotion} from 'svelte/motion';
  const palette=["#1935a8", "#f3422c", "#ffde26"];
  import {flushSync} from 'svelte';
  let size=$state(177);
  let tone=$state(0);
  function flip(){
    if(prefersReducedMotion.current||!document.startViewTransition){tone=(tone+1)%3;return}
    document.startViewTransition(()=>flushSync(()=>{tone=(tone+1)%3}));
  }
</script>

<main>
  <article>
    <header><span>Alignment</span><h1>Signal 9</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Signal 9" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/><path d="M0 0 600 0 270 496Z" fill={color}/><text x="72" y="441" font-size="508" font-weight="900" fill={light}>9</text>
{/snippet}
<defs><clipPath id="window"><circle cx="300" cy="260" r={size}/></clipPath></defs>
{@render panel(tone)}<g clip-path="url(#window)">{@render panel((tone+1)%3)}</g>
      </svg>
    </figure>
    <aside>
<span>Filter / 0{tone+1}</span>
<label>Radius · {size}<input type="range" min="24" max="262" bind:value={size}/></label>
<button class="go" onclick={flip}>Invert plate</button><button onclick={()=>size=72}>Narrow aperture</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f9cf32;--ink:#152126;--key:#172323;--on:#f9df52;--wash:#fa852a;--alt:#1160c4;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.9fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}main{background:radial-gradient(ellipse at bottom left,var(--tint),transparent 70%),var(--paper)}figure{border-block:1px solid var(--line);padding-block:6px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{view-transition-name:prism}svg{border-radius:18%}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
