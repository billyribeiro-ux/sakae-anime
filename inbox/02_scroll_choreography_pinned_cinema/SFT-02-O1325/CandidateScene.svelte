<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  import Lenis from 'lenis';
  const pages=["A light slides between the trunks.", "Snow fills an animal track.", "The forest goes quiet again."];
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
    <h1>Silent Pines</h1>
    <figure>
      <svg viewBox="-408 -300 816 600" preserveAspectRatio="none" aria-hidden="true">
        <g class="sky">{#each Array.from({length:145},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}<path d="M-456 36Q-283 -222 -141 -63T137 11Q228 -85 453 67L473 336H-465Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        <g class="distant"><g class="life"><circle cx="93" cy="-121" r="139" fill="var(--spot)" stroke="none" stroke-width="0"/></g></g>
        <g class="bank">{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*69)+' '+(j*0)+')'}><path d="M-461 283L-372 -117L-311 289Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The light is a late winter moon.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(93.6% 0.118 96.7); --paper: oklch(22.9% 0.028 186.4); --ink: oklch(95.0% 0.049 92.4); --spot: oklch(79.1% 0.145 75.2); --shade: oklch(47.7% 0.064 195.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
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
  figure {grid-area:land;margin:0;position:relative;overflow:hidden;background:linear-gradient(var(--paper),var(--shade))}
  svg {position:absolute;inset:0;width:100%;height:100%}
  p {grid-area:words;margin:0;font-size:clamp(1.4rem,5.3vw,2.6rem);letter-spacing:-.02em;line-height:1.12;align-self:center;text-wrap:balance}
  footer {grid-area:step;align-self:center}
  @media(min-width:960px) {
    article {grid-template-areas:"land mast" "land words" "land step";grid-template-columns:59fr 41fr;grid-template-rows:1fr auto auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(7vw,15dvh)}
    p {font-size:min(3.38vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .life {animation:glide 3.77s ease-in-out infinite alternate}
    @keyframes glide {to{transform:translateX(48px)}}
    @supports(animation-timeline:scroll()) {
      .sky,.bank,.distant {animation:advance linear both;animation-timeline:scroll(root block)}
      .bank {animation-name:rush}
      .distant {animation-name:veer}
      @keyframes advance {to{transform:scale(1.54) translateX(8%)}}
      @keyframes rush {to{transform:scale(3.4) translateY(16%)}}
      @keyframes veer {50%{transform:translate(-15px,47px) scale(.81) scale(1.33)}to{transform:translateY(-61px) scale(2.19)}}
    }
  }
  h1{font-style:italic}figure{border-radius:0 12rem}
</style>
