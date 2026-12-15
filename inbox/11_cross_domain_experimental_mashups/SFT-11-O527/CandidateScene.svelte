<script lang="ts">
  import '@fontsource-variable/unbounded';
 let encore=$state(false);
</script>
<main class={{encore}}>
<aside><small>Animal parade　§　02</small><span>Canopy song</span></aside>
<article>
 <svg viewBox="0 0 600 600" role="img" aria-label="a toucan on a flowering branch" stroke-linecap="round"><path d="M55 496L565 396L567 424L61 522" fill="#f98929"/>
    <path d="M182 468Q80 272 110 166Q217 304 182 468" fill="#f35e54"/>
    <circle cx="514" cy="375" r="38" fill="#f98929"/><g class="wind"><path d="M120 568Q68 454 210 157Q334 56 385 195Q458 420 266 441L226 548L200 514" fill="#081f28"/>
    <path d="M260 121Q490 93 372 348Q259 391 260 121" fill="#fdf0bd"/>
    <path d="M251 123Q513 42 557 237Q413 198 313 219" fill="#f98929"/>
    <path d="M503 124Q550 157 557 237L490 221" fill="#f35e54"/>
    <circle cx="252" cy="155" r="52" fill="#fdf0bd"/>
    <circle cx="254" cy="155" r="23" fill="#081f28"/>
    <circle cx="261" cy="147" r="6" fill="#fdf0bd"/></g><g class="tick"><path d="M123 428Q99 217 273 230Q305 414 123 428" fill="#f35e54"/>
    <path fill="none" d="M145 391L242 285" stroke="#fdf0bd" stroke-width="3"/></g></svg>
</article>
<div><h1>Bico</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></div>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #183a36 l c h);color:#fdf0bd;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 aside,div {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 aside {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 div{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Unbounded Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 article{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#fdf0bd;color:#183a36}}
 @media(min-width:760px) and (orientation:landscape){div{flex-direction:row} article{position:absolute;right:5vw;top:14dvh}svg{width:min(52vw,81dvh)} div{align-items:start;flex-direction:column;align-self:center}main{grid-template-rows:auto 1fr}h1{font-size:10vw}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 1.92s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
