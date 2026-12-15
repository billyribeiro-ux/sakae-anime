<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const stops = ['Bays', 'Hangar', 'Runway'];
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
    <header><small>Fair parade　•　09</small><h1>Flight Deck</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A propeller plane above the air show" role="img">
      <g transform={'translate('+(-421*t)+' 0)'}>
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*271)+' '+(210+j%3*65)+')'}><circle cx="48" cy="12" r="58" fill="var(--shade)" stroke="none" stroke-width="0"/><rect x="-42" y="0" width="179" height="46" rx="23" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--shade)"/>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <path d="M-211 66L-232 -98L-178 -108L-111 -36Q229 -92 193 39Q171 102 -211 66Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="8" /><path d="M-87 31L-160 128H-26L69 26Z" fill="var(--light)" stroke="var(--ink)" stroke-width="6" /><g class="swing"><ellipse cx="203" cy="0" rx="14" ry="122" fill="var(--ink)" stroke="none" stroke-width="0"/></g><circle cx="203" cy="0" r="29" fill="var(--paper)" stroke="var(--ink)" stroke-width="9"/>{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*58)+' '+(j*0)+')'}><circle cx="-43" cy="-17" r="18" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:20},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*111)+' '+(j*0)+')'}><rect x="0" y="681" width="84" height="11" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(70.8% 0.179 33.6); --paper: oklch(22.8% 0.057 251.9); --ink: oklch(97.9% 0.017 196.9); --spot: oklch(86.4% 0.161 89.5); --shade: oklch(38.5% 0.094 252.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
    .float {animation:bob 1.50s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.34s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(-39px) rotate(7deg)}}
    @keyframes turn {to {transform:rotate(341deg)}}
  }
  
  @media(max-width:520px){.dolly{scale:.465}}
  @media(min-width:980px){ .dolly{scale:0.85} h1{font-size:min(6vw,10dvh)} }
</style>
