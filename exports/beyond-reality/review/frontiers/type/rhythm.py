from travel import *
def score(n,title,phrase,beat,surface,d,accent,band,frame,layout,verse='',liner='',css='',pal=''):
 dep,i,w=lookup(10,n)
 name=idcode(10,n)
 track='　'.join([phrase]*8)
 if dep==2:
    s,p,k,libs=writing(verse,liner,w,2)
    inside='<article>'
    close='</article>'
    rules=navcss+' article {position:sticky;top:0} figure {transition:none}'
    extra="""    @supports (animation-timeline:scroll()){
      .matrix {animation:travel both linear;animation-timeline:scroll(root block)}
      @keyframes travel {50%{transform:scale(1.45) translateX(-9%)}to{transform:rotate(-22deg) scale(1.82)}}
    }"""
    prompt='Build three chapters with scroll-linked reframing and Next and Note actions.'
 else:
    s=f"""<script lang="ts">
  import '{fontinfo(w)[0]}';
  import {{ prefersReducedMotion }} from 'svelte/motion';
  let remix=$state(false);
</script>
<main class={{{{remix}}}}>"""
    p=f'<p>{beat} bpm</p>'
    k='<footer><button aria-pressed={remix} onclick={()=>remix=!remix}>{remix?\'Original mix\':\'Dub mix\'}</button></footer>'
    libs=[]
    inside=''
    close=''
    rules=f"""  .remix .matrix {{transform:{pair(n)} scale(1.17);filter:hue-rotate({144+n*5}deg)}}
  .remix button {{background:@i;color:@p}}
  button {{width:100%;min-height:7dvh}}"""
    extra='    .matrix {transition:transform .87s,filter .55s}'
    prompt='Add a dub mix that changes both the graphic treatment and lyric.'
 host='article' if dep==2 else 'main'
 text=("{pages[page].toUpperCase()}　"+track) if dep==2 else "{remix?'"+'　'.join([title.upper()]*8)+"':'"+track+"'}"
 grid,cols,lines=[
 ('"groove head" "groove text" "groove action"','61fr 39fr','auto 1fr auto'),
 ('"head groove" "text groove" "action groove"','42fr 58fr','1fr auto auto'),
 ('"head text" "groove groove" "groove groove" "action action"','51fr 49fr','auto 1fr 1fr auto'),
 ('"groove groove" "head text" "head action"','56fr 44fr','1fr auto auto'),
 ('"head action" "groove groove" "text text"','58fr 42fr','auto 1fr auto')][layout]
 tiny,heights=[('"head" "groove" "text" "action"','auto 1fr auto auto'),('"groove" "head" "text" "action"','1fr auto auto auto'),('"head" "text" "groove" "action"','auto auto 1fr auto')][n%3]
 pace=60/beat
 markup=f"""{s}
  {inside}
  <h1>{title}</h1>
  <figure>
    <svg viewBox="-410 -298 820 596" aria-hidden="true">
      <defs><path id="{name}" d="{d}"/></defs>
      <g class="matrix">
        {surface}
        <g class="beat">{accent}</g>
        <use href="#{name}" fill="none" stroke="{band}" stroke-width="{74+n%5*8}" stroke-linecap="round"/>
        <text font-size="{50+n%5*5}" fill="{'@p' if band=='@i' else '@i'}" dy="{17+n%5*1.5}">
          <textPath href="#{name}" startOffset="-9%">
            {text}
            {{#if !prefersReducedMotion.current}}
              <animate attributeName="startOffset" values="-9%;-46%;-9%" dur="{pace*21:.3f}s" repeatCount="indefinite"/>
            {{/if}}
          </textPath>
        </text>
      </g>
    </svg>
  </figure>
  {p}
  {k}
  {close}
</main>
<style>
{theme_for(w,n+4,pal)}
{rules}
  {host} {{height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:{tiny};grid-template-rows:{heights};padding:4dvh 5vw;gap:2dvh 3vw}}
  h1 {{grid-area:head;align-self:center;font-size:clamp(2.65rem,11.4vw,6.2rem);line-height:.94;letter-spacing:-.062em;margin:0}}
  figure {{grid-area:groove;position:relative;overflow:hidden;margin:0;{frame}}}
  svg {{position:absolute;width:100%;height:100%;inset:0;overflow:visible;letter-spacing:.04em}}
  .beat {{transform-origin:center;transform-box:fill-box}}
  p {{grid-area:text;font-size:clamp(1.44rem,{5.4 if dep==2 else 7}vw,2.95rem);margin:0;align-self:center;line-height:1.1}}
  footer {{grid-area:action;align-self:center}}
  @media(min-width:970px) {{
    {host} {{grid-template-areas:{grid};grid-template-columns:{cols};grid-template-rows:{lines};padding:5dvh 4vw;gap:3dvh 3vw}}
    h1 {{font-size:min({[6,6.5,5.8,7,6][layout]}vw,11dvh)}}
    p {{font-size:min({3.15 if dep==2 else 4.25}vw,7dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference) {{
    .beat {{animation:pulse {pace*3:.3f}s cubic-bezier(.21,.72,.32,1) alternate infinite}}
    @keyframes pulse {{to{{transform:{pair(n+3)}}}}}
{extra}
  }}
  {css}
</style>"""
 saveScene(dep,i,w,title,f'Choreograph moving type for {title} with the refrain “{phrase}”. Set the beat at {beat} bpm and the type on a physical curve. {prompt}',f'A curved score conducts the words, each beat taking 60/{beat} seconds. Pulse the counterpoint on every third beat and reverse the refrain over twenty-one. Fit the groove into a portrait 390×844 cover or wide 1440×900 insert and pause both clocks on reduced motion.',markup,libs)
score(0,'Lift Music','UP • DOWN',89,poles(12,'@b',78),'M-292 262V-172Q-292 -222 -236 -222H261V238',path('M-129 61L0 -119L129 61Z','@a'),'@i','border-block:1px solid',0)
score(1,'Wind Bell','listen again',62,sun('@a',143,-89,122),'M-411 78Q-193 -142 0 33T400 -54',rows(3,oval(-112,69,52,186,'none','@b',7),111,0),'@c','background:'+stage(4),3,css='h1{font-style:italic}')
score(2,'Code Beat','01 + 10',128,rows(8,line('M-384 -272H397','@b',9),0,77),'M-315 -193H341V72H-337V202H313',word('01',0,-39,169,368,'@a'),'@i','outline:1px solid;background:'+stage(4),1,css='h1{text-transform:uppercase}')
score(3,'Petal Tone','la la lilac',87,translate(petal('@b',12),-81,-31),'M-391 -106C-222 -143 -190 104 -58 163Q197 288 357 -123',dot(0,0,113,'@a'),'@c','border-radius:50% 0;background:'+stage(9),2)
score(4,'Mirror Dub','back to back',106,halo(23,299,'@a',4),'M-359 115C-162 -383 166 376 368 -109',dot(-119,-102,113,'@c')+dot(131,87,104,'@b'),'@i','background:conic-gradient(@p,@b,@a,@p);border-radius:50%',0)
score(5,'Deep Ink','READ IT OUT',113,bars('@a',7),'M-319 209L-127 -189L128 165L328 -192',rect(-238,-226,454,464,0,'@b'),'@i','border-bottom:6dvh solid @b',4,css='h1{text-transform:uppercase}')
score(6,'Crush It','BAM • BAM',157,rose(17,'@b'),'M-429 76L-45 -101L145 72L431 -57',word('!!',27,132,332,341),'@c','background:@a;rotate:-6deg',3,css='h1{text-transform:uppercase;rotate:4deg}')
score(7,'Wet Chrome','Liquid Loop',96,oval(-74,27,204,228,'@c'),'M-369 184C-422 -211 -92 -296 0 -53C135 279 362 293 387 -70',rings(9,'@a',12,24),'@i','background:linear-gradient(114deg,@a,@p,@b);border-radius:0 100% 0 0',1)
score(8,'Night Car','taxi taxi',77,skyline('@b')+dust(),'M-406 87Q-6 190 411 98',rect(-142,-58,286,147,36,'@a')+dot(-81,108,49,'@i')+dot(91,108,49,'@i'),'@i','background:'+stage(9),2,css='h1{font-style:italic}')
score(9,'Lute Study','Allegro',108,rows(6,line('M-385 -117H385','@i',4),0,45),'M-377 -167Q0 172 371 -183',oval(51,63,127,175,'@b')+dot(49,94,76,'@a'),'@c','border:9px double @b;border-radius:6rem 0',4)
score(10,'Radar Love','ONE PING',124,rings(12,'@b',2,28)+line('M-368 0H369M0 -297V296'),'M-247 137A241 242 0 1 1 204 150',path('M0 0L288 -79L219 -202Z','@a'),'@i','background:'+stage(4),0,css='h1{text-transform:uppercase}')
score(11,'Cross Beam','clang clang',96,path('M-326 241L-74 -234H68L267 216Z','@b'),'M-323 82Q-239 -169 -9 -93T291 -115',line('M-324 -177L281 112','@a',51),'@i','background:linear-gradient(50deg,@p 51%,@c 51%)',1)
score(12,'Soft Drum','ton • ton',73,oval(0,0,229,181,'@b'),'M-314 -167C-187 128 137 166 336 -95',dot(12,43,153,'@a')+dot(-82,-106,67,'@c'),'@i','border-block:1px solid',3,css='svg{rotate:-22deg}')
score(13,'Candy Pop','sugar rush',123,rows(8,oval(-216,-273,248,26,'@b'),67,75),'M-362 131C-132 -260 136 2 372 -135',burst(66,64,191,146,8,'@c'),'@i','background:linear-gradient(43deg,@b,@a);border-radius:20rem 20rem 0 0',4)
score(14,'Bird Call','a little wren',82,line('M-252 -309V320M-406 136H407','@b',21),'M-253 168Q-334 -108 -4 -204Q327 -211 292 78',oval(0,10,131,96,'@a')+dot(64,-26,18)+path('M125 -39L198 -11L112 6Z'),'@i','background:'+stage(5),0)
score(15,'Torch Song','hold the line',60,dust(117)+sun('@b',0,0,191),'M-411 -107Q-109 179 435 -120',path('M-111 134L39 -213Q67 -53 118 139Z','@a'),'@c','border-radius:50%;background:'+stage(1),2,css='h1{font-style:italic}')
score(16,'Spin Class','Rondo No. IX',99,rows(11,rect(-227,-257,15,513,2,'@b'),48,0),'M-230 176A229 210 0 1 1 207 166',sun('@a',0,0,144)+word('IX',0,74,206,181),'@i','background:'+stage(3),1)
score(17,'On Repeat','DA DA DA',111,rect(-318,-191,648,388,2,'@a'),'M-393 221L-177 -219L55 193L303 -193',rows(4,dot(-232,42,79,'@b'),153,0),'@i','background:'+stage(2),3,css='h1{text-transform:uppercase}')
score(18,'Steel Band','RING OUT',120,bundle('@b'),'M-365 -56Q0 251 383 -76',halo(7,229,'@a',18),'@c','background:linear-gradient(to top,@b,@p,@a);border-radius:0 0 50% 50%',4)
score(19,'Power Chord','TURN IT UP',159,ray(10,rect(-25,-265,51,219,0,'@a')),'M-362 197L-77 -189L121 166L367 -210',dot(8,-9,155,'@b')+dot(8,-9,75,'@i'),'@i','background:@p;outline:9px solid @a;outline-offset:-12px',0,css='h1{font-style:italic}')
score(20,'Steel Voice','metal to air',102,poles(18,'@b',51),'M-338 113Q-188 -197 -86 -41T342 -171',rings(6,'@a',16,36),'@i','background:linear-gradient(25deg,@c,transparent)',0,'Strike a rail.|Listen for the bridge.|Leave it humming.','The bridge holds the longest note.')
score(21,'Mosh Pit','LET GO',169,rose(15,'@b'),'M-407 -173L-47 127L408 -154',word('GO',0,117,311,515),'@c','background:@a;rotate:-5deg',1,'The floor gives way.|A hand reaches down.|We jump as one.','The beat doubles after the break.')
score(22,'Study Hall','Fugue',85,oval(0,0,296,215,'@b'),'M-336 92A321 213 0 1 1 311 111',rows(7,line('M-313 -129Q0 74 309 -121','@i',9),0,51),'@c','border-block:4px double',2,'One voice begins.|A second starts behind.|The hall joins in.','The theme returns upside down.')
score(23,'Blue Train','NEXT STOP',122,skyline('@b'),'M-422 143H-102Q11 139 147 -37L322 -238',rect(-321,-149,441,178,11,'@a')+rows(3,rect(-277,-114,97,114,7,'@p'),131,0),'@i','background:'+stage(2),3,'We miss the platform.|The band boards late.|Every car starts to dance.','Count the wheels in groups of four.')
score(24,'Last Waltz','one two three',78,dust(119)+dot(0,0,212,'@a'),'M-356 -114Q-94 309 313 -72',ray(3,oval(0,-94,73,143,'@b','@p',6)),'@i','border-radius:50%;background:'+stage(1),4,'The first pair turns.|Two shadows join them.|A circle closes.','A waltz steps forward on one.')
