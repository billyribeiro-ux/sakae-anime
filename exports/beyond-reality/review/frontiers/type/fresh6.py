from patch import tweak
from atlas import *
for dep,n in ((1,327),(1,341),(2,302),(2,303)):
 tweak(dep,n,'text{fill:@p}')
for dep,n in ((1,332),(1,403),(2,312),(2,321),(2,402),(2,416),(2,423),(2,431),(2,442),(6,407),(6,417)):
 tweak(dep,n,'figure{scale:.91;rotate:2deg} @media(min-width:955px){figure{rotate:2deg;scale:.92}}')
tweak(1,343,'figure{background:'+stage(2)+';border-radius:0 50%}svg{rotate:13deg} h1{font-style:italic}',lambda s:s.replace('<g class="matrix">','<g class="matrix">'+code(dot(203,-109,94,'@a')+dot(-184,132,73,'@i'))))
for n in (422,428,431,438,443,445):
 tweak(2,n,'svg{scale:.91}')
tweak(2,438,'svg g:last-child{filter:drop-shadow(0 0 7px @p)}',lambda s:s.replace(code(rect(-71,-47,142,94,14,'@c','@i',8)),code(rect(-71,-47,142,94,14,'@p','@i',12))))
tweak(2,427,'svg{scale:.94}')
tweak(2,327,'.life path{fill:@i}')

