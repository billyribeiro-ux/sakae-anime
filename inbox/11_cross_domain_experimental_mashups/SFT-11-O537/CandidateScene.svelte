<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let encore=$state(false);
</script>
<main class={{encore}}>
<aside><small>Animal parade　§　12</small><span>Pink salt</span></aside>
<article>
 <svg viewBox="0 0 600 600" role="img" aria-label="a dancing flamingo" stroke-linecap="round"><circle cx="300" cy="300" r="245" fill="#f7bd41"/>
    <path fill="none" d="M319 323L333 563" stroke="#fd7195" stroke-width="8"/>
    <path fill="none" d="M255 347L124 446L294 508" stroke="#fd7195" stroke-width="8"/><g class="wind"><path fill="none" d="M62 327L213 286" stroke="#fd7195" stroke-width="45"/>
    <path d="M12 286Q96 476 357 393Q467 354 374 279Q266 205 12 286" fill="#fd7195"/>
    <path fill="none" d="M370 349Q446 311 355 210T449 119" stroke="#fd7195" stroke-width="45"/>
    <circle cx="452" cy="137" r="73" fill="#fd7195"/>
    <path d="M511 114Q597 146 518 226L467 182" fill="#ffe5bf"/>
    <path d="M518 226L491 203L558 167" fill="#170e30"/>
    <circle cx="464" cy="120" r="14" fill="#170e30"/></g><g class="tick"><path d="M73 303Q189 434 302 294Q233 230 73 303" fill="#ffe5bf"/></g></svg>
</article>
<section><h1>Rita</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></section>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #224ca5 l c h);color:#ffe5bf;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 aside,section {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 aside {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 section{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Bricolage Grotesque Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 article{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#ffe5bf;color:#224ca5}}
 @media(min-width:760px) and (orientation:landscape){section{flex-direction:row} article{position:absolute;right:5vw;top:14dvh}svg{width:min(52vw,81dvh)} section{align-items:start;flex-direction:column;align-self:center}main{grid-template-rows:auto 1fr}h1{font-size:10vw}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 3.12s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
