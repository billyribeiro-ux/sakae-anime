<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <header><small>Fairground views　/　21</small><h1>Observatory</h1></header>
 <svg viewBox="0 0 600 600" role="img" aria-label="An open dome above the fair.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#433c69"/><stop offset=".65" stop-color="#d6b588"/><stop offset="1" stop-color="#211624"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(108) as _, i (i)}<circle cx={i*131%1500-450} cy={i*i*41%810-460} r={i%3*.48+.4} fill="#fbf1d2"/>{/each}<circle cx="114" cy="203" r="77" fill="#fbf1d2"/></g>
 <g transform={'translate('+dx*.78+' 0)'}>{#each Array(59) as _, i (i)}<rect x={i*29-510} y={290+(i*i*43)%124} width={21+i%21} height="340" fill="#563a3b" opacity=".68"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M78 450V275H484V462Z" fill="#211624"/>
    <path d="M79 291A200 200 0 0 1 480 291Z" fill="#211624"/>
    <path d="M258 88H309V297H258Z" fill="#836959"/>
    <path d="M96 345H141V412H96ZM166 345H211V412H166ZM375 345H423V412H375Z" fill="#fbf1d2"/><g class="arm" style="transform-origin:324px 231px"><path d="M298 216L475 19L526 67L346 273Z" fill="#211624"/>
    <path d="M438 49L464 21L523 79L497 106Z" fill="#836959"/></g><g transform="translate(516 473) scale(1.23)"><path d="M-4 0V-152H4V0Z" fill="#211624"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#211624"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#211624"/></g>
 </svg>
 <div><p>An open dome above the fair.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #433c69 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,10.64vw,13rem)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(5.64vw,17dvh)}header{text-align:center}h1{font-style:italic;font-size:11dvh}div{justify-content:center;gap:2rem}p{max-width:none}}
 @media(prefers-reduced-motion:no-preference){
 .arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
