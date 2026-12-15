<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {prefersReducedMotion} from 'svelte/motion';
  const palette=["#e8c8a5", "#864f38", "#ac853b"];
  import {flushSync} from 'svelte';
  let size=$state(174);
  let tone=$state(0);
  function flip(){
    if(prefersReducedMotion.current||!document.startViewTransition){tone=(tone+1)%3;return}
    document.startViewTransition(()=>flushSync(()=>{tone=(tone+1)%3}));
  }
</script>

<main>
  <article>
    <header><span>Colored glass</span><h1>Rose Chapel</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Rose Chapel" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/>{#each Array(12) as _,j(j)}<ellipse transform="rotate({j*30} 300 260)" cx="300" cy="119" rx="54" ry="99" fill={j%2?color:light} stroke={base} stroke-width="9"/>{/each}<circle cx="300" cy="260" r="71" fill={color}/>
<circle cx="300" cy="260" r="103" fill={light} stroke={color} stroke-width="18"/><path d="M300 166V350M208 261H394" stroke={base} stroke-width="22"/><circle cx="300" cy="260" r="230" stroke={color} stroke-width="14" stroke-dasharray="1 27"/>{/snippet}
<defs><clipPath id="window"><rect y={260-size} width="600" height={size*2}/></clipPath></defs>
{@render panel(tone)}<g clip-path="url(#window)">{@render panel((tone+1)%3)}</g>
      </svg>
    </figure>
    <aside>
<span>Filter / 0{tone+1}</span>
<label>Slit · {size}<input type="range" min="24" max="262" bind:value={size}/></label>
<button class="go" onclick={flip}>Invert plate</button><button onclick={()=>size=72}>Narrow aperture</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#eee7d9;--ink:#242f2f;--key:#185a5a;--on:#fff6d6;--wash:#cf9966;--alt:#887663;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}main{background:linear-gradient(155deg,var(--tint) 51%,var(--paper) 51%)}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{view-transition-name:prism}svg{border-radius:0 36%}
  main{background:#714833;--paper:#643428;--key:#f1be72;--on:#231721;--ink:#fbe9dd}svg{border-radius:45% 45% 14px 14px;max-height:70dvh}aside{border:4px double var(--ink);padding:22px}h1{font-size:clamp(44px,7vw,81px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
