from atlas import *
from patch import tweak
def art(d,n,css,extra=''):
 tweak(d,n,css,lambda s:s.replace('</svg>',code(extra)+'</svg>') if extra and code(extra) not in s else s)
art(1,105,'figure{border-radius:50% 0 0 50%;rotate:-14deg}main{background:linear-gradient(43deg,@p 65%,@b 65%)}',rows(8,rect(-307,184,59,67,0,'@i'),85,0))
art(1,113,'figure{clip-path:polygon(22% 0,100% 11%,94% 84%,15% 100%,0 38%);background:repeating-linear-gradient(-31deg,@b 0 5%,@p 5% 11%)} h1{font-style:italic}main {border-right:3vw solid @a}',dot(-298,-144,68,'@c')+dot(244,183,51,'@a'))
art(1,121,'figure{background:repeating-linear-gradient(78deg,@c 0 1rem,@p 1rem 1.45rem);border-radius:50%} svg{rotate:-23deg}main{border-top:4dvh solid @a}')
art(1,123,'figure{background:@a;border-radius:0 72% 0 0}svg{rotate:11deg} main{background:'+stage(2)+' @p}',word('S',-272,-65,216,117,'@a','@i',3))
art(2,103,'figure{background:repeating-linear-gradient(to right,@p 0 5%,@b 5% 5.3%);border-bottom:.7rem solid @a}svg{rotate:-12deg}',word('03',-270,-178,92,159))
art(2,108,'figure{border-radius:48% 0;background:linear-gradient(122deg,@a 33%,@b 33%)}',dust(82))
art(2,109,'figure{background:repeating-linear-gradient(to bottom,@p 0 2rem,@b 2rem 2.7rem);border-radius:18dvh}svg{rotate:19deg}',word('X',204,132,265,169,'@a','@i',6))
art(2,110,'figure{background:linear-gradient(77deg,@b 50%,@p 50%);clip-path:polygon(8% 0%,100% 12%,91% 100%,0 90%)}',dot(233,-61,52,'@c')+dot(-187,162,76,'@a'))
art(6,211,'figure{background:repeating-linear-gradient(-55deg,@p 0 61px,@b 61px 68px);border-radius:0 50% 0 0}svg{rotate:-18deg}',word('11',246,212,144,172))
