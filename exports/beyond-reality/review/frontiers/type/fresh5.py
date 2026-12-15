from patch import tweak
from atlas import *
def printRev(n,css,graphic=''):
 tweak(1,n,css,lambda s:s.replace('<g mask=',code(graphic)+'\n      <g mask=')if graphic else s)
printRev(304,'.register text{stroke:@p;stroke-width:8px}.register{transform:translate(2px,6px)}')
printRev(305,'figure{background:linear-gradient(125deg,@b 0 25%,@p 25% 53%,@a 53%);border:0;border-radius:0 0 50% 0}svg{rotate:17deg;scale:.9}.register text{stroke:@b;stroke-width:6px}',rows(8,rect(-284,-241,39,81,0,'@i'),76,0)+dot(133,129,101,'@b'))
printRev(308,'.register text{stroke:@p;stroke-width:9px}.print{opacity:.53}')
printRev(311,'.register text{stroke:@p;stroke-width:6px}.print{opacity:.56}figure{rotate:-3deg}',rect(-221,-213,447,400,61,'@b'))
printRev(312,'figure{border:0;background:'+stage(4)+';border-radius:0 8rem}svg{rotate:-16deg}h1{border-block:.19em solid;padding-block:.13em}',path('M-336 -141L144 -138L141 -237L338 0L126 201V116H-336Z','@c'))
printRev(313,'figure{rotate:0}svg{rotate:7deg}')
printRev(317,'figure{background:'+stage(2)+';border-radius:50% 50% 0 0}svg{rotate:8deg}',rows(9,line('M-309 231H272','@a',12),0,-24))
printRev(320,'figure{background:linear-gradient(131deg,@p 23%,@b 23% 71%,@a 71%);border-radius:0 42%}svg{rotate:20deg;scale:.91}.register text{stroke:@p;stroke-width:8px}',rows(6,oval(-272,0,37,245,'@p'),108,0))
printRev(321,'figure{border-radius:4rem 0;background:repeating-linear-gradient(158deg,@b 0 25px,@p 25px 66px)}',word('×',-244,-133,162,86,'@a','@p',7))

