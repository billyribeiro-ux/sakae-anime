<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  type Film = { title: string; tag: string; art: string; no: string; seat: string; program: [string, string, string][] };
  const FILMS: Film[] = [
    { title: 'Lowwater', tag: '35MM · 2.39:1', art: 'a', no: 'FS-0117', seat: 'ROW C · 11', program: [['FRI 12', 'LOWWATER', '35MM'], ['SAT 13', 'LOWWATER + Q&A', '35MM'], ['SUN 14', 'HARBOR SHORTS', '16MM']] },
    { title: 'Night Ferry', tag: '35MM · 1.85:1', art: 'b', no: 'FS-0243', seat: 'ROW F · 04', program: [['THU 18', 'NIGHT FERRY', '35MM'], ['FRI 19', 'NIGHT FERRY', '35MM'], ['SAT 20', 'SECRET REEL*', 'DIGITAL']] },
    { title: 'Ember Line', tag: '70MM · 2.20:1', art: 'c', no: 'FS-0388', seat: 'ROW A · 07', program: [['WED 24', 'EMBER LINE', '70MM'], ['THU 25', 'EMBER LINE', '70MM'], ['FRI 26', 'SCORE LIVE', '70MM']] }
  ];
  let flipped = $state([false, false, false]);
  let reserved = $state([false, false, false]);
  let cards = $state<(HTMLDivElement | null)[]>([null, null, null]);
  let dim = $state(false);
  let frames = $state(0);
  let reduced = false;
  const threading = $derived(FILMS[Math.floor(frames / 2400) % 3].title.toUpperCase());
  const timecode = $derived(`${String(Math.floor(frames / 24 / 60) % 60).padStart(2, '0')}:${String(Math.floor(frames / 24) % 60).padStart(2, '0')}:${String(frames % 24).padStart(2, '0')}`);

  function flip(i: number) {
    flipped[i] = !flipped[i];
    const el = cards[i];
    if (!el) return;
    const target = flipped[i] ? 180 : 0;
    if (reduced) { gsap.set(el, { rotationY: target }); return; }
    gsap.timeline()
      .to(el, { rotationY: target, duration: 0.85, ease: 'power4.inOut' }, 0)
      .to(el, { y: -16, scale: 1.035, duration: 0.42, ease: 'power2.out' }, 0)
      .to(el, { y: 0, scale: 1, duration: 0.43, ease: 'power2.in' }, 0.42);
  }

  const desk: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) { frames = 1284; return; }
      gsap.from('[data-enter]', { y: 26, duration: 0.55, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.to('[data-bulb]', { opacity: 0.2, duration: 0.9, ease: 'sine.inOut', stagger: { each: 0.14, repeat: -1, yoyo: true } });
      gsap.to('[data-lamp]', { scale: 1.3, opacity: 0.65, duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(() => (frames += 24), 1000);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      window.clearInterval(timer);
      events.abort();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="booth" class:dim {@attach desk}>
  <header class="marquee" data-enter>
    <div class="brand">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.1"/></svg>
      <div><strong>FRONTROW&nbsp;SOCIETY</strong><small>PRIVATE CINEMA · EST. 1979 · SEASON 47</small></div>
    </div>
    <div class="bulbs" aria-hidden="true">{#each Array(14) as _, i}<i data-bulb></i>{/each}</div>
    <div class="gate"><i data-lamp aria-hidden="true"></i><span>PROJECTION GATE · LIVE</span></div>
  </header>

  <div class="floor">
    <aside class="rail manifesto" data-enter aria-label="Society note">
      <h2>THE HOUSE RULE</h2>
      <p>A pass is a promise: one seat, one reel, lights down at 20:00 sharp. Turn your pass to read the season programme.</p>
      <div class="next">
        <h3>NEXT REELS</h3>
        <ol>
          <li><b>12</b><span>LOWWATER</span></li>
          <li><b>18</b><span>NIGHT FERRY</span></li>
          <li><b>24</b><span>EMBER LINE</span></li>
        </ol>
      </div>
      <figure class="gatefig">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" stroke-width="1.2"/>
          <circle cx="60" cy="60" r="20" fill="none" stroke="currentColor" stroke-width="1"/>
          <g stroke="currentColor" stroke-width="1">
            <path d="M60 8v24M60 88v24M8 60h24M88 60h24M23 23l17 17M80 80l17 17M97 23L80 40M40 80l-17 17"/>
          </g>
          <circle cx="60" cy="60" r="3" fill="currentColor"/>
        </svg>
        <figcaption>ANAMORPHIC GATE · 2.39:1</figcaption>
      </figure>
      <dl>
        <div><dt>Members</dt><dd>312</dd></div>
        <div><dt>Seats</dt><dd>48</dd></div>
        <div><dt>Reels / season</dt><dd>27</dd></div>
      </dl>
      <button type="button" class="lights" aria-pressed={dim} onclick={() => (dim = !dim)}>{dim ? 'HOUSE LIGHTS · UP' : 'HOUSE LIGHTS · DOWN'}</button>
    </aside>

    <section class="stage" aria-label="Season passes">
      <header class="stage-head" data-enter>
        <h2>SEASON PASSES · WINTER 47</h2>
        <span>THREE REELS · ONE SEAT EACH</span>
      </header>
      <div class="passes">
      {#each FILMS as film, i (film.no)}
        <article class="pass" data-enter>
          <div class="pass3d" bind:this={cards[i]}>
            <button type="button" class="face front art-{film.art}" inert={flipped[i]} aria-label={`Turn the ${film.title} pass to read its programme`} onclick={() => flip(i)}>
              <span class="grain" aria-hidden="true"></span>
              <span class="crest">FRONTROW · {film.no}</span>
              <span class="title">{film.title}</span>
              <span class="tag">{film.tag}</span>
              <span class="turn">TURN PASS ⟳</span>
              <span class="sheen" aria-hidden="true"></span>
            </button>
            <div class="face back" inert={!flipped[i]}>
              <h3>{film.title} <em>· {film.no}</em></h3>
              <ol>
                {#each film.program as [date, item, fmt]}
                  <li><b>{date}</b><span>{item}</span><em>{fmt}</em></li>
                {/each}
              </ol>
              <p class="seat">SEAT {film.seat} · DOORS 19:30</p>
              {#if reserved[i]}
                <p class="stamp" role="status">RESERVED ✓</p>
              {:else}
                <button type="button" class="reserve" onclick={() => (reserved[i] = true)}>RESERVE SEAT</button>
              {/if}
              <button type="button" class="return" onclick={() => flip(i)}>⟲ TURN BACK</button>
            </div>
          </div>
        </article>
      {/each}
      </div>
      <footer class="stage-foot" data-enter>
        <span>TAP A PASS TO TURN IT · PROGRAMME ON THE REVERSE</span>
        <span>DOORS 19:30 · LIGHTS 20:00</span>
      </footer>
    </section>

    <aside class="rail tonight" data-enter aria-label="Tonight at the society">
      <h2>TONIGHT</h2>
      <ol>
        <li><b>19:30</b><span>Doors · foyer bar</span></li>
        <li><b>20:00</b><span>{threading}</span></li>
        <li><b>22:10</b><span>Intro by the projectionist</span></li>
        <li><b>22:25</b><span>Reel change · intermission</span></li>
      </ol>
      <div class="code">
        <h3>HOUSE CODE</h3>
        <p>DRESS DARK · SILENCE ABSOLUTE · LATECOMERS SEATED AT REEL CHANGE</p>
      </div>
      <div class="thread">
        <span>NOW THREADING</span>
        <b>{threading}</b>
        <code>{timecode}</code>
      </div>
      <p class="note">* The secret reel is members-only. Bring your pass.</p>
    </aside>
  </div>

  <footer class="sprockets" data-enter aria-label="Film rail">
    <span>SEASON 47 · WINTER PROGRAMME</span>
    <span class="rail-holes" aria-hidden="true"></span>
    <span>{timecode} · 24 FPS</span>
  </footer>
</main>

<style>
  .booth {
    --ink: oklch(13% 0.018 55);
    --panel: oklch(18% 0.02 55);
    --bone: oklch(93% 0.02 85);
    --dim: oklch(68% 0.025 70);
    --tungsten: oklch(80% 0.13 72);
    --ember: oklch(62% 0.17 35);
    --hair: oklch(93% 0.02 85 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: linear-gradient(180deg, oklch(17% 0.025 60) 0%, var(--ink) 34%);
    color: var(--bone);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.5 ui-monospace, monospace;
    transition: filter 0.6s ease;
  }
  .booth.dim { filter: brightness(0.62); }
  .marquee { display: flex; flex-wrap: wrap; gap: 0.5rem 1.2rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; border-bottom: 1px solid var(--hair); background: oklch(15% 0.02 55 / 0.85); }
  .brand { display: flex; gap: 0.6rem; align-items: center; }
  .brand svg { width: 30px; height: 30px; color: var(--tungsten); }
  .brand strong { display: block; font: 700 clamp(1rem, 1.6vw, 1.4rem) / 1.1 Georgia, serif; letter-spacing: 0.06em; }
  .brand small { display: block; font-size: 0.54rem; letter-spacing: 0.24em; color: var(--dim); margin-top: 0.15rem; }
  .bulbs { display: none; gap: 0.55rem; }
  .bulbs i { width: 6px; height: 6px; border-radius: 50%; background: var(--tungsten); box-shadow: 0 0 6px oklch(80% 0.13 72 / 0.8); }
  .gate { display: flex; align-items: center; gap: 0.5rem; font-size: 0.58rem; letter-spacing: 0.2em; color: var(--dim); }
  .gate i { width: 9px; height: 9px; border-radius: 50%; background: var(--ember); box-shadow: 0 0 8px var(--ember); }
  .floor { min-height: 0; display: grid; grid-template-columns: 1fr; gap: 0.8rem; padding: 0.8rem; }
  .rail { display: none; flex-direction: column; gap: 0.7rem; min-height: 0; background: var(--panel); border: 1px solid var(--hair); padding: 0.9rem; }
  .rail h2 { margin: 0; font: 700 0.66rem / 1 ui-monospace, monospace; letter-spacing: 0.28em; color: var(--tungsten); }
  .manifesto p { margin: 0; color: var(--dim); font-size: 0.72rem; }
  .next { margin-top: 1rem; border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .gatefig { margin: auto 0; display: grid; justify-items: center; gap: 0.45rem; color: var(--tungsten); }
  .gatefig svg { width: clamp(80px, 12dvh, 120px); height: auto; opacity: 0.85; }
  .gatefig figcaption { font-size: 0.52rem; letter-spacing: 0.24em; color: var(--dim); }
  .next h3, .code h3 { margin: 0 0 0.4rem; font: 700 0.56rem / 1 ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .next ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; }
  .next li { display: grid; grid-template-columns: 1.6rem 1fr; gap: 0.4rem; font-size: 0.62rem; letter-spacing: 0.08em; }
  .next li b { color: var(--ember); }
  .manifesto dl { margin: 0; display: grid; gap: 0.4rem; }
  .manifesto dl div { display: flex; justify-content: space-between; border-bottom: 1px solid var(--hair); padding-bottom: 0.3rem; }
  .manifesto dt { font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--dim); }
  .manifesto dd { margin: 0; font: 700 1rem Georgia, serif; }
  .lights { min-height: 46px; border: 1px solid var(--tungsten); background: none; color: var(--tungsten); font: 700 0.62rem ui-monospace, monospace; letter-spacing: 0.18em; cursor: pointer; }
  .lights[aria-pressed='true'] { background: var(--tungsten); color: var(--ink); }
  .stage { min-height: 0; display: grid; grid-template-rows: auto 1fr auto; gap: 0.6rem; }
  .stage-head, .stage-foot { display: flex; flex-wrap: wrap; gap: 0.3rem 1rem; justify-content: space-between; font-size: 0.56rem; letter-spacing: 0.22em; color: var(--dim); }
  .stage-head h2 { margin: 0; font: 700 0.62rem / 1 ui-monospace, monospace; letter-spacing: 0.28em; color: var(--tungsten); }
  .passes { min-height: 0; display: grid; grid-auto-flow: column; grid-auto-columns: 78%; gap: 0.8rem; overflow-x: auto; scroll-snap-type: x mandatory; align-items: stretch; padding-bottom: 0.3rem; }
  .pass { scroll-snap-align: center; perspective: 1200px; height: 100%; min-width: 0; }
  .pass3d { position: relative; height: 100%; transform-style: preserve-3d; }
  .face { position: absolute; inset: 0; backface-visibility: hidden; border: 1px solid var(--hair); display: flex; flex-direction: column; overflow: hidden; }
  .front { padding: 0; cursor: pointer; text-align: left; color: var(--bone); background: var(--panel); font: inherit; }
  .front .grain { position: absolute; inset: 0; background: repeating-linear-gradient(0deg, oklch(100% 0 0 / 0.05) 0 1px, transparent 1px 3px); pointer-events: none; animation: grain 0.9s steps(3) infinite; }
  @keyframes grain { to { background-position: 0 9px; } }
  .crest { position: relative; margin: 0.8rem 0.9rem 0; font-size: 0.54rem; letter-spacing: 0.26em; color: oklch(93% 0.02 85 / 0.85); }
  .title { position: relative; margin: auto 0.9rem 0.2rem; font: 400 clamp(1.9rem, 3.4vw, 2.7rem) / 1.02 Georgia, serif; letter-spacing: -0.02em; text-shadow: 0 2px 14px oklch(8% 0.02 55 / 0.9); }
  .tag { position: relative; margin: 0 0.9rem; font-size: 0.56rem; letter-spacing: 0.24em; color: var(--tungsten); }
  .turn { position: relative; margin: 0.9rem; padding-top: 0.55rem; border-top: 1px solid oklch(93% 0.02 85 / 0.35); font-size: 0.58rem; letter-spacing: 0.22em; color: oklch(93% 0.02 85 / 0.85); }
  .sheen { position: absolute; inset: 0; background: linear-gradient(105deg, transparent 42%, oklch(97% 0.03 85 / 0.16) 50%, transparent 58%); transform: translateX(-110%); pointer-events: none; }
  .art-a { background: linear-gradient(180deg, oklch(23% 0.035 230) 0 54%, oklch(12% 0.02 230) 54% 100%); }
  .art-a::before { content: ''; position: absolute; inset: 0; background: conic-gradient(from 196deg at 78% 12%, transparent 0 8deg, oklch(85% 0.12 75 / 0.3) 8deg 13deg, transparent 13deg 360deg); }
  .art-a::after { content: ''; position: absolute; left: 0; right: 0; top: 54%; height: 2px; background: linear-gradient(90deg, transparent, oklch(85% 0.13 72 / 0.9), transparent); }
  .art-b { background: linear-gradient(180deg, oklch(16% 0.03 250) 0 62%, oklch(10% 0.02 250) 62% 100%); }
  .art-b::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 72% 20%, oklch(94% 0.02 90) 0 7px, transparent 8px), repeating-linear-gradient(180deg, transparent 0 14px, oklch(80% 0.06 240 / 0.14) 14px 15px); }
  .art-b::after { content: ''; position: absolute; left: 8%; right: 8%; top: 62%; height: 1px; background: linear-gradient(90deg, transparent, oklch(90% 0.05 240 / 0.8), transparent); }
  .art-c { background: linear-gradient(0deg, oklch(58% 0.17 45) 0%, oklch(30% 0.09 40) 26%, oklch(15% 0.03 50) 52%, oklch(12% 0.02 55) 100%); }
  .art-c::before { content: ''; position: absolute; inset: auto 0 0; height: 46%; background: oklch(10% 0.015 55); clip-path: polygon(0 62%, 9% 62%, 9% 38%, 18% 38%, 18% 55%, 30% 55%, 30% 26%, 37% 26%, 37% 48%, 52% 48%, 52% 34%, 60% 34%, 60% 58%, 74% 58%, 74% 30%, 82% 30%, 82% 52%, 100% 52%, 100% 100%, 0 100%); }
  .back { transform: rotateY(180deg); background: oklch(20% 0.02 60); padding: 0.9rem; gap: 0.55rem; }
  .back h3 { margin: 0; font: 400 1.25rem / 1.1 Georgia, serif; }
  .back h3 em { font-style: normal; font-size: 0.6rem; letter-spacing: 0.16em; color: var(--dim); }
  .back ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.4rem; }
  .back li { display: grid; grid-template-columns: 3.4rem 1fr auto; gap: 0.4rem; align-items: baseline; border-bottom: 1px solid var(--hair); padding-bottom: 0.35rem; font-size: 0.62rem; }
  .back li b { color: var(--tungsten); font-weight: 700; }
  .back li em { font-style: normal; color: var(--dim); font-size: 0.54rem; letter-spacing: 0.1em; }
  .seat { margin: auto 0 0; font-size: 0.58rem; letter-spacing: 0.18em; color: var(--dim); }
  .reserve { min-height: 46px; border: 0; background: var(--tungsten); color: var(--ink); font: 700 0.66rem ui-monospace, monospace; letter-spacing: 0.2em; cursor: pointer; }
  .stamp { margin: 0; min-height: 46px; display: grid; place-items: center; border: 2px solid var(--ember); color: var(--ember); font: 700 0.8rem ui-monospace, monospace; letter-spacing: 0.3em; transform: rotate(-2deg); animation: stamp 0.35s cubic-bezier(0.2, 1.5, 0.4, 1) both; }
  @keyframes stamp { from { opacity: 0; transform: rotate(-2deg) scale(1.7); } }
  .return { min-height: 44px; border: 1px solid var(--hair); background: none; color: var(--dim); font: 700 0.6rem ui-monospace, monospace; letter-spacing: 0.2em; cursor: pointer; }
  .tonight ol { list-style: none; margin: 0; padding: 0; flex: 1; min-height: 0; display: grid; gap: 0.45rem; align-content: space-between; }
  .tonight li { display: grid; grid-template-columns: 3rem 1fr; gap: 0.5rem; font-size: 0.66rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.35rem; }
  .tonight li b { color: var(--tungsten); }
  .code { border-top: 1px solid var(--hair); padding-top: 0.6rem; margin-top: 0.7rem; }
  .code p { margin: 0; font-size: 0.58rem; letter-spacing: 0.1em; color: var(--dim); }
  .thread { margin-top: 0.7rem; border: 1px solid var(--hair); padding: 0.6rem; display: grid; gap: 0.2rem; background: oklch(14% 0.02 55); }
  .thread span { font-size: 0.52rem; letter-spacing: 0.26em; color: var(--dim); }
  .thread b { font: 700 0.95rem Georgia, serif; letter-spacing: 0.04em; }
  .thread code { color: var(--ember); font-size: 0.72rem; }
  .note { margin: 0; font-size: 0.58rem; color: var(--dim); }
  .sprockets { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); font-size: 0.56rem; letter-spacing: 0.2em; color: var(--dim); background: oklch(15% 0.02 55 / 0.85); }
  .rail-holes { flex: 1; height: 10px; background: repeating-linear-gradient(90deg, var(--hair) 0 12px, transparent 12px 26px); }
  @media (min-width: 768px) {
    .bulbs { display: flex; }
    .passes { grid-auto-flow: row; grid-auto-columns: auto; grid-template-columns: repeat(3, minmax(0, 1fr)); overflow-x: visible; scroll-snap-type: none; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: 250px minmax(0, 1fr) 270px; padding: 1.1rem; gap: 1.1rem; }
    .rail { display: flex; }
  }
  @media (hover: hover) and (pointer: fine) {
    .pass:hover .sheen { transform: translateX(110%); transition: transform 0.7s ease; }
    .lights:hover, .return:hover { border-color: var(--tungsten); color: var(--tungsten); }
    .reserve:hover { background: var(--ember); color: var(--bone); }
  }
  @media (prefers-reduced-motion: reduce) {
    .booth, .sheen { transition: none; }
    .front .grain, .stamp { animation: none; }
  }
</style>