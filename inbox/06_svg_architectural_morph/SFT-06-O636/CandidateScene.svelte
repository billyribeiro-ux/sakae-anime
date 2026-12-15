<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Intertidal　/　11</small><h1>Fan</h1></section>
<figure>
 <svg role="img" aria-label="A scallop in apricot and rust." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#e0522d"/><stop offset=".63" stop-color="#a5383a"/><stop offset="1" stop-color="#e0522d"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#e0522d"/><stop offset="1" stop-color="#f9bf65"/></linearGradient>
 </defs>
 <g class="drift"><path d="M139 513L189 397H424L456 513" fill="#a5383a"/>
    <path d="M317 497C-80 261 50 75 304 66Q688 60 317 497" fill="#e0522d"/><g class="part"><g transform="rotate(-55 300 491)">{#each Array(14) as _, i (i)}<g transform={"rotate(" + i * 8.2143 + " 300 491)"}><path d="M300 498Q232 72 301 103Q355 133 300 498" fill="#e0522d"/>
    <path d="M300 498Q262 150 301 103" fill="#f9bf65"/></g>{/each}</g></g></g>
 </svg>
</figure>
<footer><p>A scallop in apricot and rust.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #ffdbbb l c h);color:#552439;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#552439;color:#ffdbbb;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-32px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,12vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) scale(.972)}to{transform:rotate(3deg) scale(1.03)}}
 }
</style>
