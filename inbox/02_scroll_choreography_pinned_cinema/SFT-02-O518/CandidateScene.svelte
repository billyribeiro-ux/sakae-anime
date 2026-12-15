<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type { Attachment } from 'svelte/attachments';

  const acts = ['Stylobate','Arcade','Sanctum'];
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
  <section aria-label="Marble Mile">
    <header><output>0{act+1} / 03　{acts[act]}</output><button onclick={advance}>{act===2 ? 'Back ↑' : 'Next ↓'}</button></header>
    <div aria-hidden="true">
      <svg viewBox="-400 -400 800 800">
        {#each Array.from({length:12},(_,k)=>11-k) as j (j)}
          <g class="layer" transform={'rotate('+(j*0+p*0)+') translate('+((1-2*j/11)*300)+' 0) scale('+(1.24/Math.max(.16,1+j*0.142-p*1.093))+')'} opacity={Math.max(0,Math.min(1,(.81+j*0.142-p*1.093)*2))}>
            <rect x="-52" y="-283" width="104" height="556" fill="var(--shade)"/><rect x="-45" y="-283" width="66" height="556" fill="var(--paper)" stroke="var(--shade)" stroke-width="5"/><path d="M-82 -261V-298H82V-261ZM-67 261H67V304H-67Z" fill="var(--spot)"/>
          </g>
        {/each}
      </svg>
    </div>
    <h1>Marble<br />Mile</h1>
    <footer>Scroll to explore <span></span> {Math.round(p*100)}%</footer>
  </section>
</main>

<style>
  main { --paper: oklch(22.3% 0.029 60.8); --ink: oklch(93.7% 0.040 80.9); --spot: oklch(78.9% 0.112 69.2); --shade: oklch(57.7% 0.149 40.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
  h1 { position:absolute; text-align:end; inset:74% 5% auto; margin:0; font-size:clamp(2.5rem,min(14vw,9dvh),6rem); line-height:.92; font-weight:inherit; paint-order:stroke fill; -webkit-text-stroke:.075em var(--paper) }
  div { position:absolute; width:100%; height:57%; top:12%; overflow:clip }
  svg { width:100%; height:100%; overflow:visible }
  @media (min-width:950px) {
    div { width:70%; left:5%; top:11%; height:80% }
    h1 { inset:auto; right:3%;bottom:12%; font-size:min(7.8vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:drift 7s infinite alternate ease-in-out }
    @keyframes drift { from { transform:scale(.88) rotate(0deg) } to { transform:scale(1.06) rotate(0deg) } }
  }
</style>
