<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Street theatre　/　15</small><h1>Oriel</h1></div>
<figure>
 <svg role="img" aria-label="Stained glass in a gable." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#92b5db"/><path d="M19 136Q102 97 213 127" fill="#e34d41"/>
    <path d="M439 78Q246 63 268 101" fill="#e34d41"/></g><g class="place"><path d="M113 537V272H487V537" fill="#f7c9a3"/><path d="M86 247L295 49L515 247" fill="#f7c9a3"/>
    <circle cx="300" cy="172" r="95" fill="#372139"/><g transform="translate(300 172) scale(0.4) translate(-300 -300)">{#each Array(8) as _, i (i)}<g transform={"rotate(" + i * 45.0 + " 300 300)"}><ellipse cx="300" cy="180" rx="49" ry="92" fill="#e34d41"/>
    <circle cx="302" cy="152" r="29" fill="#92b5db"/></g>{/each}</g>{#each Array(4) as _, i (i)}<g transform={"translate("+(150+i*88)+" 286)"}><path d="M0 0h15v49H0ZM19 0h12v49H19Z" fill="#92b5db" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(4) as _, i (i)}<g transform={"translate("+(150+i*88)+" 351)"}><path d="M0 0h15v49H0ZM19 0h12v49H19Z" fill="#92b5db" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M30 357H561V371H30" fill="#92b5db"/>
    <path d="M105 432H507V441H105" fill="#92b5db"/><path d="M260 535V412Q300 347 340 412V535" fill="#f7c9a3"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#e34d41"/>
    <circle cx="316" cy="459" r="6" fill="#372139"/><path d="M52 541H535V553H52" fill="#f7c9a3"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#f7c9a3"/>
    <circle cx="0" cy="0" r="12" fill="#92b5db"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>Stained glass in a gable.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #372139 l c h);color:#f7c9a3;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f7c9a3;color:#372139;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}div{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) translateX(-46px)}to{transform:rotate(7deg) translateX(27px)}}
 }
 .open .light{fill:#e34d41;animation:none} .light{fill:#92b5db} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
