<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { prefersReducedMotion } from 'svelte/motion';
  import Lenis from 'lenis';
  const pages=["Red petals point toward the ridge.", "A bee lifts off a heavy lip.", "Mist closes around us."];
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
    <h1>Orchid Pass</h1>
    <figure>
      <svg viewBox="-408 -300 816 600" preserveAspectRatio="none" aria-hidden="true">
        <g class="sky"><path d="M-456 36Q-283 -222 -141 -63T137 11Q228 -85 453 67L473 336H-465Z" fill="var(--shade)" stroke="none" stroke-width="0" /><g transform="translate(-169 -133) scale(1)"><path d="M-139 11Q-139 -23 -74 -25Q-12 -131 42 -31Q87 -51 111 -21Q153 -22 161 11Z" fill="var(--light)" stroke="none" stroke-width="0" /></g></g>
        <g class="distant"><g class="life">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--spot)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}<circle cx="0" cy="0" r="87" fill="var(--light)" stroke="none" stroke-width="0"/></g></g>
        <g class="bank"><path d="M-467 74L-296 138L-152 240L61 182L214 267L430 88V338H-464Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The pass blooms one week each spring.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(82.0% 0.102 354.6); --paper: oklch(92.7% 0.015 35.1); --ink: oklch(30.3% 0.046 343.6); --spot: oklch(47.4% 0.148 10.1); --shade: oklch(71.1% 0.087 37.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {box-sizing:border-box;height:100dvh;position:sticky;top:0;overflow:clip;display:grid;grid-template-areas:"words" "land" "mast" "step";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw}
  h1 {grid-area:mast;font-size:clamp(2.34rem,9vw,5rem);line-height:.94;letter-spacing:-.061em;margin:0;align-self:center}
  figure {grid-area:land;margin:0;position:relative;overflow:hidden;background:linear-gradient(145deg,var(--paper),var(--shade))}
  svg {position:absolute;inset:0;width:100%;height:100%}
  p {grid-area:words;margin:0;font-size:clamp(1.4rem,5.3vw,2.6rem);letter-spacing:-.02em;line-height:1.12;align-self:center;text-wrap:balance}
  footer {grid-area:step;align-self:center}
  @media(min-width:960px) {
    article {grid-template-areas:"mast land" "words land" "step land";grid-template-columns:42fr 58fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(7vw,15dvh)}
    p {font-size:min(3.38vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .life {animation:glide 6.02s ease-in-out infinite alternate}
    @keyframes glide {to{transform:rotate(-19deg)}}
    @supports(animation-timeline:scroll()) {
      .sky,.bank,.distant {animation:advance linear both;animation-timeline:scroll(root block)}
      .bank {animation-name:rush}
      .distant {animation-name:veer}
      @keyframes advance {to{transform:scale(1.54) translateX(0%)}}
      @keyframes rush {to{transform:scale(3.4) translateY(16%)}}
      @keyframes veer {50%{transform:translate(33px,-28px) scale(1.33)}to{transform:skewX(-16deg) scale(2.19)}}
    }
  }
  figure{clip-path:ellipse(50% 50%)}
</style>
