<script lang="ts">
  import '@fontsource-variable/archivo';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["We miss the platform.", "The band boards late.", "Every car starts to dance."];
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
  function turn(){
    window.scrollTo({top:((page+1)%3)*height,behavior:prefersReducedMotion.current?'instant':'smooth'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height}/>
<main>
  <article>
  <h1>Blue Train</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="C2x1304" d="M-422 143H-102Q11 139 147 -37L322 -238"/></defs>
      <g class="matrix">
        {#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--shade)"/>
        {/each}
        <g class="beat"><rect x="-321" y="-149" width="441" height="178" rx="11" fill="var(--spot)" stroke="none" stroke-width="0" />{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*131)+' '+(j*0)+')'}><rect x="-277" y="-114" width="97" height="114" rx="7" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        <use href="#C2x1304" fill="none" stroke="var(--ink)" stroke-width="98" stroke-linecap="round"/>
        <text font-size="65" fill="var(--paper)" dy="21.5">
          <textPath href="#C2x1304" startOffset="-9%">
            {pages[page].toUpperCase()}　NEXT STOP　NEXT STOP　NEXT STOP　NEXT STOP　NEXT STOP　NEXT STOP　NEXT STOP　NEXT STOP
            {#if !prefersReducedMotion.current}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="10.328s" repeatCount="indefinite"/>
            {/if}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  <p aria-live="polite">{notes?'Count the wheels in groups of four.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(90.4% 0.086 339.0); --paper: oklch(97.0% 0.044 72.7); --ink: oklch(25.9% 0.009 59.4); --spot: oklch(55.5% 0.125 121.8); --shade: oklch(82.7% 0.159 15.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)} article {position:sticky;top:0} figure {transition:none}
  article {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head" "text" "groove" "action";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}
  figure {grid-area:groove;position:relative;overflow:hidden;margin:0;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}
  .beat {transform-origin:center;transform-box:fill-box}
  p {grid-area:text;font-size:clamp(1.44rem,5.4vw,2.95rem);margin:0;align-self:center;line-height:1.1}
  footer {grid-area:action;align-self:center}
  @media(min-width:970px) {
    article {grid-template-areas:"groove groove" "head text" "head action";grid-template-columns:56fr 44fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw;gap:3dvh 3vw}
    h1 {font-size:min(7vw,11dvh)}
    p {font-size:min(3.15vw,7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .beat {animation:pulse 1.475s cubic-bezier(.21,.72,.32,1) alternate infinite}
    @keyframes pulse {to{transform:scaleX(.73)}}
    @supports (animation-timeline:scroll()){
      .matrix {animation:travel both linear;animation-timeline:scroll(root block)}
      @keyframes travel {50%{transform:scale(1.45) translateX(-9%)}to{transform:rotate(-22deg) scale(1.82)}}
    }
  }
  
</style>
