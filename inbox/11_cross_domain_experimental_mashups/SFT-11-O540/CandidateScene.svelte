<script lang="ts">
  import '@fontsource-variable/fraunces';
 let encore=$state(false);
</script>
<main class={{encore}}>
<header><small>Animal parade　§　15</small><span>Lotus pond</span></header>
<figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="a koi swimming through moonlit water" stroke-linecap="round"><circle cx="309" cy="295" r="244" fill="#758e83"/>
    <circle cx="309" cy="295" r="210" fill="#16242f"/><g class="tick"><path d="M167 444Q288 509 317 595Q157 565 147 507Q102 583 21 582Q14 493 167 444" fill="#dc452b"/>
    <path d="M373 287Q529 228 544 370Q448 389 373 287" fill="#dc452b"/></g><g class="wind"><path d="M126 490Q217 441 198 256C187 107 392 14 485 100Q553 256 372 341Q186 536 126 490" fill="#fdf6e0"/>
    <path d="M201 240Q201 99 336 95Q420 175 388 282Q354 351 201 240" fill="#dc452b"/>
    <circle cx="347" cy="151" r="39" fill="#fdf6e0"/>
    <circle cx="402" cy="97" r="17" fill="#16242f"/>
    <circle cx="490" cy="176" r="17" fill="#16242f"/>
    <path d="M207 331L316 388L206 455" fill="#dc452b"/>
    <circle cx="477" cy="113" r="26" fill="#dc452b"/></g></svg>
</figure>
<section><h1>Kite</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></section>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #16242f l c h);color:#fdf6e0;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 header,section {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 header {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 section{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Fraunces Variable',serif;font-weight:570;font-size:clamp(3rem,27vw,13rem)}
 figure{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#fdf6e0;color:#16242f}}
 @media(min-width:760px) and (orientation:landscape){section{flex-direction:row} figure{position:absolute;bottom:1vw;left:2vw}svg{width:min(52vw,80dvh)}main{grid-template-rows:auto 1fr}section{justify-content:center;align-items:end;flex-direction:column}h1{font-size:10vw}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 3.48s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
