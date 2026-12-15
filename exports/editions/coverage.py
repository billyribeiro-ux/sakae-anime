"""Scope is the standalone project library. Matches are indicators, not visual classification."""
import re,json,os,statistics
from pathlib import Path
from collections import Counter
from library import directions,new,terms
dest=Path(os.getenv('FOLIO_STAGE','build'))
dest.mkdir(exist_ok=True,parents=True)
works=json.load(open('audit/works.json'))
assert len(works)==60000
vocab=terms
def meta(r):
 return ' '.join([r['title'],r['series'],r['brief'],r['action']]+[s['name']for s in r['scenes']])
oldmeta=[meta(x)for x in works[:40000]]
def proxy(g):
 rx=re.compile(r'\b('+'|'.join(vocab[g].split())+r')\b',re.I)
 return sum(bool(rx.search(v))for v in oldmeta)
measures={g:dict(terms=vocab[g],baseline=proxy(g))for g in new}
sim=json.load(open(dest/'similar.json'))
assert len(sim)==60000
groups=[]
for g in directions:
 group=[r for r in works if r['division']==g]
 scores=[sim[r['id']][1] for r in group]
 openings=[sim[r['id']][3] for r in group]
 groups.append(dict(division=g,projects=len(group),scenes=sum(len(r['scenes'])for r in group),series=len(set(r['series']for r in group)),actions=sorted(set(r['action']for r in group)),median=round(statistics.median(scores),3),close=sum(v>.85 for v in scores),opening=sum(v>.85 for v in openings),**measures.get(g,{})))
results=dict(groups=groups,old=40000,added=20000,scenes=sum(x['scenes']for x in groups),newScenes=sum(x['scenes']for x in groups if x['division'] in new),series=len({(x['division'],x['series'])for x in works}),actions=len({x['action']for x in works}))
print([(x['division'],x.get('baseline'),x['close'])for x in groups])
(dest/'coverage.json').write_text(json.dumps(results,ensure_ascii=False,indent=1))
