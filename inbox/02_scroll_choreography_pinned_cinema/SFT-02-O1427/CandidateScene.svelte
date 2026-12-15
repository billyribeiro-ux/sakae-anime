<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  
  const pages=["A white wing leaves the cedar.", "The bird skims the still pool.", "It settles on a narrow stone."];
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
      <small>Field log　/　07</small>
      <h1>Heron Watch</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*131)+' '+(j*0)+')'}><rect x="-387" y="-307" width="52" height="617" rx="3" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="-134" cy="-81" r="112" fill="var(--spot)" stroke="none" stroke-width="0"/><ellipse cx="191" cy="114" rx="127" ry="55" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        <g class="weather">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><ellipse cx="89" cy="161" rx="189" ry="44" fill="none" stroke="var(--ink)" stroke-width="6"/></g>
        {/each}</g>
        <path {@attach locate} d="M-284 -83Q-23 133 264 6" stroke="var(--ink)" fill="none" stroke-width="5" stroke-dasharray="2 15" stroke-linecap="round"/>
        {#if position}
          <g transform={'translate('+position.x+' '+position.y+')'}>
            <path d="M-86 -64L0 3L101 -56L8 51Z" fill="var(--light)" stroke="var(--paper)" stroke-width="6" />
          </g>
        {/if}
      </svg>
    </figure>
    <p aria-live="polite">{notes?'We saw one bird all morning.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(87.9% 0.121 37.2); --paper: oklch(29.6% 0.023 192.9); --ink: oklch(93.8% 0.044 90.5); --spot: oklch(77.0% 0.220 8.9); --shade: oklch(68.9% 0.049 129.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:"plate" "mast" "text" "nav";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}
  header {grid-area:mast;align-self:center}
  small {font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  h1 {font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}
  p {grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}
  footer {grid-area:nav;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:var(--paper);border-radius:0 11rem 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  @media(min-width:980px) {
    article {grid-template-areas:"plate plate" "mast text" "mast nav";grid-template-columns:52fr 48fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(6.9vw,10.5dvh)}
    p {font-size:min(2.3vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .weather {animation:weather 5.99s ease-in-out alternate infinite}
    @keyframes weather {to{transform:translate(33px,-28px)}}
    @supports(animation-timeline:scroll()) {
      .terrain {animation:drift linear both;animation-timeline:scroll(root block)}
      @keyframes drift {50%{transform:skewX(-16deg)}to{transform:scale(1.36) translateX(5%)}}
    }
  }
  h1{font-style:italic}
svg{scale:.94}
figure{border-radius:50% 0 0;background:linear-gradient(var(--paper),var(--spot) 57%,var(--paper) 57%)}svg{rotate:-4deg} @media(min-width:980px){article{grid-template-areas:"mast plate" "text plate" "nav plate";grid-template-columns:42fr 58fr;grid-template-rows:auto 1fr auto}}
</style>
