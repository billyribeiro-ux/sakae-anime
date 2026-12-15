<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Fabrication　/　23</small><h1>Combs</h1></section>
<figure>
 <svg role="img" aria-label="Two interlocking wheels." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#9a5a87"/><stop offset=".63" stop-color="#fa8251"/><stop offset="1" stop-color="#9a5a87"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#9a5a87"/><stop offset="1" stop-color="#fbd492"/></linearGradient>
 </defs>
 <path d="M59 232L323 38H566V565H59Z" fill="#d67656"/>
 <path d="M98 261L359 80H533V533H98Z" fill="#87394a"/>
 <path d="M11 568H598" stroke="#f8d6b4" stroke-width="23"/>
 <path d="M77 109L14 195H52L25 268L129 157H89L154 109Z" fill="#f8d6b4"/>
 <g transform="translate(75 67) scale(.79)"><g class="drift"><g transform="translate(204 383) scale(0.7258687258687259) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(26) as _, i (i)}<g transform={"rotate(" + i * 13.8462 + " 300 300)"}><path d="M278 39H322V105H278" fill="#f4dcd2"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#f4dcd2"/>
    <circle cx="300" cy="300" r="125" fill="#542740"/>
    <circle cx="300" cy="300" r="54" fill="#fa8251"/>
    <circle cx="300" cy="300" r="19" fill="#542740"/></g></g><g class="part"><g transform="translate(407 203) scale(0.4671814671814672) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(16) as _, i (i)}<g transform={"rotate(" + i * 22.5 + " 300 300)"}><path d="M278 39H322V105H278" fill="#fa8251"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#fa8251"/>
    <circle cx="300" cy="300" r="125" fill="#542740"/>
    <circle cx="300" cy="300" r="54" fill="#fa8251"/>
    <circle cx="300" cy="300" r="19" fill="#542740"/></g></g></g><circle cx="204" cy="383" r="37" fill="#9a5a87"/>
    <circle cx="407" cy="203" r="19" fill="#fbd492"/></g>
 </g></svg>
</figure>
<footer><p>Two interlocking wheels.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #542740 l c h);color:#f4dcd2;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f4dcd2;color:#542740;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.8)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}section{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
