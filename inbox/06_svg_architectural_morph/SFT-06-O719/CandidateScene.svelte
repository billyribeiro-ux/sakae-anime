<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>The pantry　/　19</small><h1>Flan</h1></header>
<figure>
 <svg role="img" aria-label="Caramel wobbles in a shallow plate." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#ec9f35"/><stop offset=".63" stop-color="#a24722"/><stop offset="1" stop-color="#ec9f35"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#ec9f35"/><stop offset="1" stop-color="#fa9843"/></linearGradient>
 </defs>
 <g class="drift"><ellipse cx="300" cy="434" rx="273" ry="94" fill="#fce9c4"/>
    <ellipse cx="300" cy="424" rx="224" ry="61" fill="#a24722"/>
    <path d="M112 407L168 176H439L483 407Q335 486 112 407" fill="#ec9f35"/><g class="part"><ellipse cx="300" cy="179" rx="139" ry="61" fill="#a24722"/>
    <path d="M166 170L155 287Q182 339 208 224Q269 244 350 206Q394 319 425 230L431 172" fill="#a24722"/>
    <ellipse cx="284" cy="155" rx="63" ry="8" fill="#fce9c4"/></g></g>
 </svg>
</figure>
<footer><p>Caramel wobbles in a shallow plate.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #512a23 l c h);color:#fce9c4;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fce9c4;color:#512a23;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(37deg)}
 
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
