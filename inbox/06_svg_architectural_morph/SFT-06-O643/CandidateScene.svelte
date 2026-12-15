<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Intertidal　/　18</small><h1>Bloom</h1></div>
<article>
 <svg role="img" aria-label="A tide pool anemone." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#b34b87"/><stop offset=".63" stop-color="#7343ae"/><stop offset="1" stop-color="#b34b87"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#b34b87"/><stop offset="1" stop-color="#fac587"/></linearGradient>
 </defs>
 <circle cx="300" cy="300" r="271" fill="#7343ae"/>
    <circle cx="300" cy="300" r="232" fill="#180f36"/><g transform="translate(300 300) scale(0.81) translate(-300 -300)"><g class="drift">{#each Array(28) as _, i (i)}<g transform={"rotate(" + i * 12.8571 + " 300 300)"}><path fill="none" d="M290 300Q27 116 302 53" stroke="#b34b87" stroke-width="9"/>
    <circle cx="303" cy="54" r="12" fill="#b34b87"/></g>{/each}{#each Array(16) as _, i (i)}<g transform={"rotate(" + i * 22.5 + " 300 300)"}><ellipse cx="292" cy="193" rx="31" ry="100" fill="#7343ae"/></g>{/each}<g class="part">{#each Array(17) as _, i (i)}<g transform={"rotate(" + i * 21.1765 + " 300 300)"}><ellipse cx="284" cy="181" rx="14" ry="65" fill="#fcafac"/>
    <circle cx="274" cy="144" r="7" fill="#fac587"/></g>{/each}<circle cx="300" cy="300" r="118" fill="#180f36"/>
    <circle cx="300" cy="300" r="84" fill="#b34b87"/>
    <ellipse cx="300" cy="300" rx="39" ry="56" fill="#fac587"/></g></g></g>
 </svg>
</article>
<aside><p>A tide pool anemone.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #180f36 l c h);color:#fcafac;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fcafac;color:#180f36;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.87) rotate(-7deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 4.18s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-10deg) scale(.972)}to{transform:rotate(10deg) scale(1.03)}}
 }
</style>
