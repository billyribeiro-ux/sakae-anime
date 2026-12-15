<script lang="ts">
  import '@fontsource-variable/fraunces';
 let encore=$state(false);
</script>
<main class={{encore}}>
<aside><small>Animal parade　§　10</small><span>Honeycomb</span></aside>
<figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="a bee with two pairs of translucent wings" stroke-linecap="round">{#each Array(13) as _, i (i)}<g transform={"rotate(" + i * 27.6923 + " 300 300)"}><ellipse cx="300" cy="124" rx="63" ry="104" fill="#d77753"/></g>{/each}<g class="wind"><g class="tick"><path d="M77 271C9 87 219 69 296 290Q142 492 77 271" fill="#fffff8"/>
    <ellipse cx="188" cy="367" rx="77" ry="48" fill="#fffff8"/></g><g transform="translate(600 0) scale(-1 1)"><g class="tick"><path d="M77 271C9 87 219 69 296 290Q142 492 77 271" fill="#fffff8"/>
    <ellipse cx="188" cy="367" rx="77" ry="48" fill="#fffff8"/></g></g></g><ellipse cx="300" cy="341" rx="83" ry="169" fill="#ffae1f"/>
    <circle cx="300" cy="228" r="77" fill="#2c2520"/>
    <path d="M222 286H378L383 326H217" fill="#2c2520"/>
    <path d="M217 367H383L374 409H226" fill="#2c2520"/>
    <path d="M241 459H359L300 547" fill="#2c2520"/>
    <path fill="none" d="M282 208Q288 98 211 117" stroke="#2c2520" stroke-width="7"/>
    <path fill="none" d="M319 183Q321 89 396 128" stroke="#2c2520" stroke-width="7"/>
    <circle cx="270" cy="219" r="13" fill="#fffff8"/>
    <circle cx="326" cy="219" r="13" fill="#fffff8"/></svg>
</figure>
<footer><h1>Miel</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></footer>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #e8e0c7 l c h);color:#2c2520;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 aside,footer {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 aside {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 footer{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Fraunces Variable',serif;font-weight:570;font-size:clamp(3rem,27vw,13rem)}
 figure{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#2c2520;color:#e8e0c7}}
 @media(min-width:760px) and (orientation:landscape){footer{flex-direction:row} figure{position:absolute;bottom:1vw;left:2vw}svg{width:min(52vw,80dvh)}main{grid-template-rows:auto 1fr}footer{justify-content:center;align-items:end;flex-direction:column}h1{font-size:10vw}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 2.88s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
