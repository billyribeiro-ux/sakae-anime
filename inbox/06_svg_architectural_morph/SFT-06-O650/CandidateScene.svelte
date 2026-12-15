<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Intertidal　/　25</small><h1>Octet</h1></header>
<figure>
 <svg role="img" aria-label="Eight curls and two curious eyes." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#c04236"/><stop offset=".63" stop-color="#ff785c"/><stop offset="1" stop-color="#c04236"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#c04236"/><stop offset="1" stop-color="#f1aa75"/></linearGradient>
 </defs>
 <g class="drift"><ellipse cx="302" cy="233" rx="177" ry="157" fill="#c04236"/>
    <ellipse cx="348" cy="158" rx="63" ry="36" fill="#ff785c"/>
    <circle cx="230" cy="265" r="44" fill="#fff3ce"/>
    <circle cx="369" cy="265" r="44" fill="#fff3ce"/>
    <circle cx="239" cy="273" r="24" fill="#122637"/>
    <circle cx="378" cy="274" r="24" fill="#122637"/><g class="part">{#each Array(4) as _, i (i)}<g transform={"translate("+(50+i*53)+" "+(0+i*13)+")"}><path d="M90 278C177 534 68 484 16 401Q90 669 177 331L170 271" fill="#c04236"/></g>{/each}<g transform="translate(600 0) scale(-1 1)">{#each Array(4) as _, i (i)}<g transform={"translate("+(50+i*53)+" "+(0+i*13)+")"}><path d="M90 278C177 534 68 484 16 401Q90 669 177 331L170 271" fill="#c04236"/></g>{/each}</g></g></g>
 </svg>
</figure>
<footer><p>Eight curls and two curious eyes.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #122637 l c h);color:#fff3ce;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fff3ce;color:#122637;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(23deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,10.8vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) scale(.972)}to{transform:rotate(8deg) scale(1.03)}}
 }
</style>
