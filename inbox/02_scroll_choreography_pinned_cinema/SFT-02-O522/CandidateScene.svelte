<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import type { Attachment } from 'svelte/attachments';

  const acts = ['Spring tide','Ebb','Low tide'];
  let p = $state(0);
  const act = $derived(Math.min(2, Math.floor(p*3)));
  const anchor: Attachment<HTMLElement> = node => {
    function sync() {
      const distance = Math.max(1, node.clientHeight - innerHeight);
      p = Math.max(0, Math.min(1,-node.getBoundingClientRect().top / distance));
    }
    sync();
    window.addEventListener('scroll',sync,{ passive:true });
    window.addEventListener('resize',sync);
    return () => {
      window.removeEventListener('scroll',sync);
      window.removeEventListener('resize',sync);
    };
  };
  function advance(event: MouseEvent) {
    const frame = (event.currentTarget as Element).closest('main');
    if (!frame) return;
    const fraction = act === 2 ? 0 : act === 1 ? 1 : .5;
    const top = scrollY + frame.getBoundingClientRect().top + fraction * (frame.clientHeight - innerHeight);
    window.scrollTo({top, behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'});
  }
</script>

<main {@attach anchor} style:--p={p}>
  <section aria-label="Quiet Coast">
    <header><output>0{act+1} / 03　{acts[act]}</output><button onclick={advance}>{act===2 ? 'Back ↑' : 'Next ↓'}</button></header>
    <div aria-hidden="true">
      <svg viewBox="-400 -400 800 800">
        {#each Array.from({length:13},(_,k)=>12-k) as j (j)}
          <g class="layer" transform={'rotate('+(j*0+p*0)+') translate('+((1-2*j/12)*0)+' 0) scale('+(1.24/Math.max(.16,1+j*0.142-p*1.193))+')'} opacity={Math.max(0,Math.min(1,(.81+j*0.142-p*1.193)*2))}>
            {#if j===12}<circle r="213" cy="-110" fill="var(--spot)"/>{/if}<path d="M-463 103Q-41 -21 113 98T476 78L501 123Q252 185 -152 122Z" transform={'translate(0 '+(16*(11-j))+')'} fill={j%2?'var(--ink)':'var(--shade)'}/>
          </g>
        {/each}
      </svg>
    </div>
    <h1>Quiet<br />Coast</h1>
    <footer>Scroll to explore <span></span> {Math.round(p*100)}%</footer>
  </section>
</main>

<style>
  main { --paper: oklch(30.0% 0.051 20.5); --ink: oklch(94.2% 0.028 86.6); --spot: oklch(73.8% 0.137 37.6); --shade: oklch(59.8% 0.033 142.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:340dvh }
  section { position:sticky; top:0; height:100dvh; overflow:clip }
  header,footer { display:flex; gap:1em; justify-content:space-between; align-items:center; position:absolute; z-index:1; left:5%;right:5%; font:500 clamp(.85rem,1.2vw,1.15rem) system-ui }
  header { top:2dvh }
  footer { bottom:3dvh }
  span { flex:1; height:3px; background:linear-gradient(90deg,var(--spot) calc(var(--p)*100%),color-mix(in oklch,var(--ink) 18%,transparent) 0) }
  h1 { position:absolute; text-align:center; inset:73% 5% auto; margin:0; font-size:clamp(2.5rem,min(14vw,9dvh),6rem); line-height:.92; font-weight:inherit; paint-order:stroke fill; -webkit-text-stroke:.075em var(--paper) }
  div { position:absolute; width:100%; height:57%; top:12%; overflow:clip }
  svg { width:100%; height:100%; overflow:visible }
  @media (min-width:950px) {
    div { width:70%; left:0; top:11%; height:80% }
    h1 { inset:auto; right:4%;bottom:9%; font-size:min(9.4vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:drift 4s infinite alternate ease-in-out }
    @keyframes drift { from { transform:scale(.88) rotate(0deg) } to { transform:scale(1.06) rotate(0deg) } }
  }
main {background:repeating-linear-gradient(166deg,transparent 0 13px,oklch(83% .08 33/.15) 13px 15px),var(--paper)} div {border-radius:50%;background:linear-gradient(0deg,var(--shade),transparent)}
</style>
