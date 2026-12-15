<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Street theatre　/　05</small><h1>Dawn</h1></section>
<figure>
 <svg role="img" aria-label="A corner bakery." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#f19449"/><path d="M19 136Q102 97 213 127" fill="#96573e"/>
    <path d="M439 78Q246 63 268 101" fill="#96573e"/></g><g class="place"><path d="M154 537V352H446V537" fill="#54301e"/><path d="M43 364L300 123L555 364" fill="#54301e"/>
    <path d="M263 190L386 319H147" fill="#96573e"/>
    <circle cx="280" cy="259" r="29" fill="#f3e0bf"/>
    <circle cx="280" cy="258" r="14" fill="#f19449"/>{#each Array(2) as _, i (i)}<g transform={"translate("+(215+i*136)+" 366)"}><path d="M0 0h15v49H0ZM19 0h12v49H19Z" fill="#f19449" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(8) as _, i (i)}<g transform={"translate("+(99+i*51)+" 389)"}><path d="M0 0L14 -61H49L51 0" fill="#96573e"/>
    <ellipse cx="25" cy="2" rx="25" ry="19" fill="#96573e"/>
    <path d="M10 0L24 -61H43L31 0" fill="#f19449"/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#54301e"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#96573e"/>
    <circle cx="316" cy="459" r="6" fill="#f3e0bf"/><path d="M52 541H535V553H52" fill="#54301e"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#54301e"/>
    <circle cx="0" cy="0" r="12" fill="#f19449"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>A corner bakery.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f3e0bf l c h);color:#54301e;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#54301e;color:#f3e0bf;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 section{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,12vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) translateX(-46px)}to{transform:rotate(6deg) translateX(27px)}}
 }
 .open .light{fill:#96573e;animation:none} .light{fill:#f19449} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
