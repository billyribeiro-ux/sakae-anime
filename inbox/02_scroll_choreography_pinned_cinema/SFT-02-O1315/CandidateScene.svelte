<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { prefersReducedMotion } from 'svelte/motion';
  import Lenis from 'lenis';
  const pages=["Wind writes on the flats.", "A silver disc appears below the horizon.", "We stand between two skies."];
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
    <h1>Salt Mirror</h1>
    <figure>
      <svg viewBox="-408 -300 816 600" preserveAspectRatio="none" aria-hidden="true">
        <g class="sky"><circle cx="121" cy="-137" r="145" fill="var(--spot)" stroke="none" stroke-width="0"/><rect x="-440" y="-8" width="886" height="332" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        <g class="distant"><g class="life"><ellipse cx="116" cy="97" rx="154" ry="94" fill="var(--light)" stroke="none" stroke-width="0"/>{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*26)+')'}><path d="M-294 28H348" fill="none" stroke="var(--ink)" stroke-width="5" /></g>
        {/each}</g></g>
        <g class="bank"><path d="M-439 101L-141 296L422 194V319H-439Z" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The shallow pool reflects the sun.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(93.6% 0.062 93.4); --paper: oklch(88.3% 0.032 274.3); --ink: oklch(16.2% 0.053 276.5); --spot: oklch(51.5% 0.215 256.7); --shade: oklch(75.0% 0.063 294.2);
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
  article {box-sizing:border-box;height:100dvh;position:sticky;top:0;overflow:clip;display:grid;grid-template-areas:"mast" "land" "words" "step";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw}
  h1 {grid-area:mast;font-size:clamp(2.34rem,9vw,5rem);line-height:.94;letter-spacing:-.061em;margin:0;align-self:center}
  figure {grid-area:land;margin:0;position:relative;overflow:hidden;background:linear-gradient(var(--shade),var(--paper))}
  svg {position:absolute;inset:0;width:100%;height:100%}
  p {grid-area:words;margin:0;font-size:clamp(1.4rem,5.3vw,2.6rem);letter-spacing:-.02em;line-height:1.12;align-self:center;text-wrap:balance}
  footer {grid-area:step;align-self:center}
  @media(min-width:960px) {
    article {grid-template-areas:"land land" "mast words" "mast step";grid-template-columns:51fr 49fr;grid-template-rows:1fr auto auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(7vw,10dvh)}
    p {font-size:min(2.58vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .life {animation:glide 5.27s ease-in-out infinite alternate}
    @keyframes glide {to{transform:translateX(48px)}}
    @supports(animation-timeline:scroll()) {
      .sky,.bank,.distant {animation:advance linear both;animation-timeline:scroll(root block)}
      .bank {animation-name:rush}
      .distant {animation-name:veer}
      @keyframes advance {to{transform:scale(1.54) translateX(-4%)}}
      @keyframes rush {to{transform:scale(2.8) translateY(16%)}}
      @keyframes veer {50%{transform:translate(-15px,47px) scale(.81) scale(1.33)}to{transform:translateY(-61px) scale(2.19)}}
    }
  }
  figure{border-radius:16rem 16rem 0 0}
</style>
