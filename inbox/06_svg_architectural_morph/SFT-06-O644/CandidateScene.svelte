<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Intertidal　/　19</small><h1>Tang</h1></header>
<figure>
 <svg role="img" aria-label="A thread of gold among the blues." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#0189be"/><stop offset=".63" stop-color="#1549a7"/><stop offset="1" stop-color="#0189be"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#0189be"/><stop offset="1" stop-color="#f6ac1a"/></linearGradient>
 </defs>
 <g transform="translate(314 269) scale(0.72) translate(-300 -300)"><g class="drift"><path d="M182 308Q354 88 552 361Q310 474 182 308L93 426L79 171" fill="#0189be"/>
    <ellipse cx="393" cy="294" rx="61" ry="48" fill="#1549a7"/>
    <circle cx="495" cy="319" r="18" fill="#f6ac1a"/>
    <circle cx="494" cy="319" r="10" fill="#022943"/><g class="part"><path d="M190 315L33 418L63 233" fill="#f6ac1a"/>
    <path d="M176 309Q253 194 408 253Q283 314 453 363Q223 400 176 309" fill="#022943"/>
    <ellipse cx="323" cy="292" rx="58" ry="19" fill="#f6ac1a"/></g></g></g><g transform="translate(119 458) scale(0.32) translate(-300 -300)"><g class="drift"><path d="M182 308Q354 88 552 361Q310 474 182 308L93 426L79 171" fill="#0189be"/>
    <ellipse cx="393" cy="294" rx="61" ry="48" fill="#1549a7"/>
    <circle cx="495" cy="319" r="18" fill="#f6ac1a"/>
    <circle cx="494" cy="319" r="10" fill="#022943"/><g class="part"><path d="M190 315L33 418L63 233" fill="#f6ac1a"/>
    <path d="M176 309Q253 194 408 253Q283 314 453 363Q223 400 176 309" fill="#022943"/>
    <ellipse cx="323" cy="292" rx="58" ry="19" fill="#f6ac1a"/></g></g></g><g transform="translate(428 511) scale(0.22) translate(-300 -300)"><g class="drift"><path d="M182 308Q354 88 552 361Q310 474 182 308L93 426L79 171" fill="#0189be"/>
    <ellipse cx="393" cy="294" rx="61" ry="48" fill="#1549a7"/>
    <circle cx="495" cy="319" r="18" fill="#f6ac1a"/>
    <circle cx="494" cy="319" r="10" fill="#022943"/><g class="part"><path d="M190 315L33 418L63 233" fill="#f6ac1a"/>
    <path d="M176 309Q253 194 408 253Q283 314 453 363Q223 400 176 309" fill="#022943"/>
    <ellipse cx="323" cy="292" rx="58" ry="19" fill="#f6ac1a"/></g></g></g>
 </svg>
</figure>
<footer><p>A thread of gold among the blues.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #022943 l c h);color:#fdf7be;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fdf7be;color:#022943;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-32px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,12vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) scale(.972)}to{transform:rotate(2deg) scale(1.03)}}
 }
</style>
