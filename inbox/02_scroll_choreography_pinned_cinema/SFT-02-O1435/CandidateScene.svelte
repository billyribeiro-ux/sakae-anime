<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["The first bend catches the light.", "A second one hides the road.", "A polished hubcap shows us the sea."];
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
  let route=$state<SVGPathElement>();
  function locate(path:SVGPathElement){
    route=path;
    return ()=>{route=undefined};
  }
  const fraction=$derived(Math.min(1,Math.max(0,y/Math.max(1,height*2))));
  const position=$derived(route?.getPointAtLength(route.getTotalLength()*fraction));
  function turn(){
    window.scrollTo({top:((page+1)%3)*height,behavior:prefersReducedMotion.current?'instant':'smooth'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height}/>
<main>
  <article>
    <header>
      <small>Field log　/　15</small>
      <h1>Chrome Bend</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--shade)" stroke-width="12" /></g>
        {/each}</g>
        <g class="weather">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><ellipse cx="0" cy="0" rx="229" ry="57" fill="none" stroke="var(--spot)" stroke-width="8"/></g>
        {/each}</g>
        <path {@attach locate} d="M-311 76C-189 -256 147 236 278 -152" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="4 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <circle cx="0" cy="0" r="67" fill="var(--ink)" stroke="var(--light)" stroke-width="18"/><circle cx="-11" cy="-16" r="29" fill="var(--shade)" stroke="none" stroke-width="0"/>
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The road is visible only in reflection.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(93.6% 0.048 64.4); --paper: oklch(15.9% 0.039 228.6); --ink: oklch(91.3% 0.020 224.7); --spot: oklch(84.8% 0.135 138.8); --shade: oklch(48.3% 0.126 239.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"mast" "text" "plate" "nav";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:linear-gradient(15deg,var(--light),var(--paper),var(--shade));border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"mast mast" "plate plate" "text nav";grid-template-columns:59fr 41fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(7vw,10.5dvh)}
    p {font-size:min(2.32vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 3.11s ease-in-out alternate infinite}
    @keyframes weather {to{transform:rotate(-19deg)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:scaleX(.73)}to{transform:scale(1.36) translateX(5%)}}
    }
  }
  
</style>
