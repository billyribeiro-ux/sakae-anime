from base import *
def path(d,c='@i',stroke='none',n=0,x=''):return f'<path d="{d}" fill="{c}" stroke="{stroke}" stroke-width="{n}" {x}/>'
def rect(x,y,w,h,r,c,s='none',n=0,a=''):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}" stroke="{s}" stroke-width="{n}" {a}/>'
def dot(x,y,r,c='@i',s='none',n=0):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{s}" stroke-width="{n}"/>'
def oval(x,y,r,t,c='@i',s='none',n=0):return f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{t}" fill="{c}" stroke="{s}" stroke-width="{n}"/>'
def burst(x,y,r,m,n=12,c='@i',s='none',width=0):
 pts=[(x+math.sin(j*math.pi/n)*d,y-math.cos(j*math.pi/n)*d) for j in range(n*2) for d in [r if j%2==0 else m]]
 return path('M'+' '.join(f'{round(a)} {round(b)}' for a,b in pts)+'Z',c,s,width)
def group(src,extra=''):return f'<g {extra}>{src}</g>'
def turn(n,src,x=500,y=360,angle=360):return loop(n,group(src,'transform={\'rotate(\'+(j*'+str(round(angle/n,3))+')+\' '+str(x)+' '+str(y)+')\'}'))
def letters(word,x,y,length,size,c='@i',s='none',n=0,rot=0,a=''):
 return f'<text x="{x}" y="{y}" text-anchor="middle" textLength="{length}" lengthAdjust="spacingAndGlyphs" font-size="{size}" fill="{c}" stroke="{s}" stroke-width="{n}" transform="rotate({rot} {x} {y})" {a}>{word}</text>'
def flex(src,kind='swing'):return group(src,f'class="{kind}"')
def bulbs(d,c='@i',n=12,step=34):return path(d,'none',c,n,f'stroke-linecap="round" stroke-dasharray="1 {step}" class="bulbs"')
def rows(n,src,dx,dy):return loop(n,group(src,'transform={\'translate(\'+(j*'+str(dx)+')+\' \'+(j*'+str(dy)+')+\')\'}'))
def code(src):return lens(src.replace("@attach","ATTACH").replace('@c','var(--light)')).replace("ATTACH","@attach")
def palette(w,k,colors=''):
 if colors:
    a,b,c,d,e=colors.split()
    styles[w][k%4]=' '.join([a,b,c,d])
 else:e=['ffe597','ffbabe','fff8c9','14bcfd','fff9d0','f5b044','f6b887','f2a2c4','6466f2','8efff8'][w]
 return base(w,k).replace('main {',f'main {{ --light:{oklch(e)};')
def card(title,loc,note,button='Show times',name='bill'):
 return f"""<button popovertarget="{name}">{button}　↗</button>
  <aside popover="auto" id="{name}">
    <strong>{title}　/　{loc}</strong>
    <p>{note}</p>
    <button popovertarget="{name}" popovertargetaction="hide">Close</button>
  </aside>"""
pop="""
  aside {background:var(--ink);color:var(--paper);width:min(70vw,26rem);padding:2rem;font:500 clamp(1rem,1.6vw,1.35rem)/1.5 system-ui;border:0}
  aside button {color:var(--ink)}
  aside::backdrop {background:oklch(12% .04 260/.68)}"""
def make(dep,i,w,title,prompt,notes,src):
 brand=title+' Zenith Fold'
 save(dep,i,w,title,brand,prompt,notes,code(src))

