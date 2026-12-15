<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>The pantry　/　16</small><h1>Eggplant</h1></header>
<article>
 <svg role="img" aria-label="Glossy aubergine." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#4f2455"/><stop offset=".63" stop-color="#672871"/><stop offset="1" stop-color="#4f2455"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#4f2455"/><stop offset="1" stop-color="#466529"/></linearGradient>
 </defs>
 <g class="drift"><path d="M400 148Q543 331 282 511C62 617 17 325 143 309Q307 291 356 143" fill="#4f2455"/>
    <ellipse cx="217" cy="405" rx="98" ry="75" fill="#672871"/>
    <ellipse cx="151" cy="373" rx="17" ry="26" fill="#e49361"/><g class="part"><path d="M288 203Q297 97 393 129L421 32L454 54L416 135L536 212L403 193L390 275L372 184" fill="#466529"/></g></g>
 </svg>
</article>
<aside><p>Glossy aubergine.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e49361 l c h);color:#212526;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,13.0vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#212526;color:#e49361;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(-58px,-53px) scale(.85)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:6.75vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) scale(.972)}to{transform:rotate(8deg) scale(1.03)}}
 }
</style>
