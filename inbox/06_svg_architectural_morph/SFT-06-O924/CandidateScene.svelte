<script lang="ts">
  import '@fontsource-variable/fraunces';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　24</span><h1>Juno</h1></div>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A juggler sends oranges in an arc.">
 <path d="M40 49H562V536H40Z" fill="#191729"/><circle cx="301" cy="240" r="215" fill="#29334a"/>
 {#each Array(3) as _,i (i)}<path d={"M0 "+(537+i*21)+"H600"} stroke="#d99559" stroke-width="8"/>{/each}
 <path d="M40 48L113 216L47 348ZM563 36L493 202L566 344Z" fill="#f18450"/>
 <g class="star">
 <path d="M163 531L257 342H324L445 531Z" fill="#f5dac1"/>
    <path d="M234 471L372 428L277 384Z" fill="#448a75"/>
    <circle cx="300" cy="287" r="68" fill="#f5dac1"/>
    <circle cx="302" cy="297" r="46" fill="#133734"/>
    <circle cx="323" cy="307" r="15" fill="#f37562"/><g class="arm" style="transform-origin:295px 374px"><path d="M265 362L98 295L79 317L235 405ZM315 368L498 273L523 303L346 405Z" fill="#f5dac1"/>
    <circle cx="73" cy="288" r="25" fill="#f5dac1"/>
    <circle cx="518" cy="264" r="25" fill="#f5dac1"/></g><g class="spin" style="transform-origin:302px 238px">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 302 238)"}><circle cx="300" cy="84" r="39" fill="#f37562"/>
    <circle cx="290" cy="72" r="9" fill="#f5dac1"/></g>{/each}</g><g class="sway" style="transform-origin:294px 233px"><path d="M229 258L239 186L334 183L350 234Z" fill="#448a75"/></g>
 </g>
 
 </svg>
 </article>
 <aside><p>A juggler sends oranges in an arc.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Juggle'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #133734 l c h);color:#f5dac1;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:570 clamp(2.8rem,divINGvw,12rem)/.93 'Fraunces Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#f5dac1;color:#133734;min-height:48px;padding:0 1.6rem;border:0;border-radius:5px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.12) translateX(23px)}
 .active .arm{transform:rotate(-32deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .spin{animation:roll 14s linear infinite}
 .sway,.arm{animation:dance 2.25s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 .active .spin{animation-direction:reverse}
 @keyframes dance{from{rotate:-5deg}to{rotate:5deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{grid-template-columns:57% 43%;align-content:center}div{order:1;align-self:end}article{grid-column:1;grid-row:span 2}svg{width:min(53vw,86dvh)}aside{order:2}h1{font-style:italic}
 }
 
</style>
