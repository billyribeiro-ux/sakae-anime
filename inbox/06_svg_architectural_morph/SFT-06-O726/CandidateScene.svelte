<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Street theatre　/　01</small><h1>Piano</h1></header>
<figure>
 <svg role="img" aria-label="A piano bar with ivory awnings." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#fffada"/><path d="M19 136Q102 97 213 127" fill="#ffce62"/>
    <path d="M439 78Q246 63 268 101" fill="#ffce62"/></g><g class="place"><path d="M72 537V272H528V537" fill="#251e23"/>{#each Array(15) as _, i (i)}<g transform={"translate("+(95+i*28)+" 263)"}><path d="M0 0V-117H21V0" fill="#251e23"/>
    <path d="M3 -32h15v24H3" fill="#fffada"/></g>{/each}{#each Array(2) as _, i (i)}<g transform={"translate("+(174+i*218)+" 286)"}><path d="M0 0h30v47H0Z" fill="#fffada" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(2) as _, i (i)}<g transform={"translate("+(174+i*218)+" 351)"}><path d="M0 0h30v47H0Z" fill="#fffada" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#251e23"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#ffce62"/>
    <circle cx="316" cy="459" r="6" fill="#e15135"/><path d="M52 541H535V553H52" fill="#251e23"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#251e23"/>
    <circle cx="0" cy="0" r="12" fill="#fffada"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>A piano bar with ivory awnings.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e15135 l c h);color:#251e23;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#251e23;color:#e15135;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,10.8vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) translateX(-46px)}to{transform:rotate(2deg) translateX(27px)}}
 }
 .open .light{fill:#ffce62;animation:none} .light{fill:#fffada} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
