<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const stops = ['Gallery', 'Big screen', 'End credits'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(-120+245*t)+' '+(40*Math.sin(t*6.28))+') rotate('+(10*Math.sin(t*6.28))+')');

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
    <header><small>Fair parade　•　21</small><h1>Cloud Cinema</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A projector casting a cone of light onto the clouds" role="img">
      <g transform={'translate('+(-505*t)+' 0)'}>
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
              <path d="M109 23L326 -117V173L109 71Z" fill="var(--light)" stroke="none" stroke-width="0" /><rect x="-193" y="-32" width="303" height="162" rx="24" fill="var(--ink)" stroke="none" stroke-width="0" /><g class="swing">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*163)+' '+(j*0)+')'}><circle cx="-128" cy="-106" r="79" fill="var(--spot)" stroke="var(--ink)" stroke-width="8"/><circle cx="-127" cy="-105" r="28" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}</g><path d="M-22 117L-114 218M-22 117L47 218" fill="none" stroke="var(--ink)" stroke-width="22" />
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:20},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*116)+' '+(j*0)+')'}><rect x="0" y="637" width="62" height="25" rx="3" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(88.4% 0.136 88.9); --paper: oklch(16.5% 0.037 269.4); --ink: oklch(92.6% 0.057 91.8); --spot: oklch(67.9% 0.192 41.2); --shade: oklch(33.7% 0.058 261.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { min-height:300dvh }
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:left }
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
    @keyframes bob {to {transform:translateY(-13px)}}
    @keyframes turn {to {transform:rotate(-9deg)}}
  }
  
  @media(max-width:520px){.dolly{scale:.43}}
</style>
