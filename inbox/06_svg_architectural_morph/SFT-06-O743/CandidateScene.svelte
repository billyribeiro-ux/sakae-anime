<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Street theatre　/　18</small><h1>Nesta</h1></div>
<article>
 <svg role="img" aria-label="A florist near the market." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#fb5a43"/><path d="M19 136Q102 97 213 127" fill="#479563"/>
    <path d="M439 78Q246 63 268 101" fill="#479563"/></g><g class="place"><path d="M175 537V226H425V537" fill="#1a4235"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(63+i*83)+" 294)"}><path d="M0 0L70 -91H147L119 0" fill="#1a4235"/>
    <circle cx="42" cy="0" r="39" fill="#479563"/>
    <circle cx="46" cy="-5" r="17" fill="#fb5a43"/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(206+i*77)+" 245)"}><path d="M0 7h34v37H0Z" fill="#fb5a43" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(206+i*77)+" 310)"}><path d="M0 7h34v37H0Z" fill="#fb5a43" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(206+i*77)+" 375)"}><path d="M0 7h34v37H0Z" fill="#fb5a43" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(8) as _, i (i)}<g transform={"translate("+(99+i*51)+" 389)"}><path d="M0 0L14 -61H49L51 0" fill="#479563"/>
    <ellipse cx="25" cy="2" rx="25" ry="19" fill="#479563"/>
    <path d="M10 0L24 -61H43L31 0" fill="#fb5a43"/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#1a4235"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#479563"/>
    <circle cx="316" cy="459" r="6" fill="#e6b8d0"/><path d="M52 541H535V553H52" fill="#1a4235"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#1a4235"/>
    <circle cx="0" cy="0" r="12" fill="#fb5a43"/></g>{/each}<path d="M30 585Q266 560 569 582" stroke="#1a4235" fill="none" stroke-width="3"/></g>
 </svg>
</article>
<aside><p>A florist near the market.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e6b8d0 l c h);color:#1a4235;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#1a4235;color:#e6b8d0;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 4.18s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-10deg) translateX(-46px)}to{transform:rotate(10deg) translateX(27px)}}
 }
 .open .light{fill:#479563;animation:none} .light{fill:#fb5a43} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
