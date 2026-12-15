<script lang="ts">
  import '@fontsource-variable/archivo';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["The red parcel leaves the square.", "A rider cuts through the market.", "One bell means delivery."];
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
      <small>Field log　/　05</small>
      <h1>Parcel Run</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*203)+' '+(j*0)+')'}><rect x="-391" y="-193" width="155" height="383" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        <g class="weather"><circle cx="122" cy="-143" r="99" fill="var(--ink)" stroke="none" stroke-width="0"/>{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*147)+')'}><rect x="-382" y="-171" width="769" height="63" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*103)+' '+(j*0)+')'}><circle cx="-277" cy="49" r="37" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}<path {@attach locate} d="M-285 -151H-86V102H196V-187H301" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="4 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <rect x="-65" y="-65" width="130" height="130" rx="0" fill="var(--spot)" stroke="var(--ink)" stroke-width="7" /><path d="M0 -61V63M-61 0H62" fill="none" stroke="var(--paper)" stroke-width="16" />
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The address is a blue door.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(84.4% 0.072 337.0); --paper: oklch(93.0% 0.037 70.7); --ink: oklch(19.9% 0.007 57.4); --spot: oklch(49.5% 0.104 119.8); --shade: oklch(76.7% 0.132 13.9);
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
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"mast" "plate" "text" "nav";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:var(--paper);border-block:4px solid}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"mast nav" "plate plate" "text text";grid-template-columns:62fr 38fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(7vw,10.5dvh)}
    p {font-size:min(2.65vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 5.03s ease-in-out alternate infinite}
    @keyframes weather {to{transform:rotate(-19deg)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:scaleX(.73)}to{transform:scale(1.18) translateX(-11%)}}
    }
  }
  h1{text-transform:uppercase}
figure{background:linear-gradient(47deg,var(--shade) 0 23%,transparent 23%);border-radius:0 0 48% 0;border:0}svg{rotate:11deg;scale:.94}header{padding-left:1.3rem;border-left:3vw solid var(--shade)}
</style>
