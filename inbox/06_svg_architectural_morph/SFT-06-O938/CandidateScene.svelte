<script lang="ts">
  import '@fontsource-variable/newsreader';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <section><small>Fairground views　/　13</small><h1>Velodrome</h1></section>
 <svg viewBox="0 0 600 600" role="img" aria-label="Racing on the crescent bank.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#8b3762"/><stop offset=".65" stop-color="#f5ae72"/><stop offset="1" stop-color="#35152b"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}><g transform="translate(267 273)" fill="#fff1b9" opacity=".14">{#each Array(22) as _, i (i)}<path transform={"rotate("+i*16.36364+")"} d="M0 0L-122 -1150H74Z"/>{/each}</g><circle cx="267" cy="273" r="219" fill="#fff1b9"/></g>
 <g transform={'translate('+dx*.78+' 0)'}></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M154 365L210 251L290 365ZM218 263L329 245L311 263Z" fill="#35152b"/>
    <path fill="none" d="M335 216L402 365M351 246L286 366H155L209 258" stroke="#35152b" stroke-width="8"/>
    <circle cx="278" cy="359" r="19" fill="#35152b"/><g class="spin" style="transform-origin:154px 365px">{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 154 365)"}><path d="M154 365v80h4V365Z" fill="#35152b"/></g>{/each}</g><path fill="none" d="M154 449A84 84 0 1 1 155 449" stroke="#35152b" stroke-width="8"/><g class="spin" style="transform-origin:402px 365px">{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 402 365)"}><path d="M402 365v80h4V365Z" fill="#35152b"/></g>{/each}</g><path fill="none" d="M402 449A84 84 0 1 1 403 449" stroke="#35152b" stroke-width="8"/><g class="arm" style="transform-origin:249px 228px"><path d="M239 251L180 202L221 121L335 174L298 195L262 178L279 211Z" fill="#35152b"/>
    <circle cx="341" cy="147" r="38" fill="#35152b"/>
    <path d="M305 141Q348 70 387 145Z" fill="#fff1b9"/>
    <path fill="none" d="M309 178L344 219L383 207" stroke="#35152b" stroke-width="9"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#35152b"/></g>
 </svg>
 <div><p>Racing on the crescent bank.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #8b3762 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:570 clamp(3rem,13.0vw,13rem)/.98 'Newsreader Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(6.89vw,17dvh)}svg{margin-left:16vw}}
 @media(prefers-reduced-motion:no-preference){
 .spin{animation:roll 14s linear infinite}@keyframes roll{to{rotate:360deg}}
.arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
