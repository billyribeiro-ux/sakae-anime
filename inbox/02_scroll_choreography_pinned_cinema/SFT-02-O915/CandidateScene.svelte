<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const stops = ['Cradle', 'Circle', 'Landing'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(-72+170*t)+' '+(66*Math.sin(t*6.28))+') rotate('+(16*t)+')');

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
    <header><small>Fair parade　•　15</small><h1>Opal Orbit</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="An opalescent ring planet with moving moons" role="img">
      <g transform={'translate('+(-463*t)+' 0)'}>
        {#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*290)+' '+(j*0)+')'}><ellipse cx="0" cy="430" rx="301" ry="179" fill="none" stroke="var(--shade)" stroke-width="6"/></g>
        {/each}{#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--ink)"/>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <circle cx="0" cy="0" r="156" fill="var(--light)" stroke="none" stroke-width="0"/><path d="M-148 -49Q0 127 151 -41Q152 173 -14 155Q-159 131 -148 -49Z" fill="var(--spot)" stroke="none" stroke-width="0" /><g class="swing"><ellipse cx="0" cy="0" rx="255" ry="57" fill="none" stroke="var(--ink)" stroke-width="14"/><circle cx="-214" cy="-35" r="41" fill="var(--shade)" stroke="var(--ink)" stroke-width="5"/><circle cx="195" cy="36" r="27" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*245)+' '+(j*0)+')'}><path d="M0 560 7 604 51 611 7 618 0 662 -7 618 -51 611 -7 604Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(92.9% 0.093 189.8); --paper: oklch(33.2% 0.062 248.0); --ink: oklch(98.6% 0.020 196.8); --spot: oklch(61.8% 0.211 280.7); --shade: oklch(55.0% 0.069 248.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { min-height:300dvh }
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:center }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.34s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:scale(.91) translateY(-48px)}}
    @keyframes turn {to {transform:rotate(-71deg)}}
  }
  section{background:linear-gradient(11deg,transparent 52%,var(--shade))}
  @media(min-width:980px){.dolly{scale:.78}header{text-align:left}}
</style>
