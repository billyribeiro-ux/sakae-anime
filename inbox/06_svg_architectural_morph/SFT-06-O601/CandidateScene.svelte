<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Petal atlas　/　01</small><h1>Cosmos</h1></header>
<figure>
 <svg role="img" aria-label="A scalloped ring around a pinwheel of pollen." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#fdc4b3"/><stop offset=".63" stop-color="#e96456"/><stop offset="1" stop-color="#fdc4b3"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#fdc4b3"/><stop offset="1" stop-color="#f29847"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="300" r="282" fill="#e96456"/>
    <circle cx="300" cy="300" r="279" fill="#0c3332"/><g transform="translate(300 300) scale(0.91) translate(-300 -300)">{#each Array(8) as _, i (i)}<g transform={"rotate(" + i * 45.0 + " 300 300)"}><g class="part"><path d="M300 311C192 151 179 4 289 71Q385 16 379 149L310 304Z" fill="url(#tone)" stroke="#0c3332" stroke-width="1.6"/></g></g>{/each}<g transform="translate(300 300) scale(1.13) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#ffeab1"/>
    <circle cx="300" cy="300" r="46" fill="#f29847"/>{#each Array(12) as _, i (i)}<g transform={"rotate(" + i * 30.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#fdc4b3"/>
    <circle cx="294" cy="269" r="4" fill="#0c3332"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#ffeab1"/></g></g></g></g>
 </svg>
</figure>
<footer><p>A scalloped ring around a pinwheel of pollen.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #0c3332 l c h);color:#ffeab1;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,17.33vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffeab1;color:#0c3332;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,9.0vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) scale(.972)}to{transform:rotate(2deg) scale(1.03)}}
 }
</style>
