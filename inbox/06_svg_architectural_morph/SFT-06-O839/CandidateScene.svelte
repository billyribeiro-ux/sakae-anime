<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Fabrication　/　14</small><h1>Iris</h1></section>
<article>
 <svg role="img" aria-label="A barrel with a turning iris." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#1b5452"/><stop offset=".63" stop-color="#fe7f3f"/><stop offset="1" stop-color="#1b5452"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#1b5452"/><stop offset="1" stop-color="#b3efa1"/></linearGradient>
 </defs>
 <g class="drift"><path d="M72 68H533V535H72" fill="#1b5452"/>
    <circle cx="300" cy="300" r="220" fill="#091f25"/><g class="part"><g class="axle" style="transform-origin:300px 300px">{#each Array(11) as _, i (i)}<g transform={"rotate(" + i * 32.7273 + " 300 300)"}><path d="M296 102Q114 253 300 379Q196 213 296 102" fill="#84e3ea"/>
    <circle cx="300" cy="106" r="11" fill="#fe7f3f"/></g>{/each}</g></g><circle cx="300" cy="300" r="47" fill="#b3efa1"/>
    <circle cx="300" cy="300" r="24" fill="#091f25"/></g>
 </svg>
</article>
<aside><p>A barrel with a turning iris.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #091f25 l c h);color:#84e3ea;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#84e3ea;color:#091f25;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateX(37px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:12vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
