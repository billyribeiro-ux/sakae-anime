<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Fabrication　/　03</small><h1>Scout</h1></div>
<figure>
 <svg role="img" aria-label="A binocular scanning head." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#fff7c4"/><stop offset=".63" stop-color="#ffb426"/><stop offset="1" stop-color="#fff7c4"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#fff7c4"/><stop offset="1" stop-color="#af3933"/></linearGradient>
 </defs>
 <g class="drift"><path d="M224 374H376V496H497V532H103V496H224" fill="#251c1c"/>
    <path d="M39 142H554V384H39" fill="#251c1c"/>
    <circle cx="172" cy="263" r="109" fill="#fff7c4"/>
    <circle cx="429" cy="263" r="109" fill="#fff7c4"/>
    <circle cx="172" cy="263" r="76" fill="#251c1c"/>
    <circle cx="429" cy="263" r="76" fill="#251c1c"/><g class="part"><g class="axle" style="transform-origin:172px 263px"><circle cx="144" cy="231" r="28" fill="#ffb426"/></g><g class="axle" style="transform-origin:429px 263px"><circle cx="450" cy="282" r="29" fill="#ffb426"/></g></g><circle cx="300" cy="103" r="32" fill="#251c1c"/>
    <path fill="none" d="M300 103V174" stroke="#251c1c" stroke-width="8"/></g>
 </svg>
</figure>
<footer><p>A binocular scanning head.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #ec603a l c h);color:#251c1c;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#251c1c;color:#ec603a;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.8)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,10.8vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
