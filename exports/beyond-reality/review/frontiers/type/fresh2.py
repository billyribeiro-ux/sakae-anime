from patch import tweak
from atlas import *
tweak(1,203,'figure{background:repeating-linear-gradient(127deg,@b 0 36px,@p 36px 42px);border-radius:48% 0;rotate:-5deg}h1{font-style:italic}',lambda s:s.replace('</svg>',code(rows(10,dot(-184,183,11,'@p'),42,0))+'</svg>'))
tweak(1,223,'main{background:'+stage(2)+' @p}figure{border-right:none;border-radius:50% 0 0 50%;rotate:-12deg} svg{scale:.8}',lambda s:s.replace('</svg>',code(dot(104,76,123,'@a'))+'</svg>'))
tweak(1,226,'figure{background:repeating-linear-gradient(42deg,@b 0 2rem,@p 2rem 5rem);border-radius:48% 0} svg{rotate:9deg} main{border-top:3vh solid @a}')
tweak(1,228,'figure{clip-path:polygon(19% 0,100% 0,86% 98%,0 87%);background:@b}svg{rotate:-21deg}header{border:0} main{background:'+stage(4)+' @p}')
tweak(1,231,'figure{background:'+stage(2)+';border:0;border-radius:0 60% 0 0}main{border-left:4vw solid @b} header{border-bottom:.5rem solid @i;padding-bottom:2rem}')
tweak(1,234,'figure{background:linear-gradient(133deg,@b,@p 60%);clip-path:polygon(0 25%,100% 0,100% 100%,0 100%)} main{border-right:6vw solid @a}',lambda s:s.replace('<g class="plate">','<g class="plate">'+code(dot(-197,-55,135,'@a'))))
tweak(1,235,'figure{border-radius:61% 0;background:'+stage(7)+'}svg{rotate:-16deg} header{border-left:2vw solid @b;padding-left:2vw}')
for n in (230,232,233,247,249):
 def front(s):
    s,m=re.subn(r'(<text [^>]+class="run".*?</text>)(.*?)(\s*</svg>)',r'\2\1\3',s,flags=re.S)
    assert m==1
    return s
 tweak(1,n,'figure{overflow:clip}' if n==247 else '',front)

