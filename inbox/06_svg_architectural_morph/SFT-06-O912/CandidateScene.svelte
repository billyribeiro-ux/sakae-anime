<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　12</span><h1>Torque</h1></div>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A toy robot with a winding key.">
 
 <g class="star">
 <path d="M196 270H404V481H196Z" fill="#2c1b28"/>
    <path d="M220 307H380V445H220Z" fill="#ffe8ab"/>
    <path d="M215 479H272V551H173V518H210ZM329 469H381V515H432V548H330Z" fill="#2c1b28"/><g class="spin" style="transform-origin:300px 374px">{#each Array(9) as _, i (i)}<g transform={"rotate(" + i * 40.0 + " 300 374)"}><path d="M290 374H310V427H290Z" fill="#e3472b"/></g>{/each}</g><g class="sway" style="transform-origin:300px 235px"><path d="M152 101H447V257H152Z" fill="#e3472b"/>
    <circle cx="234" cy="183" r="54" fill="#2c1b28"/>
    <circle cx="357" cy="183" r="54" fill="#2c1b28"/>
    <circle cx="222" cy="177" r="14" fill="#ffe8ab"/>
    <circle cx="348" cy="177" r="14" fill="#ffe8ab"/>
    <path d="M294 121V29H306V121Z" fill="#2c1b28"/>
    <circle cx="300" cy="34" r="22" fill="#83464e"/></g><g class="arm" style="transform-origin:389px 340px"><path d="M400 341H488V355H400Z" fill="#2c1b28"/>
    <path d="M454 378V307L513 270V315H485V369H526V398Z" fill="#e3472b"/></g>
 </g>
 
 </svg>
 </article>
 <aside><p>A toy robot with a winding key.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Wind up'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #f6b955 l c h);color:#2c1b28;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,divINGvw,12rem)/.93 'Space Grotesk Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#2c1b28;color:#f6b955;min-height:48px;padding:0 1.6rem;border:0;border-radius:5px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-38px) rotate(11deg)}
 .active .arm{transform:rotate(-69deg)}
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
 h1{font-size:min(7.83vw,15dvh)}
 main{justify-items:end;text-align:right}article{position:absolute;left:3vw;top:50%;translate:0 -50%}svg{width:min(57vw,89dvh)}aside{align-items:end}
 }
 
</style>
