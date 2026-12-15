<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Intertidal　/　22</small><h1>Squall</h1></header>
<article>
 <svg role="img" aria-label="Two colors of drifting algae." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#349877"/><stop offset=".63" stop-color="#6db48a"/><stop offset="1" stop-color="#349877"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#349877"/><stop offset="1" stop-color="#d3e463"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(5) as _, i (i)}<g transform={"translate("+(0+i*90)+" "+(0+i*0)+")"}><path d="M20 540Q193 397 71 138Q224 329 108 547" fill="#6db48a"/></g>{/each}<g class="part">{#each Array(5) as _, i (i)}<g transform={"translate("+(0+i*84)+" "+(0+i*-4)+")"}><path d="M189 524Q104 386 182 68Q53 377 166 513" fill="#f3cf73"/>
    <ellipse cx="152" cy="129" rx="23" ry="43" fill="#f3cf73"/></g>{/each}</g></g>
 </svg>
</article>
<aside><p>Two colors of drifting algae.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #122f2f l c h);color:#f3cf73;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f3cf73;color:#122f2f;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.87) rotate(-7deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:9.0vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) scale(.972)}to{transform:rotate(5deg) scale(1.03)}}
 }
</style>
