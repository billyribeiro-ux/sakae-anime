from atlas import *
from patch import tweak
tweak(1,113,'figure{background:@b;border:0;border-radius:50% 50% 0 0}svg{scale:.76;rotate:13deg} h1{font-style:italic}main{background:linear-gradient(160deg,@p 0 62%,@a 62%)}button{background:@i;color:@p}p{background:@p;padding:.6em}@media(min-width:940px){main{grid-template-areas:"sheet sheet" "title line" "button line";grid-template-columns:33fr 67fr;grid-template-rows:1fr auto auto}}',lambda s:s.split('  figure{background:radial-gradient')[0]+'</style>')
tweak(1,121,'@media(max-width:939px){figure{border-radius:0;background:@b;border:0;rotate:5deg}svg{rotate:-9deg;scale:.94}main{background:linear-gradient(121deg,@p 0 55%,@c 55%)}}')
tweak(1,123,'@media(max-width:939px){main{background:@p;border-bottom:7dvh solid @b}figure{border-radius:0 0 0 55%;background:repeating-linear-gradient(121deg,@a 0 26px,@p 26px 33px)}svg{rotate:-12deg;scale:.88}}')
tweak(1,248,'figure{background:'+stage(2)+';border-radius:0 50%;border:3px solid @b}svg{rotate:20deg}header{border-inline-start:1.1rem solid @a;padding-inline-start:1rem}',lambda s:s.replace('<g class="plate">','<g class="plate">'+code(path('M-321 198L117 -247L312 151Z','@b'))))
