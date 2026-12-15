<script lang="ts">
  import { onMount } from 'svelte';
  import '@fontsource-variable/space-grotesk';
  let approved = $state(false);
  let sheet: HTMLDialogElement;
  function connect(el: HTMLDialogElement) { sheet = el; }
  const response = $derived(approved ? .52 : 0);

  import type { Attachment } from 'svelte/attachments';
  const animate: Attachment<HTMLCanvasElement> = node => {
    const context = node.getContext('2d');
    if (!context) return;
    const c = context;
    const [bg,ink,hot,cold,ivory] = ['#06191f', '#e3fdff', '#48dbef', '#155967', '#ffa281'];
    const {sin,cos} = Math;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, phase = 0, last = 0, visible = false;
    let W = 0, H = 0;
    function draw() {
      const v = response, t = phase + v * 1.7 + 3.95;
      c.save();
      c.fillStyle = bg;
      c.fillRect(-W,-H,2*W,2*H);
      c.scale(1 + .16*v,1 + .16*v);
      const rand = (i:number) => Math.abs(sin(i*78.321+3.565)*43758.378)%1;
      const dot = (x:number,y:number,r:number,color:string,alpha=1) => {
        c.fillStyle=color; c.globalAlpha=alpha; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.globalAlpha=1;
      };
      c.rotate(.32*sin(t*.32)); c.scale(1.84,1.84); c.translate(85,-64);
      const h=c.createRadialGradient(0,0,121,0,0,305);
      h.addColorStop(0,ivory); h.addColorStop(.17,hot); h.addColorStop(.46,cold); h.addColorStop(1,bg);
      c.fillStyle=h; c.fillRect(-W,-H,2*W,2*H);
      for(let i=0;i<430;i++){
        const q=i*2.399,r=164+rand(i)*180;
        dot(r*cos(q),r*sin(q),rand(i+4)*1.6,ivory,.55);
      }
      dot(16*sin(t*.3)+v*72,6,142,bg);
      for(let i=0;i<64;i++)dot(137*cos(i*.03+t*.4),137*sin(i*.03+t*.4),3-i*.04,ivory,.62-i*.009);
      c.restore();
    }
    function loop(now: number) {
      if (last) phase += Math.min(48,now-last)*.001*1;
      last = now;
      draw();
      if (visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(loop);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduce.matches) phase = 0;
      loop(0);
    }
    function size() {
      const ratio = Math.min(devicePixelRatio,2), width = node.clientWidth, height = node.clientHeight;
      node.width = Math.max(1, Math.round(width*ratio));
      node.height = Math.max(1, Math.round(height*ratio));
      const scale = Math.max(1,Math.min(width,height))/600;
      W = width/(2*scale); H = height/(2*scale);
      c.setTransform(scale*ratio,0,0,scale*ratio,node.width/2,node.height/2);
      sync();
    }
    const fit = new ResizeObserver(size);
    const watch = new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; sync(); });
    fit.observe(node); watch.observe(node);
    document.addEventListener('visibilitychange',sync);
    reduce.addEventListener('change',sync);
    onMount(() => { sync(); });
    return () => {
      cancelAnimationFrame(frame);
      fit.disconnect(); watch.disconnect();
      document.removeEventListener('visibilitychange',sync);
      reduce.removeEventListener('change',sync);
    };
  };
</script>

<main>
  <header><strong>◐　Silvered Folio</strong><span>Lens　/　12</span></header>
  <article>
    <section><small>Proof review</small><h1>Totality</h1></section>
    <figure>
      <canvas aria-label="A molten eclipse" {@attach animate}></canvas>
    </figure>
    <div class="tools" role="group" aria-label="Proof review">
      <button onclick={() => sheet.showModal()}>Review proof</button>
      <output aria-live="polite">{approved?'Approved':'Pending'}</output>
<dialog {@attach connect} aria-label="Confirm proof"><form method="dialog"><p>{approved?'Reopen this proof?':'Approve this proof?'}</p><button value="cancel">Cancel</button>
      <button value="apply" onclick={() => approved=!approved}>Confirm</button>
      </form></dialog>
    </div>
  </article>
</main>

<style>
  @layer exhibition {
  main {
    --paper:oklch(from #06191f l c h); --ink:oklch(from #e3fdff l c h);
    --a:#48dbef; --b:#155967; --c:#ffa281; --rule:color-mix(in oklch,var(--ink) 48%,transparent);
    background:var(--paper); color:var(--ink); font:500 clamp(14px,1vw,16px)/1.4 ui-monospace,monospace;
    min-height:100dvh; padding:3dvh 5vw; display:flex; flex-direction:column; gap:2dvh
  }
  header,.tools { display:flex; align-items:center; flex-wrap:wrap; gap:.65rem }
  header { justify-content:space-between; padding-block:.7rem; border-bottom:1px solid var(--rule) }
  small,header span { font: .9em ui-monospace,monospace; letter-spacing:.105em; text-transform:uppercase }
  article { flex:1; display:grid; grid-template-areas:"title" "art" "controls"; grid-template-columns:minmax(0,1fr); gap:1rem; padding:1dvh 0; text-align:start; align-content:space-evenly }
  section { grid-area:title }
  h1 { margin:.07em 0; font:600 clamp(2.35rem,23.4vw,8rem)/1.04 'Space Grotesk Variable',sans-serif; letter-spacing:-.052em; overflow-wrap:anywhere }
  figure { grid-area:art; position:relative; margin:0; overflow:clip; min-height:39dvh; border-block:1px solid var(--rule) }
  canvas { position:absolute; inset:0; width:100%; height:100% }
  .tools { grid-area:controls; justify-content:start; flex-wrap:wrap }
  button { min-height:46px; min-width:46px; color:var(--ink); background:var(--paper); border:1px solid var(--rule); border-radius:28px; padding:0 .9em; font:inherit }
  button { cursor:pointer }
  output { font-variant-numeric:tabular-nums; overflow-wrap:anywhere }
  :focus-visible { outline:3px solid var(--ink); outline-offset:3px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -3px var(--a) } }
  dialog { color:var(--ink); background:var(--paper); padding:2rem; border:1px solid } dialog::backdrop { background:#0009 }
  small {background:var(--ink); color:var(--paper); display:inline-block; padding:.4em .8em} header {border-bottom:none} h1 {letter-spacing:-.065em}
  @media (min-width:768px) { main { padding:4dvh 5vw } figure { min-height:48dvh } }
  @media (min-width:1200px) {
    main { padding-inline:max(5vw,(100% - 1760px)/2) }
    article { align-content:stretch }
    article { grid-template-areas:"title art" "controls art"; grid-template-columns:minmax(0,1fr) minmax(0,1.28fr); grid-template-rows:1fr 1fr; gap:2rem 4vw; align-items:center }
    figure { align-self:stretch; min-height:64dvh; max-height:80dvh;  }
    section { align-self:end }
    .tools { align-self:start }
    h1 { font-size:min(10.0vw,22dvh) }
  }
  }
</style>
