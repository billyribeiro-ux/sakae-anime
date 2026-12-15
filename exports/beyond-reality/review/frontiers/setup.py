from pathlib import Path
p=Path('gl.py')
s=p.read_text().replace("title,desc,label,colors_,note,fragment,extra=body","title,desc,label,colors_,note,fragment,extra,transform=body").replace("group,dep,num,offset={","group,dep,num,offset={'swarms':('Flock studies',3,1101,0),'filaments':('Plotter',3,1126,5),'mirage':('Afterimage',3,1201,0),'currents':('Flow laboratory',3,1226,5),").replace('code=script+scene','code=transform(script)+scene').replace('830 if collection', '1050 if collection').split('def render')[0]
s=s.replace('clamp(2.2rem,VVSvw','clamp(1.6rem,VVSvw').replace('124/len(title)','114/len(title)').replace('SMvw','SMvw').replace('32/len(title)','31/len(title)').replace('font-size:8dvh','font-size:min(8dvh,8vw)').replace('font-size:7dvh','font-size:min(7dvh,5vw)').replace('width:9vw','width:8vw').replace('max-width:28ch','max-width:28ch').replace('9em;font:13','75em;font:13')
p.write_text(s)
