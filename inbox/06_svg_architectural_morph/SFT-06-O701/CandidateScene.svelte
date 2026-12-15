<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>The pantry　/　01</small><h1>Yolk</h1></header>
<figure>
 <svg role="img" aria-label="A sunny side up breakfast." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#ffbb25"/><stop offset=".63" stop-color="#e89b23"/><stop offset="1" stop-color="#ffbb25"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#ffbb25"/><stop offset="1" stop-color="#2d3120"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="327" r="248" fill="#2d3120"/>
    <circle cx="300" cy="318" r="239" fill="#fff4d5"/>
    <circle cx="300" cy="318" r="221" fill="#285854"/>
    <path d="M211 144Q346 82 400 221C509 271 508 408 390 444Q157 509 147 356Q91 254 211 144" fill="#fff4d5"/><g class="part"><circle cx="311" cy="308" r="99" fill="#e89b23"/>
    <circle cx="310" cy="290" r="93" fill="#ffbb25"/>
    <circle cx="261" cy="241" r="22" fill="#fff4d5"/></g><g class="still"><circle cx="156" cy="251" r="7" fill="#2d3120"/>
    <circle cx="191" cy="252" r="4" fill="#2d3120"/>
    <circle cx="172" cy="266" r="5" fill="#2d3120"/>
    <circle cx="228" cy="372" r="6" fill="#2d3120"/>
    <circle cx="212" cy="385" r="4" fill="#2d3120"/></g></g>
 </svg>
</figure>
<footer><p>A sunny side up breakfast.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #285854 l c h);color:#fff4d5;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fff4d5;color:#285854;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-96px) rotate(5deg)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,12vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) scale(.972)}to{transform:rotate(2deg) scale(1.03)}}
 }
</style>
