<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let encore=$state(false);
</script>
<main class={{encore}}>
<aside><small>Animal parade　§　14</small><span>A fine walk</span></aside>
<article>
 <svg viewBox="0 0 600 600" role="img" aria-label="a poodle strutting down the runway" stroke-linecap="round"><path d="M173 313L222 320L180 530L147 530" fill="#151926"/>
    <path d="M311 304L353 326L402 511L369 511" fill="#151926"/>
    <ellipse cx="254" cy="308" rx="146" ry="64" fill="#151926"/>
    <path fill="none" d="M132 302L65 139" stroke="#151926" stroke-width="9"/>
    <circle cx="67" cy="135" r="56" fill="#151926"/>
    <circle cx="155" cy="500" r="48" fill="#151926"/>
    <circle cx="391" cy="503" r="41" fill="#151926"/><g class="wind"><circle cx="362" cy="269" r="103" fill="#151926"/>
    <path d="M308 214L355 125L552 176L533 213" fill="#151926"/>
    <circle cx="394" cy="136" r="89" fill="#151926"/>
    <circle cx="551" cy="172" r="24" fill="#df3f32"/>
    <circle cx="428" cy="145" r="11" fill="#fbe6cb"/>
    <circle cx="348" cy="216" r="29" fill="#df3f32"/>
    <path d="M279 153L380 222L238 244" fill="#df3f32"/></g><g class="tick"><path d="M181 517L81 561L204 552" fill="#fbe6cb"/>
    <path d="M399 486L454 547L262 544" fill="#fbe6cb"/></g></svg>
</article>
<div><h1>Fifi</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></div>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #eab9bc l c h);color:#151926;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 aside,div {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 aside {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 div{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Space Grotesk Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 article{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#151926;color:#eab9bc}}
 @media(min-width:760px) and (orientation:landscape){div{flex-direction:row} svg{width:min(52vw,71dvh)} h1{font-size:14dvh}div{flex-direction:row-reverse}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 3.3600000000000003s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
