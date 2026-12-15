<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const row = (n:number, block:(index:number)=>number[]) => Array.from({length:n},(_,index)=>block(index));
  const blocks = [...row(4,j=>[0,0,49,333-j*51,306-j*39,j*59,0]),...row(4,j=>[0,0,10,370-j*51,352-j*39,j*59+49,1]),[0,0,64,18,18,236,2]];
  const stops = ['Courtyard','Eaves','Sanctuary'];
  const ink = ['var(--ink)','var(--shade)','var(--spot)'];
  let scroll = $state(0);
  let height = $state(1);
  const t = $derived(Math.min(1,Math.max(0,scroll/Math.max(1,height*2))));
  const stop = $derived(Math.round(t*2));
  const view = $derived(project(0.96+3.4*t, 0.26+.24*Math.sin(t*Math.PI)));

  function project(turn:number, pitch:number) {
    const cos=Math.cos(turn), sin=Math.sin(turn);
    const rise=Math.sqrt(1-pitch*pitch);
    const xs:number[]=[], ys:number[]=[];
    const point = (x:number,z:number,h:number) => {
      const u = cos*x-sin*z;
      const v = (sin*x+cos*z)*pitch-h*rise;
      xs.push(u); ys.push(v);
      return u+','+v;
    };
    const objects=blocks.map(([x,z,h,w,d,base,m],id)=>{
      const a = Math.sign(sin)*w/2, b = Math.sign(cos)*d/2;
      const near = point(x+a,z+b,base+h);
      const left = point(x-a,z+b,base+h);
      const right = point(x+a,z-b,base+h);
      const foot = point(x+a,z+b,base);
      return {id, base, paint:ink[m], depth:(x*sin+z*cos)*rise+(base+h*.5)*pitch,
        front:[near,left,point(x-a,z+b,base),foot].join(' '),
        side:[near,right,point(x+a,z-b,base),foot].join(' '),
        roof:[near,left,point(x-a,z-b,base+h),right].join(' ')
      };
    }).sort((a,b)=>a.base-b.base || a.depth-b.depth);
    const l=Math.min(...xs), r=Math.max(...xs), u=Math.min(...ys), d=Math.max(...ys);
    return {objects,frame:[l-29,u-26,r-l+58,d-u+52].join(' ')};
  }

  function advance() {
    window.scrollTo({ top:((stop+1)%3)*height, behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth' });
  }
</script>

<svelte:window bind:scrollY={scroll} bind:innerHeight={height}/>
<main>
  <section>
    <header><small>Roof terraces</small><h1>Monastery</h1></header>
    <div>
      <svg aria-label="Study of Monastery" role="img" viewBox={view.frame}>
        {#each view.objects as block (block.id)}
          <g fill={block.paint}>
            <polygon points={block.front} />
            <polygon points={block.side} class="shadow"/>
            <polygon points={block.roof} class="light"/>
          </g>
        {/each}
      </svg>
    </div>
    <footer>
      <output>0{stop+1} / 03　{stops[stop]}</output>
      <button onclick={advance}>{stop===2 ? 'Reset' : 'Orbit ↗'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(30.0% 0.051 20.5); --ink: oklch(94.2% 0.028 86.6); --spot: oklch(73.8% 0.137 37.6); --shade: oklch(59.8% 0.033 142.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:300dvh }
  section { height:100dvh; display:grid; box-sizing:border-box; padding:5dvh 6vw; gap:4dvh; position:sticky; top:0; overflow:clip; grid-template-areas:"model" "name" "progress"; grid-template-rows:1fr auto auto }
  header { grid-area:name; align-self:center; text-align:right }
  small { font:600 clamp(.8rem,1.25vw,1.45rem) system-ui; text-transform:uppercase; letter-spacing:.14em }
  h1 { margin:.16em 0 0; font-weight:inherit; font-size:clamp(2.3rem,10vw,5rem); line-height:1; font-style:italic }
  div { grid-area:model; min-height:0; position:relative; border-bottom:4px solid; background:repeating-linear-gradient(62deg,transparent 0 34px,color-mix(in oklch,var(--ink) 15%,transparent) 34px 35px) }
  svg { width:100%;height:100%;position:absolute;inset:0 }
  polygon { stroke:var(--paper);stroke-width:.8;stroke-linejoin:round }
  .shadow {filter:brightness(.62)}
  .light {filter:brightness(1.34)}
  footer { grid-area:progress; align-self:center; display:flex; align-items:center; justify-content:space-between; gap:1em; border-top:1px solid; padding-top:1em; font:500 clamp(.85rem,1.25vw,1.55rem) system-ui }
  @media (min-width:965px) {
    section { grid-template-areas:"name model" "progress model"; grid-template-rows:1fr auto; grid-template-columns:44fr 56fr; padding:6dvh 5vw;column-gap:4vw }
    h1 {font-size:min(4.4vw,17dvh)}
    header {text-align:left}
  }
  @media (prefers-reduced-motion:no-preference) {
    svg {animation:rise 3.37s ease-in-out infinite alternate}
    @keyframes rise {from {transform:translateY(3%) scale(.92)} to {transform:translateY(-3%) scale(1.02)}}
  }
</style>
