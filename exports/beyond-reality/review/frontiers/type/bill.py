from atlas import *
def bill(n,title,show,label,motif,layer,framing,look,plan,shift,block='',p='',size=0):
 dep,i,w=lookup(5,n)
 first,second=title.split(' ')
 maxlen=max(len(first),len(second))
 wide=[('"art type" "art date" "art btn"','56fr 44fr','1fr auto auto'),('"type art" "date art" "btn art"','43fr 57fr','1fr auto auto'),('"date btn" "art art" "type type"','1fr 26vw','auto 1fr auto'),('"type date" "type art" "type btn"','51fr 49fr','auto 1fr auto'),('"art type" "art date" "btn date"','47fr 53fr','1fr auto auto'),('"date art" "type art" "btn art"','52fr 48fr','auto 1fr auto')][plan]
 mob=['"date btn" "type type" "art art"','"art art" "type type" "date btn"','"type type" "art art" "date btn"','"date btn" "art art" "type type"'][n%4]
 vert=['auto auto 1fr','1fr auto auto','auto 1fr auto','auto 1fr auto'][n%4]
 moves=['yPercent:-23,rotation:-11','rotationX:57,yPercent:16','rotation:16,scaleY:.68','xPercent:12,skewY:19','scaleX:.66,rotationY:-25','yPercent:23,scale:.8','skewX:-25,yPercent:-10','scaleY:1.25,rotationZ:6'][shift]
 size=size or min(13,round((42 if plan in(3,4,5)else 37)/maxlen,2))
 if w in (8,0,6):size=round(size*1.19,2)
 if plan==2:size=min(12,round(91/(maxlen*2+1),2))
 src=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  import {{ gsap }} from 'gsap';
  import {{ SplitText }} from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {{
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{{
      const split=SplitText.create(title,{{type:'chars',tag:'span'}});
      const run=gsap.to(split.chars,{{
        {moves},ease:'sine.inOut',duration:{1.24+n%6*.16:.2f},stagger:{.045+n%5*.019:.3f},repeat:-1,yoyo:true
      }});
      return ()=>{{run.kill();split.revert();}};
    }});
    return ()=>{{media.revert();gsap.globalTimeline.clear();gsap.ticker.sleep();}};
  }}
</script>

<main class={{{{back}}}}>
  <h1 {{@attach print}}>{first}<br/>{second}</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {motif}
    </svg>
  </figure>
  <aside><small>{show}</small><p>{label}</p></aside>
  <button aria-pressed={{back}} onclick={{()=>back=!back}}>{{back?'Face A':'Face B'}}</button>
</main>

<style>
{theme_for(w,n+25,p)}
  main {{box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:{mob};grid-template-columns:1fr 30vw;grid-template-rows:{vert};gap:3dvh 3vw}}
  h1 {{grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min({round((78 if w!=3 else 73)/maxlen,2)}vw,14dvh);letter-spacing:-.046em;margin:0;{look}}}
  figure {{grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:{layer};{framing}}}
  svg {{position:absolute;inset:0;width:100%;height:100%}}
  aside {{grid-area:date;align-self:center}}
  small {{font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}}
  p {{font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}}
  button {{grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}}
  .back figure {{filter:hue-rotate(122deg) invert(.91)}}
  .back svg {{transform:rotate({-23-n}deg) scale(.74)}}
  button[aria-pressed=true] {{background:@i;color:@p}}
  @media(min-width:970px) {{
    main {{grid-template-areas:{wide[0]};grid-template-columns:{wide[1]};grid-template-rows:{wide[2]};padding:5dvh 4vw}}
    h1 {{font-size:min({size}vw,19dvh)}}
    {'h1{display:flex;gap:3vw;justify-content:center;max-height:17dvh}' if plan==2 else 'aside{border-top:1px solid;padding-top:1em}'}
  }}
  @media(prefers-reduced-motion:no-preference) {{
    svg {{animation:beat {3.01+n%6*.49:.2f}s ease-in-out alternate infinite}}
    figure,svg {{transition:transform .75s,filter .72s}}
    @keyframes beat {{to{{translate:{[-4,5,1][n%3]}% {-5-n%4}%;rotate:{-8+n%14}deg}}}}
  }}
  {block}
</style>"""
 saveScene(dep,i,w,title,f'Make a two-sided animated poster for {title}, {show.lower()} at {label}. Choreograph the lettering with GSAP SplitText. Offer a second colourway.',f'Stagger individual letters of the masthead using {moves}. Recompose the paper grid from 390×844 to 1440×900, layering hand-cut graphics beside the type. Gate animation by motion preference, release SplitText and stop the GSAP ticker.',src,['gsap','gsap/SplitText'])
bill(0,'Silver Coil','Sculpture','Glasshouse',halo(28,258,'@i',4)+dot(0,0,76,'@c'),'linear-gradient(26deg,@a,transparent)','border-radius:46%','font-style:italic',0,3)
bill(1,'Red Bass','Warehouse party','Hall Six',rows(4,rect(-291,-161,126,321,0,'@i'),153,0)+rose(9,'@a'),'@b','border:1px solid @i','text-transform:uppercase;text-shadow:.046em .04em @b',3,1)
bill(2,'Quiet Table','Clay club','Workshop',oval(-24,-19,249,228,'@c')+dot(61,-68,132,'@a')+dot(-71,86,101,'@b'),'@p','border-block:7px double @b','text-align:right',1,4)
bill(3,'Dark Halo','Chamber music','Room Two',dot(0,0,245,'@b')+dot(-64,-22,188,'@p')+dust(),'radial-gradient(ellipse,@b,transparent 69%)','border-radius:50%','rotate:-6deg',4,6)
bill(4,'Twin Peak','Open studio','West Pier',path('M-282 236L-68 -216L89 236Z','@p')+path('M-144 193L111 -216L296 193Z','@i'),'@a','border-radius:56% 0','text-transform:uppercase',5,0)


bill(5,'Ink Lake','On paper','Mori Hall',sun('@a',77,-64,173)+wave('@i',29,9),'@p','border-radius:0 62% 0 0','font-style:italic',0,5)
bill(6,'Wild Lime','Flower market','North Gate',petal('@a',11)+dot(0,0,98,'@i')+dot(0,0,41,'@c'),'@b','border-radius:100% 0 100% 100%','text-align:center',1,6)
bill(7,'Violet Drift','Light show','High Garden',rows(18,oval(0,-223,293,67,'none','@p',13),0,27),'linear-gradient(165deg,@a,@c,@b)','border-radius:150px','text-shadow:.055em 0 @b',2,2)
bill(8,'Axial Mode','Simulation','Unit 08',rows(6,rect(-299,-244,600,42,0,'@b'),0,100)+ray(6,rect(-17,-266,34,175,2,'@a'))+rings(4),'@p','outline:1px solid','text-transform:uppercase',3,7)
bill(9,'Brass Wall','Public art','Arcade',poles(16,'@a')+path('M-300 300V80A300 300 0 0 1 300 80V300Z','@i')+bars('@b'),'@p','border-radius:50% 50% 0 0','letter-spacing:-.08em',4,0)
bill(10,'Mono Box','Talk series','Club One',rect(-218,-149,427,321,0,'@i')+word('1',0,156,413,248,'@b','@b'),'@a','rotate:5deg','font-style:italic',1,1)
bill(11,'Tin Wave','New media','Port Nine',bundle('@i'),'radial-gradient(ellipse at top left,@a,@b,@p)','clip-path:polygon(0 0,90% 9%,100% 99%,23% 75%)','text-transform:uppercase',5,6)
bill(12,'Drum Lab','Beat session','The Pit',ray(6,rect(-77,-298,162,333,0,'@i','@p',12))+rose(14,'@b'),'@a','border-radius:32%','text-align:right;rotate:4deg',0,4)
bill(13,'Past Lives','Archive','Foundry',rect(-210,-261,377,480,14,'@i')+rect(-132,-197,358,450,12,'@a')+oval(44,35,116,153,'@p'),'@b','border:8px double @p','font-style:italic;letter-spacing:.01em',3,3)
bill(14,'Final Reel','After hours','Cinema 9',rows(15,dot(-261,-222,10,'@i'),0,34)+rows(15,dot(261,-222,10,'@i'),0,34)+sun('@i',0,0,192)+word('9',0,114,324,204,'@p'),'@b','border-block:26px solid @a','font-style:italic',2,7)
bill(15,'Glass Eye','Prism club','Canal West',oval(0,0,300,166,'@p')+dot(0,0,142,'@i')+rings(7,'@a',8)+dot(66,-61,41,'@c'),'conic-gradient(@a,@b,@a,@b,@a)','border-radius:50%','letter-spacing:-.09em',5,2)
bill(16,'Leaf Lore','Plant walk','Gate Five',rows(5,oval(-168,-221,131,46,'@c')+oval(154,-221,131,46,'@i'),0,112)+line('M0 -310V320','@p',21),'@a','rotate:-11deg;border-radius:36%','text-align:left',4,5)
bill(17,'Dot Line','Network','Array',loop(95,'<circle cx={-263+j*58%580} cy={-239+Math.floor(j/10)*57} r={j%24+3} fill="@a"/>'),'@i','clip-path:polygon(24% 0,100% 0,84% 100%,0 100%)','text-transform:uppercase',0,4)
bill(18,'Soft Bell','Sound bath','Still Hall',path('M-222 102Q-155 59 -139 -121Q0 -371 139 -121Q155 59 222 102Z','@i')+dot(0,123,73,'@a')+oval(0,254,228,22,'none','@b',5),'@p','border-radius:50%;outline:1px solid','text-align:center',1,2)
bill(19,'Sand Form','Architecture','Pavilion',path('M-230 223L-32 -201L277 239Z','@i')+path('M-230 223L-32 -201L-3 239Z','@b')+dot(144,-105,74,'@a'),'@p','border-bottom:4rem solid @b','text-transform:uppercase',2,0)
bill(20,'Still Clay','Porcelain','Bench 6',oval(0,180,257,64,'@b')+path('M-129 -211H129Q73 -124 154 -41Q221 87 116 181H-116Q-221 87 -154 -41Q-73 -124 -129 -211Z','@i')+oval(0,-211,129,33,'@a'),'@p','border:1px solid;border-radius:0 50%','font-style:italic',5,5)
bill(21,'Acid Cat','Punk matinee','Door 7',path('M-232 1L-231 -266L-112 -127L101 -143L266 -260L224 2Q242 274 0 257Q-231 239 -232 1Z','@b')+dot(-107,2,62,'@i')+dot(107,2,62,'@i')+word('X',0,172,107,101,'@i'),'@a','rotate:7deg','rotate:-7deg',3,3)
bill(22,'High Tide','Book fair','Pier Hall',rows(5,path('M-300 -300L300 -179H-300Z','@p'),0,130),'@i','border-right:8vw solid @a','text-transform:uppercase',4,4)
bill(23,'Mirror Man','Optics','Studio 1',rows(7,rect(-291,-235,46,462,23,'@c'),91,0)+oval(11,-63,148,143,'@b','@a',24)+oval(10,183,177,99,'@a'),'linear-gradient(to right,@b,@i,@a)','border-radius:60% 0','text-shadow:-.04em 0 @b',1,0)
bill(24,'Last Tram','Film cycle','Station',skyline('@b')+rect(-200,-176,400,367,31,'@a')+rect(-170,-145,340,152,16,'@p')+dot(-117,112,35,'@i')+dot(117,112,35,'@i'),'@p','border-radius:50% 50% 0 0','font-style:italic;letter-spacing:.02em',0,6)

