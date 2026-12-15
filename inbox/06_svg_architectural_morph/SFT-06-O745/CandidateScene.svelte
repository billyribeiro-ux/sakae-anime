<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Street theatre　/　20</small><h1>Bistro</h1></section>
<article>
 <svg role="img" aria-label="Dinner under a striped canopy." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#fff4de"/><path d="M19 136Q102 97 213 127" fill="#ff4f2d"/>
    <path d="M439 78Q246 63 268 101" fill="#ff4f2d"/></g><g class="place"><path d="M93 537V199H507V537" fill="#173246"/>{#each Array(11) as _, i (i)}<g transform={"translate("+(81+i*40)+" 336)"}><path d="M0 0L15 -108H46L37 0" fill="#173246"/>
    <circle cx="18" cy="1" r="18" fill="#173246"/>
    <path d="M2 0L18 -108H33L28 0" fill="#fff4de"/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(125+i*79)+" 245)"}><path d="M0 0h15v49H0ZM19 0h12v49H19Z" fill="#fff4de" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(125+i*79)+" 310)"}><path d="M0 0h15v49H0ZM19 0h12v49H19Z" fill="#fff4de" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(125+i*79)+" 375)"}><path d="M0 0h15v49H0ZM19 0h12v49H19Z" fill="#fff4de" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#173246"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#ff4f2d"/>
    <circle cx="316" cy="459" r="6" fill="#f9d785"/><path d="M52 541H535V553H52" fill="#173246"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#173246"/>
    <circle cx="0" cy="0" r="12" fill="#fff4de"/></g>{/each}</g>
 </svg>
</article>
<aside><p>Dinner under a striped canopy.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f9d785 l c h);color:#173246;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#173246;color:#f9d785;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}section{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) translateX(-46px)}to{transform:rotate(3deg) translateX(27px)}}
 }
 .open .light{fill:#ff4f2d;animation:none} .light{fill:#fff4de} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
