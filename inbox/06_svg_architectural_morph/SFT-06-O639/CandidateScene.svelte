<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Intertidal　/　14</small><h1>Pearl</h1></section>
<article>
 <svg role="img" aria-label="A little moon inside an oyster." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#a66d66"/><stop offset=".63" stop-color="#ebbaa6"/><stop offset="1" stop-color="#a66d66"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#a66d66"/><stop offset="1" stop-color="#ef6a57"/></linearGradient>
 </defs>
 <g class="drift"><path d="M291 495Q-24 582 57 309Q212 22 393 127Q634 161 512 457Q444 527 291 495" fill="#a66d66"/>
    <ellipse cx="288" cy="335" rx="196" ry="142" fill="#ebbaa6"/>
    <ellipse cx="319" cy="326" rx="160" ry="106" fill="#261f27"/><g class="part"><circle cx="322" cy="311" r="92" fill="url(#wash)"/><circle cx="276" cy="283" r="26" fill="#fbeddd"/>
    <circle cx="332" cy="244" r="9" fill="#fbeddd"/></g></g>
 </svg>
</article>
<aside><p>A little moon inside an oyster.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #261f27 l c h);color:#fbeddd;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fbeddd;color:#261f27;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.87) rotate(-7deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:10.8vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) scale(.972)}to{transform:rotate(6deg) scale(1.03)}}
 }
</style>
