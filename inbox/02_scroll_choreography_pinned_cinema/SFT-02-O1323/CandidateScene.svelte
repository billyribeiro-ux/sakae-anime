<script lang="ts">
  import '@fontsource-variable/archivo';
  import { prefersReducedMotion } from 'svelte/motion';
  import Lenis from 'lenis';
  const pages=["A red flag leads the cyclists.", "The leaders crest the rise.", "A new line forms below."];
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
    <h1>Hill Climb</h1>
    <figure>
      <svg viewBox="-408 -300 816 600" preserveAspectRatio="none" aria-hidden="true">
        <g class="sky"><path d="M-429 159L420 -136V325H-435Z" fill="var(--shade)" stroke="none" stroke-width="0" /><path d="M202 0V-242" fill="none" stroke="var(--ink)" stroke-width="12" /><path d="M208 -238H354L209 -117Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        <g class="distant"><g class="life"><circle cx="-131" cy="-39" r="74" fill="none" stroke="var(--ink)" stroke-width="14"/><circle cx="52" cy="-87" r="74" fill="none" stroke="var(--ink)" stroke-width="14"/><path d="M-131 -39L-91 -149L52 -87Z" fill="none" stroke="var(--spot)" stroke-width="13" /></g></g>
        <g class="bank"><path d="M-467 74L-296 138L-152 240L61 182L214 267L430 88V338H-464Z" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The flag marks the last bend.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(85.4% 0.086 2.0); --paper: oklch(91.8% 0.025 80.3); --ink: oklch(24.2% 0.006 43.1); --spot: oklch(48.2% 0.233 250.3); --shade: oklch(67.6% 0.231 21.0);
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
  article {box-sizing:border-box;height:100dvh;position:sticky;top:0;overflow:clip;display:grid;grid-template-areas:"land" "mast" "words" "step";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw}
  h1 {grid-area:mast;font-size:clamp(2.34rem,9vw,5rem);line-height:.94;letter-spacing:-.061em;margin:0;align-self:center}
  figure {grid-area:land;margin:0;position:relative;overflow:hidden;background:var(--paper)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  p {grid-area:words;margin:0;font-size:clamp(1.4rem,5.3vw,2.6rem);letter-spacing:-.02em;line-height:1.12;align-self:center;text-wrap:balance}
  footer {grid-area:step;align-self:center}
  @media(min-width:960px) {
    article {grid-template-areas:"words step" "land land" "mast mast";grid-template-columns:59fr 41fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(7vw,10dvh)}
    p {font-size:min(2.58vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .life {animation:glide 6.77s ease-in-out infinite alternate}
    @keyframes glide {to{transform:skewX(-16deg)}}
    @supports(animation-timeline:scroll()) {
      .sky,.bank,.distant {animation:advance linear both;animation-timeline:scroll(root block)}
      .bank {animation-name:rush}
      .distant {animation-name:veer}
      @keyframes advance {to{transform:scale(1.54) translateX(0%)}}
      @keyframes rush {to{transform:scale(4.0) translateY(16%)}}
      @keyframes veer {50%{transform:translateX(48px) scale(1.33)}to{transform:rotate(31deg) skewX(7deg) scale(2.19)}}
    }
  }
  h1{text-transform:uppercase}figure{border-bottom:.7rem solid}
</style>
