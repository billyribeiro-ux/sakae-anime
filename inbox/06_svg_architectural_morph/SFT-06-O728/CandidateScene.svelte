<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Street theatre　/　03</small><h1>Taffy</h1></div>
<figure>
 <svg role="img" aria-label="A candy counter." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#fff5db"/><path d="M19 136Q102 97 213 127" fill="#d86484"/>
    <path d="M439 78Q246 63 268 101" fill="#d86484"/></g><g class="place"><path d="M113 537V311H487V537" fill="#67204a"/>{#each Array(6) as _, i (i)}<g transform={"translate("+(144+i*62)+" 268)"}><circle cx="0" cy="0" r="42" fill="#67204a"/>
    <circle cx="0" cy="0" r="27" fill="#fff5db"/>
    <circle cx="0" cy="0" r="12" fill="#d86484"/></g>{/each}{#each Array(4) as _, i (i)}<g transform={"translate("+(150+i*88)+" 325)"}><path d="M0 7h34v37H0Z" fill="#fff5db" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(4) as _, i (i)}<g transform={"translate("+(150+i*88)+" 390)"}><path d="M0 7h34v37H0Z" fill="#fff5db" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(8) as _, i (i)}<g transform={"translate("+(99+i*51)+" 389)"}><path d="M0 0L14 -61H49L51 0" fill="#d86484"/>
    <ellipse cx="25" cy="2" rx="25" ry="19" fill="#d86484"/>
    <path d="M10 0L24 -61H43L31 0" fill="#fff5db"/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#67204a"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#d86484"/>
    <circle cx="316" cy="459" r="6" fill="#f7c9c5"/><path d="M52 541H535V553H52" fill="#67204a"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#67204a"/>
    <circle cx="0" cy="0" r="12" fill="#fff5db"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>A candy counter.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f7c9c5 l c h);color:#67204a;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#67204a;color:#f7c9c5;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,10.8vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) translateX(-46px)}to{transform:rotate(4deg) translateX(27px)}}
 }
 .open .light{fill:#d86484;animation:none} .light{fill:#fff5db} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
