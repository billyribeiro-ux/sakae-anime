<script lang="ts">
  import '@fontsource-variable/newsreader';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <aside><small>Fairground views　/　23</small><h1>Aerialist</h1></aside>
 <svg viewBox="0 0 600 600" role="img" aria-label="Walking a rope between the spires.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#191037"/><stop offset=".65" stop-color="#ed5573"/><stop offset="1" stop-color="#110e2c"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#ffeeb7" opacity=".47"/>{/each}<circle cx="297" cy="203" r="153" fill="#ffeeb7"/></g>
 <g transform={'translate('+dx*.78+' 0)'}>{#each Array(59) as _, i (i)}<rect x={i*29-510} y={290+(i*i*43)%124} width={21+i%21} height="340" fill="#48296c" opacity=".68"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M73 497V241H125V467ZM484 497V237H535V471Z" fill="#110e2c"/>
    <path fill="none" d="M128 236Q288 373 506 237" stroke="#110e2c" stroke-width="7"/><g class="arm" style="transform-origin:292px 293px"><path d="M284 301L286 219L244 125H332L308 195L345 293H328L302 243L299 302Z" fill="#110e2c"/>
    <circle cx="288" cy="93" r="32" fill="#110e2c"/>
    <path fill="none" d="M42 164H541" stroke="#110e2c" stroke-width="6"/>
    <path d="M209 161L257 127L321 127L385 168Z" fill="#110e2c"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#110e2c"/></g>
 </svg>
 <div><p>Walking a rope between the spires.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #191037 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:570 clamp(3rem,13.0vw,13rem)/.98 'Newsreader Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(6.89vw,17dvh)}main{gap:1em;align-content:end}svg{margin-left:15vw}h1{font-size:11dvh}div{padding-top:.45rem;border-top:1px solid}}
 @media(prefers-reduced-motion:no-preference){
 .arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
