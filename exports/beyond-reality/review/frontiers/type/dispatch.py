from depth import *
def dispatch(n,title,observations,note,trajectory,ground,weather,emblem,layout,style,art='',theme='',extra=''):
 dep,i,w=lookup(15,n)
 s,p,k,libs=writing(observations,note,w,2)
 s=s.replace('  function turn()',"""  let route=$state<SVGPathElement>();
  function locate(path:SVGPathElement){
    route=path;
    return ()=>{route=undefined};
  }
  const fraction=$derived(Math.min(1,Math.max(0,y/Math.max(1,height*2))));
  const position=$derived(route?.getPointAtLength(route.getTotalLength()*fraction));
  function turn()""")
 tiny,sizes=[('"plate" "mast" "text" "nav"','1fr auto auto auto'),('"mast" "plate" "text" "nav"','auto 1fr auto auto'),('"mast" "text" "plate" "nav"','auto auto 1fr auto')][n%3]
 areas,cols,rows=[
 ('"mast plate" "text plate" "nav plate"','41fr 59fr','auto 1fr auto'),
 ('"plate mast" "plate text" "plate nav"','56fr 44fr','1fr auto auto'),
 ('"mast mast" "plate plate" "text nav"','59fr 41fr','auto 1fr auto'),
 ('"mast nav" "plate plate" "text text"','62fr 38fr','auto 1fr auto'),
 ('"plate plate" "mast text" "mast nav"','52fr 48fr','1fr auto auto'),
 ('"plate mast" "plate text" "nav text"','48fr 52fr','1fr auto auto')][layout]
 headline=round(min([5.8,6.4,7,7,6.9,6.6][layout],[46,47,96,69,54,52][layout]/max(map(len,title.split()))),2)
 art=art or stage((n+7)%10)
 src=f"""{s}
  <article>
    <header>
      <small>Field log　/　{n+1:02}</small>
      <h1>{title}</h1>
    </header>
    <figure>
      <svg viewBox="-420 -297 840 594" aria-hidden="true">
        <g class="terrain">{ground}</g>
        <g class="weather">{weather}</g>
        <path {{@attach locate}} d="{trajectory}" stroke="@i" fill="none" stroke-width="5" stroke-dasharray="{[12,2,9,27,4][n%5]} 15" stroke-linecap="round"/>
        {{#if position}}
          <g transform={{'translate('+position.x+' '+position.y+')'}}>
            {emblem}
          </g>
        {{/if}}
      </svg>
    </figure>
    {p}
    {k}
  </article>
</main>
<style>
{theme_for(w,n*7+7,theme)}
{navcss}
  article {{display:grid;box-sizing:border-box;height:100dvh;position:sticky;top:0;grid-template-areas:{tiny};grid-template-rows:{sizes};gap:2.5dvh 4vw;padding:4dvh 5vw;overflow:clip}}
  header {{grid-area:mast;align-self:center}}
  small {{font:650 clamp(.82rem,1.18vw,1.66rem) system-ui;text-transform:uppercase;letter-spacing:.09em}}
  h1 {{font-size:clamp(2.45rem,9.5vw,5.7rem);line-height:.96;margin:.17em 0 0;letter-spacing:-.06em}}
  p {{grid-area:text;margin:0;font-size:clamp(1.39rem,5.5vw,2.56rem);letter-spacing:-.023em;line-height:1.13;align-self:center;text-wrap:balance}}
  footer {{grid-area:nav;align-self:center}}
  figure {{position:relative;grid-area:plate;overflow:hidden;margin:0;background:{art};{style}}}
  svg {{position:absolute;inset:0;width:100%;height:100%;overflow:visible}}
  @media(min-width:980px) {{
    article {{grid-template-areas:{areas};grid-template-columns:{cols};grid-template-rows:{rows};padding:5dvh 4vw}}
    h1 {{font-size:min({headline}vw,10.5dvh)}}
    p {{font-size:min({[3.2,3.2,2.32,2.65,2.3,3.5][layout]}vw,5.4dvh)}}
  }}
  @media(prefers-reduced-motion:no-preference) {{
    .weather {{animation:weather {3.11+n%7*.48:.2f}s ease-in-out alternate infinite}}
    @keyframes weather {{to{{transform:{pair(n+7)}}}}}
    @supports(animation-timeline:scroll()) {{
      .terrain {{animation:drift linear both;animation-timeline:scroll(root block)}}
      @keyframes drift {{50%{{transform:{pair(n+2)}}}to{{transform:scale({1.18+n%4*.09:.2f}) translateX({n%4*8-11}%)}}}}
    }}
  }}
  {extra}
</style>"""
 saveScene(dep,i,w,title,f'Create a field dispatch called {title} in three entries. {observations.split("|")[0]} Follow the reader along a measured SVG route, with an illustration in motion, a side note and controls for moving between entries.',f'Clamp the scroll ratio and multiply it by the measured curve length to sample a point with getPointAtLength. Sweep the surrounding layer by {pair(n+7)} and let the reader move the marker independently. Preserve the map coordinates while changing the text layout from 390×844 to 1440×900.',src)
def target():return dot(0,0,59,'@a','@p',7)+dot(0,0,18,'@i')
def pin():return path('M0 0Q-118 -137 0 -138Q118 -137 0 0Z','@a','@p',7)+dot(0,-91,23,'@i')
def sail():return path('M-89 -9H78L43 34H-43ZM-11 -122L56 -24H-11Z','@i','@p',8)
def plane():return path('M-76 -24L82 -59L-14 53L-19 1Z','@a','@p',9)
def bike():return dot(-56,0,33,'@b','@p',9)+dot(56,0,33,'@b','@p',9)+line('M-56 0L0 -77L56 0Z','@a',16)
def tree(c='@i'):return path('M0 -111L-89 62H91ZM-16 62V119H17V62Z',c,'@p',8)
def signal():return burst(0,0,99,31,8,'@a','@i',6)
dispatch(0,'Last Light','A torch appears across the marsh.|It crosses a gap in the reeds.|A match goes out.','The keeper lights each lamp by hand.','M-311 111Q-188 -83 -15 32T309 -122',dust(78)+hills('@b'),translate(wave('@a',89,8),0,41),dot(0,0,54,'@i')+oval(0,-19,21,67,'@a'),0,'border-radius:50% 50% 0 0','linear-gradient(@p,@b)',extra='h1{font-style:italic}')
dispatch(1,'Alpine Wire','The cable climbs above the glacier.|We pass a polished steel tower.|The upper station disappears into mist.','Cabins leave on the quarter hour.','M-309 98Q-3 74 304 -209',mountain('@b')+line('M44 252V-116M-43 -73H149','@i',17),cloud('@c',-77,-167),line('M0 0V52','@i',8)+rect(-71,52,142,101,21,'@a')+rect(-48,68,97,43,5,'@p'),1,'border-bottom:2.8rem solid @b','linear-gradient(21deg,@p,@c,@b)')
dispatch(2,'Fast Lane','The wheels leave a rubber line.|The curve sends us up a wall.|We cross the finish sideways.','The track tilts at the final turn.','M-312 122H171Q326 119 292 -47Q274 -169 64 -159H-292',rect(-367,-191,725,374,184,'@b'),word('03',0,85,226,304,'@p'),bike(),2,'rotate:-5deg','@a',extra='h1{text-transform:uppercase}')
dispatch(3,'Stone Atlas','We catalogue the first arch.|The centre span shows a crack.|The last block bears a small handprint.','A builder left the impression in lime.','M-249 61Q-27 -306 241 59',arches('@b'),dot(49,-101,132,'@a'),pin(),5,'outline:5px double @b;outline-offset:-7px','@p')
dispatch(4,'Parcel Run','The red parcel leaves the square.|A rider cuts through the market.|One bell means delivery.','The address is a blue door.','M-285 -151H-86V102H196V-187H301',rows(4,rect(-391,-193,155,383,0,'@b'),203,0),rows(3,rect(-382,-171,769,63,0,'@p'),0,147),rect(-65,-65,130,130,0,'@a','@i',7)+line('M0 -61V63M-61 0H62','@p',16),3,'border-block:4px solid','@p',extra='h1{text-transform:uppercase}')
dispatch(5,'Survey Chain','A brass weight marks the corner.|A second mark locates the stair.|We close the survey at the outer wall.','The yard is measured from its oldest corner.','M-291 142L-194 -211L298 -75L188 173L-291 142',rows(8,rect(-371,-239,64,473,0,'@b'),99,0),line('M-192 125V-67H-38V-112H176V137Z','@i',17),target(),0,'border-inline:1.5rem solid @a',stage(4))
dispatch(6,'Heron Watch','A white wing leaves the cedar.|The bird skims the still pool.|It settles on a narrow stone.','We saw one bird all morning.','M-284 -83Q-23 133 264 6',sun('@a',-134,-81,112)+oval(191,114,127,55,'@i'),wave('@b',89,8),path('M-86 -64L0 3L101 -56L8 51Z','@c','@p',6),4,'border-radius:0 11rem 0 0','@p',extra='h1{font-style:italic}')
dispatch(7,'Pollen Trail','A bee turns toward a yellow flag.|It circles an open flower.|A loose grain sticks to its wing.','Pollen travels on the returning bee.','M-285 134C-104 -321 286 -198 169 6S-131 89 58 -77',translate(petal('@b',9),71,0),dot(89,21,82,'@c')+dust(40,'@a'),oval(0,0,78,54,'@a','@p',8)+rows(3,line('M-23 -41V41','@i',12),24,0),1,'border-radius:50% 0',stage(5))
dispatch(8,'Glass Kite','A kite cuts into the blue.|The line goes slack.|Light pulls it high again.','The film is thin enough to show both colours.','M-291 84Q-267 -197 -117 -64T201 -175',cloud('@b',-74,-135)+cloud('@a',178,142),halo(13,242,'@c',4),path('M-64 -12L0 -97L65 -12L0 101Z','@a','@p',6)+path('M0 -97V101L65 -12Z','@i'),2,'border-radius:13rem 0','linear-gradient(119deg,@p,@a,@b)')
dispatch(9,'Beacon Trace','A distress call repeats at dawn.|We triangulate a second burst.|The receiver locks on the island.','Each pulse shifts four degrees east.','M-282 114L-52 -112L87 79L264 -191',rings(13,'@b',4,27)+line('M-390 0H390M0 -281V284','@b',4),path('M0 0L287 -119L198 -246Z','@a'),target(),0,'outline:1px solid @b',stage(4),extra='h1{text-transform:uppercase}')
dispatch(10,'Grid Noise','An amplifier squeals into life.|We find the hot spot.|The fuse throws a blue spark.','The third channel carries the loudest tone.','M-331 66L-132 -78L-3 104L129 -126L306 37',rect(-344,-201,685,411,0,'@b'),poles(16,'@p',63),signal(),4,'rotate:3deg','@a',extra='h1{text-transform:uppercase}')
dispatch(11,'Bronze Room','The morning guard opens the hall.|A reflection slips across a vase.|A second vase appears in shadow.','The two vessels came from the same mould.','M-288 -32Q0 -218 292 49',rows(2,path('M-223 -176H-43Q-102 -89 -24 16Q-14 147 -49 198H-225Q-289 81 -236 6Q-171 -92 -223 -176Z','@b'),267,0),oval(0,232,331,25,'@i'),burst(0,0,96,25,4,'@c','@a',5),1,'border:5px double @a;outline-offset:6px','@p')
dispatch(12,'Canal Patrol','The water is low at the lock.|A small boat enters the chamber.|The upper gate rises at last.','The keeper records each crossing.','M-299 29C-152 -131 19 164 299 66',skyline('@b')+waves('@a'),rows(5,line('M-391 109Q-228 54 -102 111T173 111T453 111','@p',7),0,29),sail(),3,'border-left:3vw solid @a','@p')
dispatch(13,'Cinema Walk','We leave the last screening.|A street lamp flickers twice.|The station clock starts to move.','The street is named after the projectionist.','M-287 141Q-114 78 -47 142T268 65',skyline('@b')+dust(119),dot(119,-118,123,'@a')+dot(61,-151,121,'@p'),pin(),5,'border-radius:0 13rem','linear-gradient(@p,@b)',extra='h1{font-style:italic}')
dispatch(14,'Chrome Bend','The first bend catches the light.|A second one hides the road.|A polished hubcap shows us the sea.','The road is visible only in reflection.','M-311 76C-189 -256 147 236 278 -152',bundle('@b'),halo(6,229,'@a',8),dot(0,0,67,'@i','@c',18)+dot(-11,-16,29,'@b'),2,'border-radius:50%','linear-gradient(15deg,@c,@p,@b)')
dispatch(15,'Salt Works','The cart crosses a row of pans.|Crystal dust clouds the gauge.|A brass pointer reaches the red line.','The harvest is weighed before sunrise.','M-294 -108H-122V132H122V-108H301',rows(5,rect(-391,-234,135,462,0,'@b'),162,0),dust(181,'@c'),rect(-77,-37,154,68,15,'@a')+rows(2,dot(-48,39,23,'@i'),99,0),0,'border-block:3px solid','@p')
dispatch(16,'Zero Drift','A probe approaches the inner ring.|An orbit turns into a spiral.|Telemetry stops at the centre.','The last packet reports zero drift.','M-221 112A249 211 0 1 1 107 192Q-89 211 0 0',rings(13,'@b',5,18)+dust(79),dot(0,0,79,'@a'),plane(),3,'background-size:17px 17px',stage(4),extra='h1{text-transform:uppercase}')
dispatch(17,'Aurora Mail','The first letter rides a green wave.|It folds around a frozen ridge.|A flash marks its arrival.','An envelope is visible in the northern sky.','M-312 13Q-103 -231 -6 -26T303 -58',mountain('@b')+dust(71),bundle('@a'),rect(-71,-47,142,94,14,'@c','@i',8)+line('M-71 -47L0 15L71 -47','@i',8),1,'border-radius:0 55%','linear-gradient(@p,@a,@b)')
dispatch(18,'Plum Orchard','We mark the first tree in bloom.|The grove begins to hum.|By evening three rows are pink.','An old stake marks the earliest blossom.','M-262 162Q-87 -128 24 68T252 19',hills('@b')+sun('@a',111,-128,134),rows(4,dot(-316,-67,77,'@c'),197,0),tree(),4,'border-bottom:.65rem solid @b','@p',extra='h1{font-style:italic}')
dispatch(19,'River Survey','We tag a young salmon.|The river doubles back into shade.|The fish reaches a quiet pool.','The tag records water temperature.','M-267 -71C-99 -306 234 -45 -14 8S-81 226 301 133',bundle('@b'),sun('@c',109,-66,127),oval(0,0,77,43,'@a','@p',7)+path('M-52 0L-103 -53V59Z','@a')+dot(39,-7,12,'@i'),0,'border-radius:8rem 0 0 8rem',stage(4))
dispatch(20,'Courier Loop','The envelope leaves the sorting room.|A red stamp blocks the route.|We take the long way home.','Express letters travel around the square.','M-262 -152L277 -152V183H-232V-89',rect(-173,-119,354,237,0,'@a'),word('X',0,97,254,266,'@b'),plane(),2,'border-right:4vw solid @b','@p',extra='h1{text-transform:uppercase}')
dispatch(21,'Pit Crew','The driver calls for new tyres.|Four wheels leave the ground.|A green board clears the lane.','The stop takes three seconds.','M-276 119H-91L54 -117H299',poles(16,'@b',61),word('GO',0,117,328,668,'@p'),dot(0,0,87,'@i','@p',8)+dot(0,0,39,'@a'),5,'rotate:-7deg','@a',extra='h1{text-transform:uppercase}')
dispatch(22,'Dark Flight','A single star holds its position.|Cloud rolls over the wing.|We find a line of lights below.','The runway floats above a black sea.','M-268 -124Q-61 52 274 136',dust(104)+mountain('@b'),cloud('@a',58,6),plane(),1,'border-radius:50% 50% 0 0',stage(9),'','h1{font-style:italic}')
dispatch(23,'Gold Thread','The needle enters the silk.|A golden seam follows the fold.|We tie the last knot in shade.','A thin thread closes the outer edge.','M-311 16Q-231 -148 -148 16T31 16T211 16L307 -121',rows(8,rect(-361,-212,66,431,33,'@b'),93,0),oval(0,0,203,184,'none','@c',29),line('M-59 96L47 -68','@a',13)+oval(47,-68,21,27,'none','@a',9),4,'outline:4px double @b','@p')
dispatch(24,'Sky Lift','A silver balloon leaves the pad.|The coast becomes a thin line.|The instrument touches the stratosphere.','The balloon carries one glass sensor.','M-262 144Q-108 -109 32 14T252 -138',hills('@b')+wave('@i',123,8),cloud('@c',-29,-117),oval(0,-28,65,77,'@a','@p',7)+line('M0 51V99','@i',11)+rect(-26,89,52,39,8,'@i'),3,'border-radius:0 0 13rem 0','linear-gradient(149deg,@b,@c,@p)')
