<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let encore=$state(false);
</script>
<main class={{encore}}>
<header><small>Animal parade　§　09</small><span>Onshore</span></header>
<article>
 <svg viewBox="0 0 600 600" role="img" aria-label="a gull gliding above waves" stroke-linecap="round"><circle cx="161" cy="194" r="132" fill="#f5aa43"/>
    <path d="M0 442Q160 409 266 462T600 443L600 533L0 533" fill="#16202c"/><g class="tick"><path d="M35 436Q84 316 155 430Q93 381 35 436" fill="#fcf0d1"/>
    <path d="M417 458Q473 328 583 443Q503 399 417 458" fill="#fcf0d1"/></g><g class="wind"><path d="M26 46Q202 83 306 262Q447 155 584 203L373 309L235 410L251 344L113 368L220 306" fill="#fcf0d1"/>
    <path d="M24 43L156 94L81 107L139 155L93 152" fill="#16202c"/>
    <circle cx="408" cy="262" r="56" fill="#fcf0d1"/>
    <circle cx="427" cy="253" r="8" fill="#16202c"/>
    <path d="M448 261L520 279L445 291" fill="#f5aa43"/></g></svg>
</article>
<section><h1>Spar</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></section>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #cc391e l c h);color:#fcf0d1;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 header,section {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 header {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 section{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Space Grotesk Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 article{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#fcf0d1;color:#cc391e}}
 @media(min-width:760px) and (orientation:landscape){section{flex-direction:row} svg{width:min(52vw,71dvh)} h1{font-size:14dvh}section{flex-direction:row-reverse}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 2.76s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
