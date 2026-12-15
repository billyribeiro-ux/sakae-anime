from atlas import *
from patch import tweak
def insert(n,css,add,over=''):
 def after(s):
    if over:s=s.replace('<g class="weather">','<g class="weather">'+code(over))
    return s.replace('<path bind:this',code(add)+'<path bind:this') if '<path bind:this' in s else s.replace('<path {@attach',code(add)+'<path {@attach')
 tweak(2,n,css,after)
insert(421,'figure{border-radius:0 48% 0 0}article{background:'+stage(4)+'} @media(min-width:980px){article{grid-template-areas:"plate mast" "plate text" "plate nav";grid-template-columns:59fr 41fr;grid-template-rows:1fr auto auto}}',rows(5,line('M-142 320Q-142 94 -93 -42','@p',11)+oval(-91,-42,18,58,'@p'),93,0),dot(133,-112,96,'@i'))
insert(425,'figure{background:linear-gradient(47deg,@b 0 23%,transparent 23%);border-radius:0 0 48% 0;border:0}svg{rotate:11deg;scale:.94}header{padding-left:1.3rem;border-left:3vw solid @b}',rows(5,dot(-277,49,37,'@a'),103,0),dot(122,-143,99,'@i'))
insert(426,'figure{background:repeating-linear-gradient(42deg,@b 0 18px,@p 18px 69px);border:0;border-radius:48% 0}svg{rotate:-8deg;scale:.93}',line('M-231 193L-121 -211L281 -181L306 128Z','@c',14),path('M-223 -202L313 139H-313Z','@p'))
insert(430,'figure{background:linear-gradient(127deg,@b 0 39%,@p 39%);border-radius:51% 0;border:0} svg{rotate:19deg;scale:.92}h1{font-style:italic}',rows(6,line('M121 -178L324 -98','@i',8),-26,56),word('N',-74,21,197,231,'@p','@b',6))
