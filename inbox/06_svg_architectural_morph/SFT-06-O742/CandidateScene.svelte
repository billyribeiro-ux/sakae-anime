<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Street theatre　/　17</small><h1>Folio</h1></section>
<figure>
 <svg role="img" aria-label="An old library." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#e7ae57"/><path d="M19 136Q102 97 213 127" fill="#92512c"/>
    <path d="M439 78Q246 63 268 101" fill="#92512c"/></g><g class="place"><path d="M48 537V344H553V537" fill="#e7ae57"/>
    <path d="M107 524V264H492V524" fill="#1e352c"/><path d="M154 537V311H446V537" fill="#1e352c"/><path d="M195 330V172Q300 -34 402 172V329" fill="#1e352c"/>
    <circle cx="300" cy="184" r="61" fill="#d9c4aa"/>
    <circle cx="300" cy="184" r="47" fill="#92512c"/>{#each Array(2) as _, i (i)}<g transform={"translate("+(215+i*136)+" 325)"}><path d="M0 47V16a16 16 0 0 1 32 0V47" fill="#e7ae57" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(2) as _, i (i)}<g transform={"translate("+(215+i*136)+" 390)"}><path d="M0 47V16a16 16 0 0 1 32 0V47" fill="#e7ae57" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(8) as _, i (i)}<g transform={"translate("+(99+i*51)+" 389)"}><path d="M0 0L14 -61H49L51 0" fill="#92512c"/>
    <ellipse cx="25" cy="2" rx="25" ry="19" fill="#92512c"/>
    <path d="M10 0L24 -61H43L31 0" fill="#e7ae57"/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#1e352c"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#92512c"/>
    <circle cx="316" cy="459" r="6" fill="#d9c4aa"/><path d="M52 541H535V553H52" fill="#1e352c"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#1e352c"/>
    <circle cx="0" cy="0" r="12" fill="#e7ae57"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>An old library.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #d9c4aa l c h);color:#1e352c;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#1e352c;color:#d9c4aa;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,10.8vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.9699999999999998s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-9deg) translateX(-46px)}to{transform:rotate(9deg) translateX(27px)}}
 }
 .open .light{fill:#92512c;animation:none} .light{fill:#e7ae57} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
