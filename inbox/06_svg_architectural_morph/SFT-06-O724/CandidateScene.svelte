<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>The pantry　/　24</small><h1>Sundae</h1></div>
<article>
 <svg role="img" aria-label="One generous scoop." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#d68536"/><stop offset=".63" stop-color="#f798b3"/><stop offset="1" stop-color="#d68536"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#d68536"/><stop offset="1" stop-color="#51261d"/></linearGradient>
 </defs>
 <g class="drift"><path d="M204 251H408L287 575" fill="#d68536"/>
    <circle cx="295" cy="233" r="143" fill="#fbeac9"/>
    <circle cx="300" cy="177" r="131" fill="#f798b3"/><g class="part"><path d="M312 77Q435 39 423 209Q311 156 305 225Q306 279 275 278Q222 214 189 191Q161 67 312 77" fill="#51261d"/>
    <circle cx="300" cy="67" r="43" fill="#c44333"/></g></g>
 </svg>
</article>
<aside><p>One generous scoop.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #c44333 l c h);color:#fbeac9;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fbeac9;color:#c44333;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(-58px,-53px) scale(.85)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:9.0vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) scale(.972)}to{transform:rotate(7deg) scale(1.03)}}
 }
</style>
