<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>The pantry　/　23</small><h1>Kiwi</h1></section>
<figure>
 <svg role="img" aria-label="Seeds radiate from a pale center." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#98bc42"/><stop offset=".63" stop-color="#966035"/><stop offset="1" stop-color="#98bc42"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#98bc42"/><stop offset="1" stop-color="#d0df72"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="300" r="243" fill="#966035"/>
    <circle cx="300" cy="300" r="212" fill="#98bc42"/>
    <circle cx="300" cy="300" r="150" fill="#d0df72"/>
    <circle cx="300" cy="300" r="74" fill="#f6e0b6"/><g class="part">{#each Array(31) as _, i (i)}<g transform={"rotate(" + i * 11.6129 + " 300 300)"}><ellipse cx="300" cy="187" rx="7" ry="21" fill="#421f33"/>
    <ellipse cx="278" cy="140" rx="4" ry="39" fill="#f6e0b6"/></g>{/each}</g></g>
 </svg>
</figure>
<footer><p>Seeds radiate from a pale center.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #421f33 l c h);color:#f6e0b6;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f6e0b6;color:#421f33;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(37deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}section{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:12vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) scale(.972)}to{transform:rotate(6deg) scale(1.03)}}
 }
</style>
