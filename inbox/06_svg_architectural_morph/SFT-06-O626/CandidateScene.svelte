<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Intertidal　/　01</small><h1>Aurelia</h1></header>
<figure>
 <svg role="img" aria-label="A bell trails ribbons of light." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#9986ee"/><stop offset=".63" stop-color="#f6a3de"/><stop offset="1" stop-color="#9986ee"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#9986ee"/><stop offset="1" stop-color="#fff2be"/></linearGradient>
 </defs>
 <circle cx="300" cy="300" r="271" fill="#f6a3de"/>
    <circle cx="300" cy="300" r="232" fill="#171235"/><g transform="translate(300 300) scale(0.81) translate(-300 -300)"><g class="drift">{#each Array(7) as _, i (i)}<g transform={"translate("+(0+i*39)+" "+(0+i*0)+")"}><path fill="none" d="M173 293Q221 321 189 407T179 559" stroke="#f6a3de" stroke-width="6"/></g>{/each}<g class="part"><path fill="url(#tone)" d="M63 285C76 -45 514 -42 537 285Q488 353 439 285T341 285T243 285T145 285T63 285"/><circle cx="207" cy="236" r="17" fill="#171235"/>
    <circle cx="405" cy="236" r="17" fill="#171235"/>
    <circle cx="281" cy="157" r="56" fill="#fff2be"/>
    <circle cx="301" cy="132" r="28" fill="#f6a3de"/></g></g></g>
 </svg>
</figure>
<footer><p>A bell trails ribbons of light.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #171235 l c h);color:#e9d7ff;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,14.86vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#e9d7ff;color:#171235;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(23deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,7.71vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) scale(.972)}to{transform:rotate(2deg) scale(1.03)}}
 }
</style>
