<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Intertidal　/　21</small><h1>Puff</h1></div>
<figure>
 <svg role="img" aria-label="The bristling pufferfish." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#ffaa36"/><stop offset=".63" stop-color="#fbd67f"/><stop offset="1" stop-color="#ffaa36"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#ffaa36"/><stop offset="1" stop-color="#c05429"/></linearGradient>
 </defs>
 {#each Array(14) as _, i (i)}<circle fill="none" stroke="#fbd67f" stroke-width="3" cx={300+248*Math.cos(i*2.4)} cy={300+255*Math.sin(i*2.4)} r={5+i%6*4}/>{/each}<g class="drift">{#each Array(23) as _, i (i)}<g transform={"rotate(" + i * 15.6522 + " 300 300)"}><path d="M291 158L305 49L329 158" fill="#20384b"/></g>{/each}<circle cx="300" cy="300" r="178" fill="#ffaa36"/>
    <ellipse cx="302" cy="379" rx="149" ry="96" fill="#fbd67f"/>
    <circle cx="193" cy="273" r="42" fill="#20384b"/>
    <circle cx="386" cy="273" r="42" fill="#20384b"/>
    <circle cx="217" cy="273" r="12" fill="#cae8df"/>
    <circle cx="407" cy="272" r="12" fill="#cae8df"/><g class="part"><ellipse cx="300" cy="333" rx="58" ry="29" fill="#c05429"/>
    <ellipse cx="300" cy="333" rx="38" ry="7" fill="#20384b"/>
    <circle cx="286" cy="177" r="13" fill="#c05429"/>
    <circle cx="339" cy="191" r="16" fill="#c05429"/>
    <circle cx="266" cy="219" r="9" fill="#c05429"/></g></g>
 </svg>
</figure>
<footer><p>The bristling pufferfish.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #cae8df l c h);color:#20384b;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#20384b;color:#cae8df;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(23deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,12vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) scale(.972)}to{transform:rotate(4deg) scale(1.03)}}
 }
</style>
