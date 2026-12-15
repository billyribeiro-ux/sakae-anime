<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Intertidal　/　17</small><h1>Prawn</h1></section>
<figure>
 <svg role="img" aria-label="A tiny traveler wears a striped suit." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f47346"/><stop offset=".63" stop-color="#cf3329"/><stop offset="1" stop-color="#f47346"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f47346"/><stop offset="1" stop-color="#ffb174"/></linearGradient>
 </defs>
 <g class="drift"><ellipse cx="316" cy="287" rx="184" ry="82" fill="#edf3d3"/>
    <path d="M188 297L31 165L84 268L22 398L203 338" fill="#f47346"/>
    <circle cx="477" cy="266" r="74" fill="#f47346"/>
    <circle cx="519" cy="264" r="19" fill="#213836"/>
    <path fill="none" d="M463 209Q554 15 173 94" stroke="#f47346" stroke-width="4"/><g class="part">{#each Array(5) as _, i (i)}<g transform={"translate("+(0+i*42)+" "+(0+i*0)+")"}><path d="M220 214L256 201L277 363L244 363" fill="#cf3329"/>
    <path fill="none" d="M263 353L231 431L201 461" stroke="#f47346" stroke-width="5"/></g>{/each}</g></g>
 </svg>
</figure>
<footer><p>A tiny traveler wears a striped suit.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #213836 l c h);color:#edf3d3;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#edf3d3;color:#213836;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(23deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,10.8vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.9699999999999998s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-9deg) scale(.972)}to{transform:rotate(9deg) scale(1.03)}}
 }
</style>
