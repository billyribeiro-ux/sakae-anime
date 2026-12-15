<script lang="ts">
  import '@fontsource-variable/unbounded';
 let encore=$state(false);
</script>
<main class={{encore}}>
<header><small>Animal parade　§　07</small><span>Foxglove</span></header>
<article>
 <svg viewBox="0 0 600 600" role="img" aria-label="a curled fox resting under stars" stroke-linecap="round"><circle cx="319" cy="321" r="239" fill="#dba840"/>
    <ellipse cx="298" cy="360" rx="236" ry="189" fill="#ee5b1d"/><g class="wind"><path d="M150 72L278 189L425 192L538 77L509 330L343 423L196 315" fill="#ee5b1d"/>
    <path d="M196 315Q292 263 343 409Q400 262 509 330L343 435" fill="#f3e9ce"/>
    <circle cx="343" cy="404" r="22" fill="#302437"/>
    <path fill="none" d="M246 265Q275 286 303 266" stroke="#302437" stroke-width="9"/>
    <path fill="none" d="M394 266Q413 281 445 263" stroke="#302437" stroke-width="9"/></g><g class="tick"><path d="M14 251Q51 532 392 448L565 325Q562 598 220 546Q8 526 14 251" fill="#ee5b1d"/>
    <path d="M14 251Q48 399 167 438L93 438L123 470Q8 442 14 251" fill="#302437"/></g></svg>
</article>
<footer><h1>Roux</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></footer>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #f3e9ce l c h);color:#302437;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 header,footer {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 header {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 footer{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Unbounded Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 article{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#302437;color:#f3e9ce}}
 @media(min-width:760px) and (orientation:landscape){footer{flex-direction:row} article{position:absolute;right:5vw;top:14dvh}svg{width:min(52vw,81dvh)} footer{align-items:start;flex-direction:column;align-self:center}main{grid-template-rows:auto 1fr}h1{font-size:10vw}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 2.52s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
