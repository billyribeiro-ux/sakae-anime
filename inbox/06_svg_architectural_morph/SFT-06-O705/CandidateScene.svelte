<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>The pantry　/　05</small><h1>Citrus</h1></section>
<figure>
 <svg role="img" aria-label="Cross sections of bitter orange." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f95c17"/><stop offset=".63" stop-color="#ffecd2"/><stop offset="1" stop-color="#f95c17"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f95c17"/><stop offset="1" stop-color="#fcaa18"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="229" cy="351" r="199" fill="#ffd55f"/>
    <circle cx="229" cy="351" r="183" fill="#ffecd2"/><g transform="translate(229 351) scale(0.77) translate(-300 -300)">{#each Array(9) as _, i (i)}<g transform={"rotate(" + i * 40.0 + " 300 300)"}><path d="M295 282L235 99Q300 79 354 96" fill="#f95c17"/></g>{/each}</g><g class="part"><circle cx="424" cy="192" r="150" fill="#f95c17"/>
    <circle cx="424" cy="192" r="136" fill="#ffecd2"/><g transform="translate(424 192) scale(0.54) translate(-300 -300)">{#each Array(8) as _, i (i)}<g transform={"rotate(" + i * 45.0 + " 300 300)"}><path d="M295 282L227 92Q300 73 366 91" fill="#fcaa18"/></g>{/each}</g></g></g>
 </svg>
</figure>
<footer><p>Cross sections of bitter orange.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #25407d l c h);color:#ffd55f;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffd55f;color:#25407d;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-96px) rotate(5deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 section{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,9.0vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) scale(.972)}to{transform:rotate(6deg) scale(1.03)}}
 }
</style>
