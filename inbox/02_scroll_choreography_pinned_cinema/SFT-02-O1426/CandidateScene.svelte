<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["A brass weight marks the corner.", "A second mark locates the stair.", "We close the survey at the outer wall."];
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
      <small>Field log　/　06</small>
      <h1>Survey Chain</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*99)+' '+(j*0)+')'}><rect x="-371" y="-239" width="64" height="473" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        <g class="weather"><path d="M-223 -202L313 139H-313Z" fill="var(--paper)" stroke="none" stroke-width="0" /><path d="M-192 125V-67H-38V-112H176V137Z" fill="none" stroke="var(--ink)" stroke-width="17" /></g>
        <path d="M-231 193L-121 -211L281 -181L306 128Z" fill="none" stroke="var(--light)" stroke-width="14" /><path {@attach locate} d="M-291 142L-194 -211L298 -75L188 173L-291 142" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="12 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <circle cx="0" cy="0" r="59" fill="var(--spot)" stroke="var(--paper)" stroke-width="7"/><circle cx="0" cy="0" r="18" fill="var(--ink)" stroke="none" stroke-width="0"/>
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The yard is measured from its oldest corner.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(82.4% 0.156 83.8); --paper: oklch(27.8% 0.004 317.3); --ink: oklch(95.6% 0.016 89.7); --spot: oklch(82.0% 0.079 81.7); --shade: oklch(51.6% 0.103 53.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"mast" "text" "plate" "nav";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;border-inline:1.5rem solid var(--spot)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"mast plate" "text plate" "nav plate";grid-template-columns:41fr 59fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5.8vw,10.5dvh)}
    p {font-size:min(3.2vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 5.51s ease-in-out alternate infinite}
    @keyframes weather {to{transform:translate(-15px,47px) scale(.81)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:translateY(-61px)}to{transform:scale(1.27) translateX(-3%)}}
    }
  }
  
figure{background:repeating-linear-gradient(42deg,var(--shade) 0 18px,var(--paper) 18px 69px);border:0;border-radius:48% 0}svg{rotate:-8deg;scale:.93}
</style>
