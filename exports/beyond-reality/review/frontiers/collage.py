from art import *
def image(shape):
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">'+shape+'</svg>'
def edition(i,row,group='collages'):
 title,subtitle,pal,shape=row
 dep,n,wid=locate(group,i)
 widelist=['Cinder','Index','Folio','Stencil','Mirror','Column','Garden','Growth','Object','Spectrum']
 style=1 if i==22 else [3,4,8,5,7,6,2,1,0,9][i%10]
 code="""<script lang="ts">
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`ART`);
</script>

<main class={{ open }}>
 <header>WORD　／　NO <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="SUBJECT" width="600" height="600"/></figure>
   <div><h1>TITLE</h1><p>SUBJECT</p></div>
 </section>
 <footer><small>COLOURS</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from ~1 l c h);color:~0;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:~2;clip-path:CLIP;transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(ANGLEdeg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:FONTWT clamp(2.45rem,SIZEvw,7rem)/.91 'FONTFACE',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:~0;color:~1;border:none;cursor:pointer;border-radius:RADIUSpx;font:inherit}
 .open figure{clip-path:FULL}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift DURATIONs ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px ~2}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(BIGvw,17dvh)}
   ALT
 }
</style>""".replace('\\','')
 alt=['figure{order:1}div{padding-left:3vw}', 'figure{border-radius:50%}div{text-align:right;justify-self:end}p{margin-left:auto}', 'section{display:grid;grid-template-columns:1fr}figure,div{grid-area:1/1}figure{justify-self:end}div{z-index:1;max-width:43vw}','section{grid-template-columns:1fr}figure,div{grid-area:1/1}div{justify-self:end;text-align:right;max-width:42vw}p{margin-left:auto}', 'figure{order:1}div{align-self:end}h1{writing-mode:vertical-rl;font-size:min(10dvh,EXdvh)}', 'section{align-items:start}figure{order:1}div{padding-top:1em}', 'figure{justify-self:end}div{align-self:end}', 'section{grid-template-columns:1fr 1fr}figure{order:1}div{border-top:6px solid;padding-top:2em}', 'figure{order:1}div{text-align:center;justify-self:center}p{margin-inline:auto}', 'section{gap:5vw}figure{justify-self:center}div{border-left:1px solid;padding-left:2em}'][style]
 clip,full=[('inset(3% 6% round 46% 46% 0 0)','inset(0% 0% round 0% 0% 0 0)'),('circle(45%)','circle(73%)'),('polygon(0 26%,72% 0,100% 74%,28% 100%)','polygon(0 0,100% 0,100% 100%,0 100%)'),('inset(10% 0 round 2% 44%)','inset(0% 0 round 0% 0%)'),('polygon(12% 0,100% 0,88% 100%,0 100%)','polygon(0 0,100% 0,100% 100%,0 100%)')][i%5]
 for k,v in {'ART':image(paint(shape)),'WORD':widelist[wid],'NO':str(1+i).zfill(2),'SUBJECT':subtitle,'COLOURS':'●　●　●　●','ALT':alt,'FULL':full,'CLIP':clip,'ANGLE':str(i*13%175),'RADIUS':str([0,40,7][i%3]),'DURATION':str(3+i%4),'SIZE':str(round(min(17,119/len(title)),2)),'BIG':str(round(min(12,56/max(map(len,title.split()))),2)),'EX':str(round(64/len(title),2))}.items():code=code.replace(k,v)
 write(dep,n,group,title,wid,'Design a moving art edition. '+subtitle+' A button must open and close the print.',subtitle+' Place an original vector image behind two apertures. Animate the clipping path with an asymmetric cubic curve, then extend the typed radial mask to expose the corners.',colorize(code,pal.split()),font=[0,1,2,6,9,5,0,7,8,4][wid])
rows=[
('Toco','A toucan balances a beak as bright as the morning sun.','192b27 f8dfaf f27528 fbf5dc','10 0H600V600H0Z;2(293 300 250;0153 571V260A142 142 0 1 1 437 260V571Z;3(222 225 51;2258 202H491Q592 202 581 354L260 319Z;0504 205Q592 216 580 354L516 345Z;0(220 220 17;3(227 214 5'),
('Tancho','A crane bends its long neck over a red pond.','191f2a f7f0d4 dc392d fffff2','20 0H600V600H0Z;3(236 386 173 106;3296 399Q205 166 407 128L418 157Q277 191 347 390Z;3(421 139 48 27;0429 138L566 145L465 158Z;0(437 134 6;074 323Q267 309 343 478Q104 447 74 323;1191 469H201V580H191Z'),
('Vessel','A single branch bends above a two-tone jar.','2d2451 f6d5c6 e5543d ffba47','30 0H600V600H0Z;1(400 164 152;-06191 70Q360 139 289 370;0111 92Q240 52 256 117Q148 147 111 92;0307 197Q341 87 453 102Q424 233 307 197;2234 242H366V288Q537 345 420 537H180Q60 338 234 288Z;0140 366H459V416H140Z;3(297 390 59'),
('Mercato','A paper bag spills three blood oranges onto blue tile.','183250 fce5ac f54b25 4282cc','30 0H600V600H0Z;169 72H363L426 486H137Z;0(307 426 228 68;2(243 342 94;2(419 379 98;2(351 235 91;0311 161Q300 31 452 82Q417 159 311 161;3(351 218 11'),
('Hound','A curious ear breaks the silhouette of a racing dog.','281c24 f7e7b3 eb6b32 9cc7b3','30 0H600V600H0Z;2(263 288 231;0122 557L188 296L95 80L273 171Q401 165 423 287L575 320L482 384L345 394L402 566Z;1213 512L259 375L345 394L402 566Z;1(353 258 27;0(364 258 14;2(536 328 26')]
for i,row in enumerate(rows):edition(i,row)
more=[
('Lido','A striped umbrella throws its shadow over a lemon beach.','182a39 ffefc3 e43e31 289a9d','30 0H600V600H0Z;10 378Q346 306 600 390V600H0Z;0(337 476 203 26;0295 174H309V469H295Z;259 293A243 209 0 0 1 545 293Z;1145 293Q178 110 302 84Q229 135 226 293Z;1381 293Q385 132 302 84Q436 120 469 293Z;0(302 85 12'),
('Luna','A white cat observes the dark side of the moon.','15152c f7ebcc 707ccc e6836b','00 0H600V600H0Z;3(415 166 117;0(452 123 120;2(164 190 8;2(199 100 4;2(334 387 6;1124 538Q124 360 200 317L159 167L255 227H325L402 174L377 316Q446 372 401 541Z;0(244 286 16;0(335 286 16;3270 313H308L289 330Z;1404 460Q558 392 478 296Q602 388 450 513Z'),
('Cavern','A tiny climber looks down through a limestone opening.','342036 f4d2a6 c76644 91344c','00 0H600V600H0Z;387 98Q344 7 545 193L433 526H137L209 352Z;2141 129Q381 22 487 202L387 491H176L247 340Z;1201 172Q352 64 440 213L354 444L225 429L281 330Z;075 375L341 321L236 478H127Z;0(311 272 8;0304 279H318L323 326H301Z'),
('Reel','A coral film spool turns above a length of leader.','1a1b28 ffe6a6 e64631 f17435','30 0H600V600H0Z;0(280 298 211;1174 468H589V516H254Z;2(280 298 182;0(280 298 22;1(280 185 53;1(165 298 53;1(280 412 53;1(395 298 53;3(280 298 10'),
('Leaping koi','A carp jumps through broken circles of water.','112f4d f7e7cb f04d21 309ba3','00 0H600V600H0Z;3(315 309 230;0(315 309 206;3(315 309 167;0(315 309 154;2115 393Q59 169 375 123Q498 251 195 382L108 525L85 418L13 369Z;1204 219Q367 143 341 295Q251 345 204 219;1(335 168 14;0(337 164 6;2303 255Q408 278 403 363L300 314Z'),
('Pillar','A fluted column stands before a perfect red circle.','141c32 f8efc7 d23828 81a7c1','30 0H600V600H0Z;2(384 243 167;0111 508H469V569H111Z;1159 191H411V514H159Z;0193 219H215V502H193Z;0250 219H272V502H250Z;0309 219H331V502H309Z;0365 219H387V502H365Z;1111 126H466V205H111Z;0129 143H446V165H129Z'),
('Bonsai','A winter pine grows out of a blue enamel bowl.','14353a f4e1bb ca6643 2675aa','10 0H600V600H0Z;2(411 240 149;0264 477Q331 377 211 293Q178 244 320 190Q259 241 267 275Q431 401 315 477Z;0(201 219 136 53;0(287 145 127 53;0(367 316 144 49;3142 439H455L410 539H192Z;0132 432H463V455H132Z'),
('Velodrome','A track cyclist leans into the bend.','131c33 fef6c7 ff5837 e19ccc','30 0H600V600H0Z;10 305L600 192V600H0Z;0(162 396 114;0(435 396 114;1(162 396 86;1(435 396 86;-29162 396L251 253L307 396L162 396L387 282L435 396;0229 262Q245 140 371 137L328 210L409 266L394 282L284 225L260 261Z;2(411 154 46;0229 262L349 286L313 402L286 396L300 312L219 286Z'),
('Badlands','A lone saguaro holds up the western sky.','22202a f6dca4 e95832 f29e3f','30 0H600V600H0Z;1(238 212 163;20 379H71V271H198V376L398 357V231H505V293H600V600H0Z;00 428Q273 348 600 488V600H0Z;0301 473V139Q331 93 351 139V246Q407 241 398 183Q421 148 437 183Q453 287 351 294V473Z;0313 349Q203 368 214 250Q231 213 259 250Q249 304 312 294Z'),
('Lap pool','A diver slips under the last lane rope.','101f3b f8ebbc 3397b7 f1603f','20 0H600V600H0Z;10 114H600V123H0Z;10 468H600V477H0Z;0(375 260 55;0114 325Q238 243 329 276L357 334L258 344L110 392L30 394L30 362Z;0317 308L412 324L572 254L587 272L433 370L311 341Z;0177 323L25 306V275L217 279Z;3(365 251 44;0410 253H337V269H410Z;3129 297H189L208 362L155 377Z')]
for i,r in enumerate(more,5):edition(i,r)
last=[
('Monstera','A single leaf opens against a sunlit wall.','153728 f2d9a9 ec6d3c 469362','10 0H600V600H0Z;2(350 271 214;0311 493Q52 412 87 182Q110 78 263 111L278 184L320 116Q494 45 509 235Q516 408 311 493Z;3272 211L142 150L289 249L156 244L293 292L167 325L298 331L291 527H313L320 350L452 316L317 316L445 225L310 274L367 156L299 228Z;1(216 199 12;1(372 346 17 9'),
('Cherry soda','Twin cherries drop into a glass of fizz.','242244 fbe7bc e63139 6bb8a5','30 0H600V600H0Z;1100 161H500L440 545H160Z;0143 279H457L421 513H179Z;2(241 348 74;2(361 383 69;-28235 329Q242 96 419 75Q302 156 352 389;0262 155Q158 174 151 64Q239 82 262 155;1(319 270 16;1(276 468 14;1(205 323 9;1(336 362 10'),
('Observatory','A copper telescope seeks the evening star.','171934 f3dfc4 df7829 4e4c9e','00 0H600V600H0Z;3(301 280 230;1(414 142 43;1(158 183 7;1(218 120 4;1(142 258 13;0238 456L281 333H299L274 456H365L308 333H332L409 456H600V600H0V456Z;2139 320L422 156L471 251L167 370Z;1121 334L143 321L166 358L145 376Z;0401 162L442 140L496 241L455 268Z;0(301 323 36'),
('Peloton','Three bright wheels overlap in a cycling poster.','272038 f6e69e f55b37 746bbd','10 0H600V600H0Z;0(214 223 172;1(214 223 131;3(384 241 169;1(384 241 125;2(295 384 171;1(295 384 125;0294 166L204 334H383L294 166Z;1(294 283 24'),
('Sirocco','A warm wind bends a palm across the shore.','172441 b2e7ed f2473b f69546','30 0H600V600H0Z;1(373 325 156;20 393H600V600H0Z;0161 547Q299 271 173 187Q338 289 208 548Z;0171 194Q42 258 26 326Q42 194 166 165Q84 168 21 129Q147 91 192 155Q271 35 383 102Q256 112 194 166Q358 123 426 249Q289 175 171 194Z;00 500Q209 431 600 526V600H0Z'),
('Coffee break','A pair of espresso cups leaves a trace on the table.','361f24 fce6c8 d74f30 609088','30 0H600V600H0Z;2(207 233 163;2(401 400 145;1(207 233 117;1(401 400 106;0(207 233 92;0(401 400 82;3202 152Q269 148 279 201L242 181Z;2(372 417 35;1(340 254 33 18;1(481 484 42 20'),
('Bell tower','A bronze bell hangs between two stone arches.','1e2536 fce2af dd8020 e44431','30 0H600V600H0Z;174 548V251A226 198 0 1 1 526 251V548Z;0128 548V255A172 146 0 1 1 472 255V548Z;1290 80H310V220H290Z;1(300 435 37;2170 428Q218 383 216 278Q221 142 336 194Q393 201 394 300Q396 392 443 428Z;1235 319H371V337H235Z'),
('Stamp club','An airmail envelope brings news from the coast.','142644 b1dfce f57e60 3157b7','30 0H600V600H0Z;2(300 291 228;170 166H530V435H70Z;074 166L300 355L526 166L300 311Z;2140 402L207 331L190 385Z;0385 191H494V276H385Z;1(439 226 26;3396 250L425 223L445 246L459 231L488 266H396Z'),
('Drifter','A jellyfish unfurls its ribbons in a cold sea.','171839 feefbd f8948f 466dbf','00 0H600V600H0Z;3(301 284 239;-29200 289Q110 419 282 525;-29247 290Q352 363 204 483;-29370 265Q224 392 392 540;-29408 303Q498 386 422 482;2121 318A180 198 0 1 1 481 318Z;1184 318Q240 74 329 135Q258 120 248 318Z;1(347 202 19;1(395 253 12'),
('Winter song','A red robin perches on a snowy branch.','182838 f7edc7 e5412d 6995ab','30 0H600V600H0Z;1(301 311 220;011 456L560 379L590 399L22 486Z;0(289 286 138;0(377 203 96;0422 191L542 204L448 223Z;0238 327L44 372L191 385Z;2(355 294 98 101;1(404 178 12;0212 318Q156 190 289 222Q343 278 212 318Z')]
for i,r in enumerate(last,15):edition(i,r)
