<script lang="ts">
  import '@fontsource-variable/unbounded';
  const stops = ['Opening', 'Break', 'Finale'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(144-296*t)+' '+(-24*Math.sin(t*Math.PI))+') rotate('+(-14*t)+')');

  function onward() {
    window.scrollTo({top:((stop+1)%3)*h,behavior: quiet?'instant':'smooth'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={h}/>
<main {@attach ()=>{
  const pref=matchMedia('(prefers-reduced-motion:reduce)');
  const read=()=>{quiet=pref.matches;};
  read();
  pref.addEventListener('change',read);
  return ()=>pref.removeEventListener('change',read);
}}>
  <section>
    <header><small>Fair parade　•　14</small><h1>Drum Rush</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A huge marching drum with two bouncing sticks" role="img">
      <g transform={'translate('+(-456*t)+' 0)'}>
        {#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*119)+' '+(j*0)+')'}><path d="M-15 542L41 264L98 541Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <rect x="-190" y="-66" width="380" height="202" rx="11" fill="var(--shade)" stroke="var(--ink)" stroke-width="9" />{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*123)+' '+(j*0)+')'}><path d="M-186 -42L-121 127L-62 -42" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}<ellipse cx="0" cy="-62" rx="191" ry="70" fill="var(--light)" stroke="var(--ink)" stroke-width="9"/><g class="swing"><path d="M-88 -67L138 -241M83 -64L-157 -214" fill="none" stroke="var(--ink)" stroke-width="17" /><circle cx="-88" cy="-67" r="33" fill="var(--spot)" stroke="var(--ink)" stroke-width="5"/><circle cx="83" cy="-64" r="37" fill="var(--spot)" stroke="var(--ink)" stroke-width="6"/></g>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:20},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*114)+' '+(j*0)+')'}><path d="M0 577 4 615 34 591 10 621 48 625 10 629 34 659 4 635 0 673 -4 635 -34 659 -10 629 -48 625 -10 621 -34 591 -4 615Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(94.7% 0.027 122.7); --paper: oklch(60.3% 0.185 38.0); --ink: oklch(21.6% 0.010 341.2); --spot: oklch(63.1% 0.208 0.9); --shade: oklch(83.0% 0.159 81.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { min-height:300dvh }
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:right }
  small,output {font:600 clamp(.84rem,1.3vw,1.3rem)/1.4 system-ui;letter-spacing:.1em;text-transform:uppercase}
  h1 {font-size:clamp(2.5rem,11vw,6.6rem);line-height:1.04;margin:.12em 0 0;letter-spacing:-.03em}
  svg {position:absolute;inset:0;width:100%;height:100%;z-index:-1}
  .dolly {scale:.53}
  footer {display:flex;align-items:center;justify-content:space-between;text-align:left}
  strong {display:block;font:600 clamp(1.1rem,3vw,3rem)/1.1 system-ui;text-transform:none;letter-spacing:0;margin-top:.16em}
  button {font-size:clamp(.95rem,1.4vw,1.6rem);min-height:7dvh;padding-inline:1em}
  @media(min-width:650px) {.dolly{scale:.84}}
  @media(min-width:1100px) {.dolly{scale:1.05} h1{font-size:min(7.3vw,12dvh)}}
  @media(prefers-reduced-motion:no-preference) {
    .float {animation:bob 1.86s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.02s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:scaleY(.86)}}
    @keyframes turn {to {transform:rotate(11deg) translateY(32px)}}
  }
  main{background:linear-gradient(90deg,var(--shade),var(--paper))}
  @media(min-width:980px){ .dolly{scale:0.78} h1{font-size:min(6vw,10dvh)} }
</style>
