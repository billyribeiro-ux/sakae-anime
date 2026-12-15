<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Fabrication　/　21</small><h1>Coin</h1></div>
<figure>
 <svg role="img" aria-label="A test token in a steel press." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#877461"/><stop offset=".63" stop-color="#e95738"/><stop offset="1" stop-color="#877461"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#877461"/><stop offset="1" stop-color="#ffe292"/></linearGradient>
 </defs>
 <g class="drift"><path d="M75 125H525V476H75" fill="#3d2c26"/>
    <path d="M121 162H495V442H121" fill="#877461"/>
    <circle cx="300" cy="300" r="168" fill="#e8caa6"/><g class="part"><g class="axle" style="transform-origin:300px 300px"><circle cx="300" cy="300" r="144" fill="#e95738"/>
    <circle cx="300" cy="300" r="127" fill="#ffe292"/>{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 300 300)"}><path d="M298 184L338 261L300 243L254 283" fill="#3d2c26"/></g>{/each}</g></g></g>
 </svg>
</figure>
<footer><p>A test token in a steel press.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e8caa6 l c h);color:#3d2c26;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#3d2c26;color:#e8caa6;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-38px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,12vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
