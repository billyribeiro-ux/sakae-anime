<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>The pantry　/　09</small><h1>Roll</h1></div>
<figure>
 <svg role="img" aria-label="A swirl of cinnamon in soft dough." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#b97039"/><stop offset=".63" stop-color="#f9d386"/><stop offset="1" stop-color="#b97039"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#b97039"/><stop offset="1" stop-color="#eaab5a"/></linearGradient>
 </defs>
 <g class="drift"><ellipse cx="313" cy="339" rx="229" ry="181" fill="#5e2721"/>
    <ellipse cx="298" cy="284" rx="219" ry="176" fill="#b97039"/>
    <ellipse cx="298" cy="284" rx="215" ry="157" fill="#f9d386"/>
    <ellipse cx="289" cy="293" rx="186" ry="131" fill="#b97039"/>
    <ellipse cx="297" cy="311" rx="161" ry="111" fill="#5e2721"/><g class="part"><ellipse cx="306" cy="317" rx="144" ry="87" fill="#eaab5a"/>
    <ellipse cx="331" cy="308" rx="104" ry="61" fill="#5e2721"/>
    <ellipse cx="336" cy="303" rx="71" ry="36" fill="#eaab5a"/>
    <ellipse cx="315" cy="297" rx="49" ry="24" fill="#b97039"/></g><g class="still"><path fill="none" d="M216 178L436 304" stroke="#f9d386" stroke-width="4"/>
    <path fill="none" d="M110 270L358 424" stroke="#f9d386" stroke-width="4"/>
    <path fill="none" d="M248 145L497 283" stroke="#f9d386" stroke-width="4"/></g></g>
 </svg>
</figure>
<footer><p>A swirl of cinnamon in soft dough.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e1ccab l c h);color:#5e2721;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#5e2721;color:#e1ccab;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-96px) rotate(5deg)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,12vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 4.18s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-10deg) scale(.972)}to{transform:rotate(10deg) scale(1.03)}}
 }
</style>
