<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Fabrication　/　15</small><h1>Relay</h1></div>
<figure>
 <svg role="img" aria-label="A brass contact on a split rail." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#945531"/><stop offset=".63" stop-color="#e14720"/><stop offset="1" stop-color="#945531"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#945531"/><stop offset="1" stop-color="#eaddba"/></linearGradient>
 </defs>
 <g class="drift"><path d="M154 95H552V119H154" fill="#101f27"/>
    <path d="M38 466H430V494H38" fill="#101f27"/><g transform="translate(222 295) scale(0.6525096525096525) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(13) as _, i (i)}<g transform={"rotate(" + i * 27.6923 + " 300 300)"}><path d="M278 39H322V105H278" fill="#101f27"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#101f27"/>
    <circle cx="300" cy="300" r="125" fill="#f5b842"/>
    <circle cx="300" cy="300" r="54" fill="#e14720"/>
    <circle cx="300" cy="300" r="19" fill="#f5b842"/></g></g><g class="part"><g class="axle" style="transform-origin:222px 295px"><path d="M254 254L511 395L457 428L212 311" fill="#eaddba"/>
    <circle cx="222" cy="295" r="56" fill="#e14720"/>
    <circle cx="222" cy="295" r="25" fill="#101f27"/></g></g></g>
 </svg>
</figure>
<footer><p>A brass contact on a split rail.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f5b842 l c h);color:#101f27;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#101f27;color:#f5b842;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.17)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}div{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
