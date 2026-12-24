from pathlib import Path
import json,sys,re,base64,math,hashlib
base=Path(__file__).parent
root=Path('/Users/billyribeiro/model-data-bank/projects/sakae-anime')
out=base/'studio/scenes'
lock=json.loads((root/'SAKAE_ANIME_LOCK.json').read_text())
worlds=lock['inventiveness_and_diversity_policy']['visual_worlds']
fonts=['instrument-serif','archivo','fraunces','unbounded','syne','newsreader','space-grotesk','bricolage-grotesque','plus-jakarta-sans','rethink-sans']
schemes=['#111513 #f4efd7 #ff803a','#eeeade #191b1d #df3114','#f3e5c7 #42231e #99342d','#fa5122 #18100d #fff4a3','#0b1632 #edf8fd #55dedb','#131317 #f7d692 #d1a57c','#eee8dd #1e231e #9e3828','#132824 #f4f3cf #d7ef67','#15161e #e0ece4 #f7aa3c','#321358 #fff4e7 #efa1dc']
def save(dept,n,col,title,world,goal,method,code,libs=[],gl=False,media=None,font=None):
 if len(sys.argv)>1 and str(n) not in sys.argv:return
 sid=f'SFT-{dept:02}-O{n}'
 d=out/sid;d.mkdir(exist_ok=True,parents=True)
 family=fonts[world] if font==None else fonts[font] if isinstance(font,int) else font
 pack='@fontsource/instrument-serif' if family=='instrument-serif' else '@fontsource-variable/'+family
 name='Instrument Serif' if family=='instrument-serif' else family.title().replace('-',' ')+' Variable'
 if family=='instrument-serif':suffix='/latin-400.css'
 else:suffix=''
 paper,ink,spot=schemes[world].split()
 code=code.replace('<script lang="ts">','<script lang="ts">\n  import \''+pack+suffix+'\';').replace('FONTFACE',name).replace('FONTWT','400' if family=='instrument-serif' else '570' if family in ('newsreader','fraunces') else '730').replace('PAPER',paper).replace('INK',ink).replace('SPOT',spot).replace('TITLE',title)
 (d/'CandidateScene.svelte').write_text(code.strip()+'\n')
 m=dict(id=sid,department=next((root/'inbox').glob(f'{dept:02}_*')).name,collection=col,title=title,brand=title+' Studio',tier='T3' if gl or col=='orchestra' else 'T2',visual_world=worlds[world],teacher_model='openai',requires_webgl=gl,libraries=['svelte',pack]+libs)
 m['prompt']=f'Create “{title}” in Svelte 5.60.2. {goal} Use scoped vanilla OKLCH CSS, mobile-first 390×844 → 768×1024 → 1440×900, 0px horizontal overflow, ≥44×44px touch targets, @media (hover: hover) and (pointer: fine) guards, 100dvh framing, fluid clamp() type, and reduced motion. Keep it offline and release resources on unmount.'
 m['think']=method+' Fit a 390×844 touch composition before expanding the stage at 768×1024 and 1440×900. Preserve the subject at rest with reduced motion.'
 if media:m['media']=media
 (d/'meta.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
 return d

schedule=json.loads((base/'studio/quota.json').read_text())
groups=json.loads((base/'studio/groups.json').read_text())
names=[key for book in groups for key in book]
def locate(group,i):
 key=list(schedule)[names.index(group)*25+i]
 return int(key[4:6]),int(key[8:]),schedule[key]

