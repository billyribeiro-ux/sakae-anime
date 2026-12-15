<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Street theatre　/　14</small><h1>Solar</h1></section>
<article>
 <svg role="img" aria-label="A city conservatory." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#efd653"/><path d="M19 136Q102 97 213 127" fill="#87ae6c"/>
    <path d="M439 78Q246 63 268 101" fill="#87ae6c"/></g><g class="place"><path d="M93 537V161H507V537" fill="#143525"/><path d="M151 255V184A149 149 0 1 1 449 184V255" fill="#143525"/>
    <path d="M173 240V182Q297 -83 428 182V240" fill="#87ae6c"/>
    <path d="M292 29H308V227H292" fill="#143525"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(152+i*132)+" 245)"}><path d="M0 15L20 0L40 15V42H0Z" fill="#efd653" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(152+i*132)+" 310)"}><path d="M0 15L20 0L40 15V42H0Z" fill="#efd653" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(152+i*132)+" 375)"}><path d="M0 15L20 0L40 15V42H0Z" fill="#efd653" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#143525"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#87ae6c"/>
    <circle cx="316" cy="459" r="6" fill="#c4e6d6"/><path d="M52 541H535V553H52" fill="#143525"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#143525"/>
    <circle cx="0" cy="0" r="12" fill="#efd653"/></g>{/each}</g>
 </svg>
</article>
<aside><p>A city conservatory.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #c4e6d6 l c h);color:#143525;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#143525;color:#c4e6d6;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:10.8vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) translateX(-46px)}to{transform:rotate(6deg) translateX(27px)}}
 }
 .open .light{fill:#87ae6c;animation:none} .light{fill:#efd653} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
