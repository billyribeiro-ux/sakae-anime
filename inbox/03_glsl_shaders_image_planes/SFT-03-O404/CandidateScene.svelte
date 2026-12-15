<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { source } from './plate';
  import type { Attachment } from 'svelte/attachments';
  let playing = $state(false);
  let position = $state(0);
  let rate = $state(1);
  const reel: Attachment<HTMLVideoElement> = video => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => { playing = !media.matches && !document.hidden; };
    sync();
    media.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      video.pause();
      media.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  };
</script>
<main>
  <header><small>Motion archive　 /　04</small><small>NASA / JPL-Caltech</small></header>
  <article>
    <video {@attach reel} muted loop playsinline src={source} aria-label="Curiosity on the move"
      bind:paused={() => !playing, paused => playing = !paused}
      bind:currentTime={position} bind:playbackRate={rate}></video>
    <div><h1>Tread</h1><p>Curiosity on the move</p></div>
  </article>
  <footer>
    <button onclick={() => playing = !playing}>{playing ? 'Pause' : 'Play'}</button>
    <input type="range" min="0" max="6.98" step=".01" bind:value={position} aria-label="Seek film" />
    <button aria-label="Playback speed" onclick={() => rate = rate===1 ? .5 : rate===.5 ? 2 : 1}>{rate}×</button>
  </footer>
</main>
<style>
  main {--tone:oklch(from #fa5122 l c h);--ink:oklch(from #18100d l c h);--spot:oklch(from #fff4a3 l c h);background:var(--tone);color:var(--ink);position:relative;isolation:isolate;min-height:100dvh;overflow:clip;font:500 13px/1.4 system-ui}
  h1 {font:730 clamp(3.4rem,16vw,16rem)/.93 'Unbounded Variable',serif;letter-spacing:-.063em;margin:0}
  small {font:500 11px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em}
  button,input {min-width:48px;min-height:46px;cursor:pointer;color:inherit;accent-color:var(--spot)}
  button {padding:0 1.4em;border:1px solid;border-radius:3em;background:transparent;font:inherit}
  :focus-visible {outline:3px double currentColor;outline-offset:3px}
  @media (hover: hover) and (pointer: fine) {button:hover{box-shadow:inset 0 0 0 1px}}

  main {display:grid;grid-template-rows:auto 1fr auto;gap:3dvh;padding:4dvh 5vw}
  header,footer {display:flex;align-items:center;justify-content:space-between;gap:.8rem}
  input {width:20%;flex:1}
  article {position:relative;display:grid;gap:1.5rem;align-content:center}
  video {width:100%;height:44dvh;object-fit:cover}
  p {font-size:clamp(1rem,1.8vw,1.5rem);margin:.7rem 0 0}
  @media(min-width:768px){ h1{font-size:min(12vw,20dvh)} }
  article{border-block:2px solid;padding-block:3vh} video{clip-path:polygon(12% 0,100% 0,88% 100%,0 100%)} @media(min-width:920px){article{grid-template-columns:1fr 49%;align-items:center}div{grid-area:1/1}video{height:60dvh} h1{font-size:10vw}}
</style>
