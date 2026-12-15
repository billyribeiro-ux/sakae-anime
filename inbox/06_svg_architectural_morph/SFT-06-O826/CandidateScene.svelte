<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Fabrication　/　01</small><h1>Idler</h1></header>
<figure>
 <svg role="img" aria-label="The three wheels of a clock." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#727fa9"/><stop offset=".63" stop-color="#e05c28"/><stop offset="1" stop-color="#727fa9"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#727fa9"/><stop offset="1" stop-color="#f3a344"/></linearGradient>
 </defs>
 <g class="drift"><g transform="translate(203 239) scale(0.6525096525096525) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 300 300)"}><path d="M278 39H322V105H278" fill="#1f2334"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#1f2334"/>
    <circle cx="300" cy="300" r="125" fill="#e8e4c9"/>
    <circle cx="300" cy="300" r="54" fill="#e05c28"/>
    <circle cx="300" cy="300" r="19" fill="#e8e4c9"/></g></g><g transform="translate(403 433) scale(0.42084942084942084) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(10) as _, i (i)}<g transform={"rotate(" + i * 36.0 + " 300 300)"}><path d="M278 39H322V105H278" fill="#727fa9"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#727fa9"/>
    <circle cx="300" cy="300" r="125" fill="#e8e4c9"/>
    <circle cx="300" cy="300" r="54" fill="#e05c28"/>
    <circle cx="300" cy="300" r="19" fill="#e8e4c9"/></g></g><g class="part"><g transform="translate(443 168) scale(0.32432432432432434) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(9) as _, i (i)}<g transform={"rotate(" + i * 40.0 + " 300 300)"}><path d="M278 39H322V105H278" fill="#e05c28"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#e05c28"/>
    <circle cx="300" cy="300" r="125" fill="#e8e4c9"/>
    <circle cx="300" cy="300" r="54" fill="#e05c28"/>
    <circle cx="300" cy="300" r="19" fill="#e8e4c9"/></g></g></g></g>
 </svg>
</figure>
<footer><p>The three wheels of a clock.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e8e4c9 l c h);color:#1f2334;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#1f2334;color:#e8e4c9;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-38px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,10.8vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
