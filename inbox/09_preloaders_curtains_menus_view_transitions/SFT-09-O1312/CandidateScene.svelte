<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {prefersReducedMotion} from 'svelte/motion';
  const palette=["#201431", "#fc75cb", "#493bcc"];
  import {flushSync} from 'svelte';
  let size=$state(153);
  let tone=$state(0);
  function flip(){
    if(prefersReducedMotion.current||!document.startViewTransition){tone=(tone+1)%3;return}
    document.startViewTransition(()=>flushSync(()=>{tone=(tone+1)%3}));
  }
</script>

<main>
  <article>
    <header><span>Star below</span><h1>Burnt Sky</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Burnt Sky" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/><circle cx="305" cy="260" r="198" fill={color}/><path d="M0 244H600V520H0" fill={light}/>{#each Array(11) as _,j(j)}<path d="M{155+j*11} {260+23*j}h{300-22*j}" stroke={color} stroke-width={15-j}/>{/each}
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
  main{--paper:#101335;--ink:#f2f2ff;--key:#99c2ff;--on:#091223;--wash:#5031c2;--alt:#fc74ac;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}h1{font-style:italic}header{padding-block-end:11px;border-bottom:3px double var(--ink)}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{view-transition-name:prism}svg{border-radius:6px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
