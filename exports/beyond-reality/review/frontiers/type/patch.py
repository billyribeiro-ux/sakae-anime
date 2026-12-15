from fair import *
def tweak(dep,i,append,fn=None):
 p=root/'scenes'/f'SFT-{dep:02d}-O{1000+i}'/'CandidateScene.svelte'
 s=p.read_text()
 if fn:s=fn(s)
 p.write_text(s.replace('</style>',code(append)+'\n</style>'))
