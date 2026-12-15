from atlas import *
from patch import tweak
def poetry(n,css,before='',after=''):
 tweak(1,n,css,lambda s:s.replace('<g class="gloss">',code(before)+'<g class="gloss">').replace('</svg>',code(after)+'</svg>'))
poetry(410,'figure{border-radius:0 5rem 0 0;background:linear-gradient(110deg,@b,@p,@b);border-block:6px double @a}svg{rotate:-31deg;scale:.9}',line('M-323 -304L-242 -147L-276 -39L-167 88L-209 299M97 -309L87 -201L189 -119L112 -82L278 218L223 278','@c',24))
poetry(411,'figure{border-radius:50% 50% 0 0;background:'+stage(8)+'}main{background:'+stage(4)+' @p}svg{rotate:9deg}header{padding-left:1rem;border-left:1rem solid @a}',path('M-201 214V-31A201 205 0 0 1 201 -31V214Z','@a'),rows(5,rect(-246,173,524,17,2,'@i'),0,34))
