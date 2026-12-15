<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Fabrication　/　08</small><h1>Sweep</h1></section>
<article>
 <svg role="img" aria-label="A directional light test." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#e87841"/><stop offset=".63" stop-color="#78377c"/><stop offset="1" stop-color="#e87841"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#e87841"/><stop offset="1" stop-color="#ffde9a"/></linearGradient>
 </defs>
 <g class="drift"><path d="M39 300H562V305H39" fill="#f9b8be"/>
    <path d="M298 74H303V527H298" fill="#f9b8be"/>{#each Array(9) as _, i (i)}<circle cx="300" cy="300" r={i*29} fill="none" stroke-width="1" stroke="#f9b8be"/>{/each}<g class="part"><g class="axle" style="transform-origin:300px 300px"><path d="M298 300L401 69L530 211" fill="#e87841"/>
    <circle cx="300" cy="300" r="15" fill="#f9b8be"/>
    <circle cx="352" cy="421" r="23" fill="#78377c"/></g></g></g>
 </svg>
</article>
<aside><p>A directional light test.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #442552 l c h);color:#f9b8be;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f9b8be;color:#442552;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.8)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.9699999999999998s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
