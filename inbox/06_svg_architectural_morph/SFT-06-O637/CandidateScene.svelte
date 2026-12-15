<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Intertidal　/　12</small><h1>Reed</h1></div>
<article>
 <svg role="img" aria-label="A shrimp drawn in coral arcs." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#ff7a57"/><stop offset=".63" stop-color="#d13c3b"/><stop offset="1" stop-color="#ff7a57"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#ff7a57"/><stop offset="1" stop-color="#ffdb90"/></linearGradient>
 </defs>
 <circle cx="300" cy="300" r="271" fill="#d13c3b"/>
    <circle cx="300" cy="300" r="232" fill="#721f36"/><g transform="translate(300 300) scale(0.81) translate(-300 -300)"><g class="drift"><path d="M435 360C558 38 50 119 60 311Q168 143 434 360" fill="#ff7a57"/>
    <circle cx="173" cy="218" r="33" fill="#ffdb90"/>
    <circle cx="168" cy="219" r="18" fill="#721f36"/>
    <path fill="none" d="M76 285Q-1 122 185 83" stroke="#ffdb90" stroke-width="4"/>
    <path fill="none" d="M129 237Q232 16 389 76" stroke="#ffdb90" stroke-width="4"/><g class="part"><path d="M360 252Q538 355 221 466L97 401L155 555Q597 529 450 263" fill="#ff7a57"/>
    <path d="M296 459Q486 386 407 285" fill="#d13c3b"/>{#each Array(6) as _, i (i)}<g transform={"translate("+(0+i*26)+" "+(0+i*0)+")"}><path fill="none" d="M180 209Q231 268 231 342" stroke="#ffdb90" stroke-width="3"/></g>{/each}</g></g></g>
 </svg>
</article>
<aside><p>A shrimp drawn in coral arcs.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #721f36 l c h);color:#f6d4a5;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f6d4a5;color:#721f36;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.14)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}div{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) scale(.972)}to{transform:rotate(4deg) scale(1.03)}}
 }
</style>
