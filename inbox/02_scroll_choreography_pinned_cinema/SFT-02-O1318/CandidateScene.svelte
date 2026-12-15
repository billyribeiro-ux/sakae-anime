<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { prefersReducedMotion } from 'svelte/motion';
  import Lenis from 'lenis';
  const pages=["Fresh cuts run along a wall.", "A brass lift descends beneath us.", "We catch the scent of wet stone."];
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
  let shuttle:Lenis|undefined;
  function animate(){
    if(prefersReducedMotion.current) return;
    const instance=new Lenis({autoRaf:true,lerp:.135,smoothWheel:true,respectReducedMotion:true});
    shuttle=instance;
    return ()=>{instance.destroy();shuttle=undefined};
  }
  function turn(){
    const top=((page+1)%3)*height;
    if(shuttle&&!prefersReducedMotion.current) shuttle.scrollTo(top,{duration:.92});
    else window.scrollTo({top,behavior:'instant'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height}/>
<main {@attach animate}>
  <article>
    <h1>Red Quarry</h1>
    <figure>
      <svg viewBox="-408 -300 816 600" preserveAspectRatio="none" aria-hidden="true">
        <g class="sky">{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*62)+' '+(j*0)+')'}><rect x="-450" y="-340" width="31" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        <g class="distant"><g class="life"><path d="M-43 -341V-61M74 -341V-61" fill="none" stroke="var(--ink)" stroke-width="8" /><rect x="-97" y="-83" width="219" height="177" rx="4" fill="var(--spot)" stroke="none" stroke-width="0" />{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*69)+' '+(j*0)+')'}><rect x="-73" y="-51" width="36" height="73" rx="1" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g>
        <g class="bank"><path d="M-467 74L-296 138L-152 240L61 182L214 267L430 88V338H-464Z" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'Each layer records an earlier sea.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(83.4% 0.156 94.8); --paper: oklch(92.6% 0.039 101.3); --ink: oklch(33.0% 0.022 86.9); --spot: oklch(56.3% 0.100 94.9); --shade: oklch(64.3% 0.039 91.6);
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
  article {box-sizing:border-box;height:100dvh;position:sticky;top:0;overflow:clip;display:grid;grid-template-areas:"mast" "land" "words" "step";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw}
  h1 {grid-area:mast;font-size:clamp(2.34rem,9vw,5rem);line-height:.94;letter-spacing:-.061em;margin:0;align-self:center}
  figure {grid-area:land;margin:0;position:relative;overflow:hidden;background:var(--paper)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  p {grid-area:words;margin:0;font-size:clamp(1.4rem,5.3vw,2.6rem);letter-spacing:-.02em;line-height:1.12;align-self:center;text-wrap:balance}
  footer {grid-area:step;align-self:center}
  @media(min-width:960px) {
    article {grid-template-areas:"land mast" "land words" "land step";grid-template-columns:59fr 41fr;grid-template-rows:1fr auto auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(7vw,15dvh)}
    p {font-size:min(3.38vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .life {animation:glide 3.02s ease-in-out infinite alternate}
    @keyframes glide {to{transform:translate(33px,-28px)}}
    @supports(animation-timeline:scroll()) {
      .sky,.bank,.distant {animation:advance linear both;animation-timeline:scroll(root block)}
      .bank {animation-name:rush}
      .distant {animation-name:veer}
      @keyframes advance {to{transform:scale(1.54) translateX(8%)}}
      @keyframes rush {to{transform:scale(2.8) translateY(16%)}}
      @keyframes veer {50%{transform:rotate(31deg) skewX(7deg) scale(1.33)}to{transform:translateX(48px) scale(2.19)}}
    }
  }
  figure{border-right:2rem solid var(--spot)}
</style>
