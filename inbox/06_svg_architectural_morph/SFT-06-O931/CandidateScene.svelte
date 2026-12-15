<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <header><small>Fairground views　/　06</small><h1>Afterglow</h1></header>
 <svg viewBox="0 0 600 600" role="img" aria-label="A wheel turns on the pier.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#191037"/><stop offset=".65" stop-color="#ed5573"/><stop offset="1" stop-color="#110e2c"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(108) as _, i (i)}<circle cx={i*131%1500-450} cy={i*i*41%810-460} r={i%3*.48+.4} fill="#ffeeb7"/>{/each}<circle cx="376" cy="271" r="98" fill="#ffeeb7"/></g>
 <g transform={'translate('+dx*.78+' 0)'}>{#each Array(59) as _, i (i)}<rect x={i*29-510} y={290+(i*i*43)%124} width={21+i%21} height="340" fill="#48296c" opacity=".68"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M172 477L294 256H312L419 476H389L305 292L196 477Z" fill="#110e2c"/><g class="spin" style="transform-origin:300px 256px">{#each Array(14) as _, i (i)}<g transform={"rotate(" + i * 25.7143 + " 300 256)"}><path d="M298 252H302V83H298Z" fill="#110e2c"/>
    <circle cx="300" cy="83" r="21" fill="#ffeeb7"/>
    <circle cx="300" cy="83" r="10" fill="#110e2c"/></g>{/each}</g><path fill="none" d="M300 429A173 173 0 1 1 301 429" stroke="#110e2c" stroke-width="5"/>
    <circle cx="300" cy="256" r="37" fill="#ed5573"/>
    <circle cx="300" cy="256" r="17" fill="#110e2c"/></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#110e2c"/></g>
 </svg>
 <footer><p>A wheel turns on the pier.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #191037 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,13.0vw,13rem)/.98 'Rethink Sans Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 footer{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(6.89vw,17dvh)}header{text-align:right}svg{margin-left:-12vw}}
 @media(prefers-reduced-motion:no-preference){
 .spin{animation:roll 15s linear infinite}@keyframes roll{to{rotate:360deg}}

 }
</style>
