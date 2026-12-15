from atlas import *
def poem(n,title,haiku,verse,base,flow,seam,plan,ink='',margin='',pal=''):
 dep,i,w=lookup(13,n)
 lay,columns,rows=[
 ('"caption knot" "poem knot" "toggle knot"','53fr 47fr','auto 1fr auto'),
 ('"knot caption" "knot poem" "knot toggle"','51fr 49fr','auto 1fr auto'),
 ('"knot knot" "poem caption" "poem toggle"','64fr 36fr','1fr auto auto'),
 ('"caption poem" "toggle poem" "knot knot"','28fr 72fr','auto auto 1fr'),
 ('"caption knot" "poem knot" "poem toggle"','55fr 45fr','auto 1fr auto'),
 ('"knot poem" "caption poem" "toggle poem"','43fr 57fr','1fr auto auto')][plan]
 vertical,heights=[
 ('"caption toggle" "knot knot" "poem poem"','auto 1fr auto'),
 ('"knot knot" "poem poem" "caption toggle"','1fr auto auto'),
 ('"poem poem" "knot knot" "caption toggle"','auto 1fr auto'),
 ('"caption toggle" "poem poem" "knot knot"','auto auto 1fr')][n%4]
 verse1=haiku.split('|');verse2=verse.split('|')
 longest=max(map(len,verse1+verse2))
 font=round(min(11,135/longest),2)
 if w==3:font=round(font*.75,2)
 if n in(1,12,20):font=round(font*.82,2)
 if w in(0,6):font=round(font*1.07,2)
 count=max(len(verse1),len(verse2))
 big=round(font*[.54,.5,.65,.63,.56,.59][plan],2)
 options=['yPercent:-18,rotation:-4','skewX:-21,scaleY:.84','xPercent:7,yPercent:15','scale:.8,rotation:7','rotationX:51,skewY:5','yPercent:25,rotation:4','scaleX:.74,skewX:17','rotationY:41,yPercent:-9'][n%8]
 src=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  import {{ gsap }} from 'gsap';
  import {{ SplitText }} from 'gsap/SplitText';

  const stanzas={json.dumps([verse1,verse2],ensure_ascii=False)};
  let turn=$state(false);
  function read(node:HTMLElement){{
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{{
      const split=SplitText.create(node,{{type:'words',tag:'span'}});
      gsap.to(split.words,{{
        {options},duration:{1.61+n%5*.3:.2f},ease:'sine.inOut',
        stagger:{{amount:{1.16+n%5*.26:.2f},from:'{["center","end","start","edges"][n%4]}'}},repeat:-1,yoyo:true
      }});
      return ()=>split.revert();
    }});
    return ()=>{{
      media.revert();
      if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    }};
  }}
</script>

<main>
  <header>
    <small>Verse 0{{turn?2:1}}</small>
    <h1>{title}</h1>
  </header>
  <figure>
    <svg viewBox="-355 -300 710 600" aria-hidden="true">
      {base}
      <g class="gloss">{flow}</g>
    </svg>
  </figure>
  <section aria-label="Poem" aria-live="polite">
    {{#key turn}}
      <p>
        {{#each stanzas[turn?1:0] as phrase (phrase)}}
          <span class="line" {{@attach read}}>{{phrase}}</span>
        {{/each}}
      </p>
    {{/key}}
  </section>
  <button aria-pressed={{turn}} onclick={{()=>turn=!turn}}>{{turn?'First verse':'Next verse'}}</button>
</main>

<style>
{theme_for(w,n*3+1,pal)}
  main {{height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:{vertical};grid-template-rows:{heights};grid-template-columns:56fr 44fr;gap:3dvh 3vw;padding:4dvh 5vw}}
  header {{grid-area:caption;align-self:center}}
  small {{font:600 clamp(.78rem,1.1vw,1.52rem) system-ui;letter-spacing:.15em;text-transform:uppercase}}
  h1 {{font-size:clamp(1.34rem,5.6vw,3.5rem);line-height:1.03;letter-spacing:-.033em;margin:.17em 0 0}}
  figure {{position:relative;grid-area:knot;margin:0;overflow:hidden;{seam}}}
  svg {{position:absolute;inset:0;width:100%;height:100%;overflow:visible}}
  section {{grid-area:poem;align-self:center}}
  .line {{display:block}}
  p {{letter-spacing:-.055em;line-height:1.09;white-space:pre;perspective:900px;margin:0;font-size:min({font}vw,{45/count:.1f}dvh);{ink}}}
  button {{grid-area:toggle;align-self:center;padding:.4em;min-height:6.7dvh}}
  button[aria-pressed=true] {{color:@p;background:@i}}
  @media(min-width:960px){{
    main {{grid-template-areas:{lay};grid-template-columns:{columns};grid-template-rows:{rows};padding:5dvh 5vw;gap:3dvh 4vw}}
    h1 {{font-size:min(3.1vw,6.4dvh)}}
    p {{font-size:min({big}vw,{(41 if plan in (2,3) else 64)/count:.1f}dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference){{
    .gloss {{animation:pause {3.14+n%6*.66:.2f}s ease-in-out alternate infinite}}
    @keyframes pause {{to{{transform:{pair(n+1)}}}}}
  }}
  {margin}
</style>"""
 saveScene(dep,i,w,title,f'Animate a two-stanza miniature called {title}, beginning “{verse1[0]}”. Use GSAP on actual words, an illustrated marginal note, and direct control of the verse.',f'Let the illustration provide a sustained note while staggered words take shorter breaths. Use {options} and a sine envelope. Keep the broken lines intact in 390×844 and 1440×900 layouts. Remount the split on each verse and restore the text on exit.',src,['gsap','gsap/SplitText'])
poem(0,'Porcelain','A white lip|cups the|last cloud.','My hands|remember|the kiln.',oval(0,166,305,44,'@a')+path('M-239 -85Q0 422 239 -85Z','@b'),oval(0,-84,239,68,'@c')+rows(3,line('M-86 -88Q-37 -156 -99 -265','@i',4),69,0),'border-inline:1px solid @b',0,'font-style:italic')
poem(1,'Rush Hour','Red stops.|Blue goes.|We wait.','At noon|the street|says yes.',rect(-119,-251,238,502,0,'@i'),dot(0,-115,82,'@a')+dot(0,115,82,'@b'),'background:'+stage(2),2,'text-transform:uppercase')
poem(2,'Blackbird','Out of|the dark|a comma.','The bird|takes up|my song.',sun('@a',17,11,191)+dust(81),path('M-227 -56L-16 6Q111 -126 221 -108Q78 -62 2 99Z','@p'),'background:'+stage(1),1,'font-style:italic;text-align:right')
poem(3,'Crate Song','KICK|THE|FLOOR','LIFT|THE|ROOF',rect(-213,-218,426,432,2,'@b'),burst(0,0,261,102,13,'@a'),'background:@i;rotate:-6deg',5,'text-shadow:.05em .03em @b')
poem(4,'Lake Metal','Under ice|a key|still turns.','Under us|a door|opens.',rings(15,'@b',7),dot(-61,0,87,'none','@a',34)+line('M7 0H223V89M167 0V63','@i',27),'background:linear-gradient(41deg,@p,@c,@b);border-radius:50%',3,'text-align:right')
poem(5,'Threshold','A wall|remembers|the door.','A hand|remembers|the brass.',poles(16,'@b',61),rect(-107,-182,251,412,0,'@i')+dot(85,33,23,'@a'),'border-bottom:2rem solid @a',4)
poem(6,'Spectrum','A colour|with no|name yet.','A window|left open|in light.',halo(16,264,'@c',8),path('M-273 167L0 -216L289 166Z','@b')+bundle('@a'),'background:linear-gradient(19deg,@a,@p);border-radius:0 55%',0,'font-style:italic')
poem(7,'Pebble','The small|stone sinks|in silence.','Its circle|lingers|on water.',rows(6,oval(0,109,239,52,'none','@b',6),0,19),oval(0,-56,109,121,'@a'),'border-block:3px double @i',2,'text-align:center')
poem(8,'Honeycomb','One room|for every|summer.','One door|for every|bee.',burst(0,0,245,208,6,'@a'),ray(6,dot(0,-125,57,'@c'))+dot(0,0,43,'@i'),'background:'+stage(4),1,'text-align:right')
poem(9,'Herbarium','Pressed|flat as|a secret.','One leaf|holds up|the year.',line('M-137 264L103 -278','@b',11),rows(4,oval(-131,-181,93,48,'@a')+oval(104,-174,102,34,'@c'),0,111),'background:@b;border-radius:50% 0 0 0',3,'font-style:italic')
poem(10,'Sumi','A wet line|becomes|a crane.','Its flight|ends in|my sleeve.',sun('@a',73,-71,121),line('M-309 101Q-111 -58 14 63Q164 -132 293 -57','@i',27),'background:'+stage(2),5,'text-align:center')
poem(11,'Colour Bath','Dip twice|in the|same sky.','One hand|is violet|at dusk.',bundle('@a'),dot(23,-11,167,'@b')+rings(7,'@c',7),'border-radius:50%;background:radial-gradient(@b,@p)',0,'text-shadow:.054em .04em @a')
poem(12,'Zero Time','Orbit 01|time out|of sync.','Orbit 02|the stars|catch up.',dust(141)+halo(3,264,'@b',5),dot(163,78,51,'@a')+dot(-163,-78,51,'@a'),'background:'+stage(4)+';outline:1px solid',4,'text-transform:uppercase')
poem(13,'Lintel','Between|two stones|a shadow.','Between|two steps|a day.',rows(3,rect(-203,-172,112,403,0,'@b'),159,0),rect(-267,-251,545,84,1,'@i'),'border-bottom:.5rem solid @a',1,'text-align:right')
poem(14,'Signal Poem','I send|one pulse|into fog.','A second|finds me|at home.',rows(13,line('M-416 -244H453','@b',6),0,47),line('M-324 0H-169L-101 -172L35 159L113 -71L169 1H327','@a',17),'outline:3px solid @b',2)
poem(15,'Morning Fog','The sun|is a coin|in milk.','Spend it|before|the rain.',sun('@c',-13,11,196),wave('@b',-51,9),'background:linear-gradient(@a,@p);border-radius:16rem 16rem 0 0',0,'font-style:italic')
poem(16,'Brick Dust','We build|a little|weather.','It rains|inside|the hall.',rows(4,rect(-262,-59,533,38,0,'@b'),0,67),rows(8,line('M-171 -271L-223 -8','@a',14),59,0),'background:'+stage(3),4)
poem(17,'Windfall','Soft fruit|learns|to fall.','The grass|turns into|a cradle.',waves('@b'),dot(1,-33,128,'@a')+oval(76,-163,84,35,'@i'),'border-radius:50%;background:'+stage(9),5,'font-style:italic')
poem(18,'Cicada','I hear|the heat|before it|arrives.','One note|dries out|a field|of grass.',poles(16,'@b',59),oval(0,0,77,159,'@i')+oval(-92,-41,71,153,'@a')+oval(92,-41,71,153,'@a'),'border-top:.5rem solid @i',1,'text-align:right')
poem(19,'Aftertone','Two suns|cross the|window.','The glass|keeps|one back.',dot(-112,-17,146,'@b')+dot(112,17,146,'@a'),rows(9,rect(-273,-237,19,471,9,'@c'),66,0),'background:linear-gradient(to right,@a,@p,@b)',3)
poem(20,'Radar','A point|of light|takes aim.','I wait|inside|its arc.',rings(12,'@b',4,21),path('M0 0L-188 -221L102 -276Z','@a')+dot(0,0,21,'@i'),'border-radius:50%;background:'+stage(4),2,'text-transform:uppercase')
poem(21,'Soft Glass','I held|a colour|too long.','It left|a mark|of light.',petal('@a',7),dot(0,0,129,'@c')+halo(12,167,'@b',4),'border-radius:50% 0;background:'+stage(1),0,'text-align:center')
poem(22,'Night Bloom','The seed|is awake|at noon.','The seed|dreams|in pink.',line('M0 -59V327','@b',39),translate(petal('@a',8),0,-31)+dot(0,-31,99,'@c'),'background:'+stage(8)+';border-radius:50% 50% 0 0',1,'font-style:italic')
poem(23,'Station Steps','The stair|keeps its|own time.','A train|runs late|in brass.',rows(8,rect(-293,-176,176,33,0,'@i'),59,53),dot(108,-88,111,'@a'),'border-inline:6px double @b',3)
poem(24,'Paper Wind','A small|crease|in the sky.','My letter|lands on|the lake.',wave('@b',88,5),path('M-286 -114L294 -191L11 53L-13 -31Z','@a')+path('M-12 -31L294 -191L89 -25L0 68Z','@i'),'background:'+stage(2),5,'font-style:italic')
