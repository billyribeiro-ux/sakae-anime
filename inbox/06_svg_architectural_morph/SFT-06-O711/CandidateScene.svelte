<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>The pantry　/　11</small><h1>Broth</h1></section>
<figure>
 <svg role="img" aria-label="A tangle of noodles at dusk." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f05937"/><stop offset=".63" stop-color="#f9f2da"/><stop offset="1" stop-color="#f05937"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f05937"/><stop offset="1" stop-color="#499575"/></linearGradient>
 </defs>
 <g class="drift"><path d="M40 279Q300 243 559 279Q510 531 301 531Q66 494 40 279" fill="#f9f2da"/>
    <ellipse cx="300" cy="274" rx="255" ry="70" fill="#f05937"/>
    <ellipse cx="300" cy="276" rx="210" ry="48" fill="#f5cb85"/>
    <ellipse cx="188" cy="283" rx="36" ry="18" fill="#499575"/>
    <ellipse cx="351" cy="291" rx="46" ry="23" fill="#499575"/><g class="part"><path d="M108 194L534 84L541 99L111 208" fill="#499575"/>
    <path d="M100 213L548 113L555 125L103 228" fill="#499575"/>{#each Array(8) as _, i (i)}<path transform={"translate("+i*11+" 0)"} d="M159 198Q205 255 158 286" stroke="#f5cb85" stroke-width="7" fill="none"/>{/each}</g></g>
 </svg>
</figure>
<footer><p>A tangle of noodles at dusk.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #181829 l c h);color:#f5cb85;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f5cb85;color:#181829;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(37deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,10.8vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) scale(.972)}to{transform:rotate(3deg) scale(1.03)}}
 }
</style>
