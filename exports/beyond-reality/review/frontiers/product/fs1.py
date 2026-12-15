from fix import *
def art(n,c,a,b=''):
 fix(7,1200+n,c,[('stroke-linejoin="round">','stroke-linejoin="round">'+a),('</svg>',b+'</svg>')])
art(6,'figure{background:#ffc873;border-radius:47% 47% 2px 2px}main{--paper:#fcf9e6}article{border-bottom:12px solid #3348a3}','<path d="M0 346H600V520H0" fill="#b76843"/><ellipse cx="281" cy="405" rx="195" ry="51" fill="#4d2621"/>','<path d="M205 120Q291 68 395 120M205 296Q306 337 395 296" stroke="#fff4" stroke-width="20"/>')
art(8,'figure{background:#25314a}aside{border-top:4px double #9cd8ff}nav button{display:flex;align-items:center;gap:7px;flex-wrap:wrap}nav button i{margin:0}','<path d="M30 481V151L229 84V425Z" fill="#f3c344"/><path d="M466 58H567V450H454Z" fill="#ce443e"/><g transform="rotate(-14 300 260)">','</g>')
art(12,'figure{background:#34154a}main{--paper:#5f1446;background:#5f1446}aside{background:#2c1328;padding:18px}','{#each Array(24) as _,i(i)}<path transform="rotate({i*15} 300 260)" d="M300 260 251 -218H366Z" fill="#ca8742"/>{/each}')
art(19,'main{background:#ede1c8}figure{background:#463322;border-radius:140px 140px 0 0}header{border:0}h1{font-size:clamp(50px,8vw,94px)}','<path d="M37 520V152Q300 -142 563 152V520" fill="#85a097"/><path d="M103 462 270 108 381 306 447 224 569 467" fill="#0a4f49"/><circle cx="411" cy="134" r="87" fill="#f7ce80"/>')
art(22,'figure{background:repeating-linear-gradient(62deg,#19317a 0 23px,#243f9f 23px 33px);border-radius:57% 57% 0 0}aside nav{display:grid}nav button{display:flex;align-items:center;gap:12px}nav button i{margin:0}main{background:#ffc17a}','<path d="M40 285 160 114 282 209 430 86 573 273" stroke="#f8c552" stroke-width="43" stroke-dasharray="1 36"/><g transform="rotate(19 311 252)">','</g>')
for n in range(1,26):
 fix(8,1200+n,'',[('last=0;','last=0,px=0,py=0;'),('shot=false;last=e.timeStamp;','shot=false;last=e.timeStamp;px=e.clientX;py=e.clientY;'),('e.movementX*gain,dy=e.movementY*gain;','(e.clientX-px)*gain,dy=(e.clientY-py)*gain;px=e.clientX;py=e.clientY;')])
