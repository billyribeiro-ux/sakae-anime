<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {prefersReducedMotion} from 'svelte/motion';
  const palette=["#361a18", "#d33522", "#f3cb76"];
  import {flushSync} from 'svelte';
  let size=$state(168);
  let tone=$state(0);
  function flip(){
    if(prefersReducedMotion.current||!document.startViewTransition){tone=(tone+1)%3;return}
    document.startViewTransition(()=>flushSync(()=>{tone=(tone+1)%3}));
  }
</script>

<main>
  <article>
    <header><span>Balcony seats</span><h1>Night Owl</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Night Owl" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/><circle cx="294" cy="263" r="194" fill={color}/>{#each [192,409] as x(x)}<circle cx={x} cy="206" r="100" fill={light}/><circle cx={x} cy="206" r="60" fill={base}/><circle cx={x+18} cy="180" r="22" fill={light}/>{/each}<path d="M263 295H327L293 354Z" fill={light}/>
{/snippet}
<defs><clipPath id="window"><path d="M300 {260-size} {300+size} 260 300 {260+size} {300-size} 260Z"/></clipPath></defs>
{@render panel(tone)}<g clip-path="url(#window)">{@render panel((tone+1)%3)}</g>
      </svg>
    </figure>
    <aside>
<span>Filter / 0{tone+1}</span>
<label>Diamond · {size}<input type="range" min="24" max="262" bind:value={size}/></label>
<button class="go" onclick={flip}>Invert plate</button><button onclick={()=>size=72}>Narrow aperture</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061a21;--ink:#f8eed2;--key:#f48a52;--on:#190e0e;--wash:#233e4b;--alt:#7ee7c7;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.67fr minmax(318px,1fr)}}
  header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}main{background:repeating-linear-gradient(45deg,var(--paper) 0 42px,var(--tint) 42px 44px)}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{view-transition-name:prism}svg{border-radius:6px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
