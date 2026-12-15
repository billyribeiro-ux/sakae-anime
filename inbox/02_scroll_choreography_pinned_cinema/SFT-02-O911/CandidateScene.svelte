<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const stops = ['Star walk', 'Planet hall', 'Night lawn'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(30-115*t)+' '+(-68*t)+') rotate('+(-4*Math.sin(t*9))+')');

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
    <header><small>Fair parade　•　11</small><h1>Orrery</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A brass orrery with a crimson satellite" role="img">
      <g transform={'translate('+(-435*t)+' 0)'}>
        {#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--shade)"/>
        {/each}{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*241)+' '+(j*0)+')'}><path d="M0 619H252V494H0V619M27 494L140 385L233 494" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing"><ellipse cx="0" cy="0" rx="248" ry="97" fill="none" stroke="var(--ink)" stroke-width="7"/><ellipse cx="0" cy="0" rx="85" ry="223" fill="none" stroke="var(--spot)" stroke-width="7"/><circle cx="-133" cy="86" r="48" fill="var(--shade)" stroke="var(--light)" stroke-width="6"/><circle cx="74" cy="-112" r="33" fill="var(--spot)" stroke="none" stroke-width="0"/></g><path d="M0 -125 23 -78 68 -105 61 -53 114 -52 80 -12 124 18 74 34 94 82 44 68 35 120 0 81 -35 120 -44 68 -94 82 -74 34 -124 18 -80 -12 -114 -52 -61 -53 -68 -105 -23 -78Z" fill="var(--light)" stroke="none" stroke-width="0" /><circle cx="0" cy="0" r="54" fill="var(--spot)" stroke="none" stroke-width="0"/>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--light)"/>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(93.7% 0.102 99.0); --paper: oklch(21.4% 0.031 225.8); --ink: oklch(97.1% 0.031 96.9); --spot: oklch(74.1% 0.139 52.5); --shade: oklch(37.5% 0.052 222.8);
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
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:left;header{border-left:.6em solid var(--spot);padding-left:2vw} }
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
    .float {animation:bob 2.22s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.98s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:rotate(18deg)}}
    @keyframes turn {to {transform:rotate(-130deg)}}
  }
  section{background:radial-gradient(ellipse at 37% 50%,var(--shade),transparent 51%)}
</style>
