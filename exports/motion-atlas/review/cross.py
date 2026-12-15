from lab import *
exec(open('/private/tmp/repair14b/dino.py').read().split('for root in sys.argv')[0].replace("Path('features')","Path('/private/tmp/repair14b/features')"))
old=sorted((root/'inbox/14_multiturn_repair_and_honesty').glob('SFT-14-O???'))
new=scenes()
assert len(old)==len(new)==400
doc=json.load(open('sim.json'))
assert doc['desktop']['count']==400 and doc['phone']['count']==400
for key,fn in [('desktop','enterprise_desktop_1440x900_t1500.png'),('phone','mobile_390x844_t600.png')]:
 a=np.stack([encode(d/'renders'/fn) for d in old])
 cache=Path('features')
 b=np.stack([encode(d/'renders'/fn) for d in new])
 cache=Path('/private/tmp/repair14b/features')
 mat=a@b.T
 pairs=[[old[i].name,new[j].name,float(mat[i,j])] for i,j in zip(*np.where(mat>.85))]
 doc[key]['previous_vs_new']=dict(count=mat.size,max=float(mat.max()),above_085=pairs)
 print(key,len(pairs),mat.max(),pairs[:4])
Path('similarity.json').write_text(json.dumps(doc,indent=2))

