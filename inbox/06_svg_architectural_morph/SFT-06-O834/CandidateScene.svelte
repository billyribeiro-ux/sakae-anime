<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Fabrication　/　09</small><h1>Index</h1></div>
<figure>
 <svg role="img" aria-label="A rotating specimen tray." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#394c6b"/><stop offset=".63" stop-color="#f24b34"/><stop offset="1" stop-color="#394c6b"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#394c6b"/><stop offset="1" stop-color="#e8e1d2"/></linearGradient>
 </defs>
 <g class="drift"><path d="M242 558H358L423 321H177" fill="#17202e"/>
    <circle cx="300" cy="284" r="230" fill="#17202e"/>
    <circle cx="300" cy="284" r="196" fill="#394c6b"/><g class="part"><g class="axle" style="transform-origin:300px 284px">{#each Array(9) as _, i (i)}<g transform={"rotate(" + i * 40.0 + " 300 284)"}><circle cx="300" cy="133" r="44" fill="#e8e1d2"/>
    <circle cx="300" cy="133" r="27" fill="#f24b34"/>
    <circle cx="307" cy="118" r="8" fill="#c5ddeb"/></g>{/each}</g></g><circle cx="300" cy="284" r="72" fill="#c5ddeb"/>
    <circle cx="300" cy="284" r="56" fill="#17202e"/>
    <circle cx="300" cy="284" r="19" fill="#e8e1d2"/></g>
 </svg>
</figure>
<footer><p>A rotating specimen tray.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #c5ddeb l c h);color:#17202e;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#17202e;color:#c5ddeb;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateX(37px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,10.8vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 4.18s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
