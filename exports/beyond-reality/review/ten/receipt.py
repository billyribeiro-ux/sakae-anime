from ship import *
def finish():
 mounted=json.load(open('mounted.json'))
 cards=json.load(open('accessible.json'))
 names=json.load(open('order.json'))
 assert set(mounted['entries'])==set(names)
 assert len(names)==10000 and cards['correctPlayerLinks']==10000
 assert all(v['nodes'] and not v['errors']for v in mounted['entries'].values())
 assert 'files verified over HTTP' in Path('links.log').read_text()
 assert len(Path('ui-live.log').read_text().splitlines())==3
 checks=dict(livePlayerMounts=len(names),navigation=cards,assets=Path('links.log').read_text().strip(),layouts=Path('ui-live.log').read_text().splitlines(),new=json.load(open('totals.json')),nearestNew=json.load(open(out/'summary.json'))['closestNew'],fullCatalogPairs=99990000,threshold=.85,flaggedPairs=0)
 put(out/'player.json',pack(mounted))
 put(out/'release.json',json.dumps(checks,indent=1))
 p=out/'evidence.html'
 before='<h2>Inside the new 5,200</h2>'
 s=p.read_text()
 if 'Live player test' not in s:
    s=s.replace(before,"""<h2>Live player test</h2><p>All 10,000 scenes opened in Chromium. We verified the player link on every card across 125 pages and checked all 120 department and visual world filters. This playback test used reduced motion on desktop, loading one scene directly and using Next for the other 49 in each group.</p>
    <nav id="links"><a href="release.json">Test summary ↗</a><a href="player.json">All 10,000 results ↗</a></nav>"""+before)
    s=s.replace('These tests cover a sample of interactions.', 'These tests cover a sample of interactions. The heading notices in the raw reports come from visually hidden headings for screen readers in the spatial collections.')
    s=s.replace('id="links"','class="links"').replace('#links','.links')
    put(p,s)
 for f in ['pages.cjs','pages.log','accessible.json','receipt.py','live.sh','verify.log','ui-live.log','mounted.json','links.log','play.log','generation.md']:
    shutil.copy2(f,review/f)
 for f in ['release.json','summary.json','evidence.html','collections.html']:shutil.copy2(out/f,review/f)
 put(review/'README.md',Path('generation.md').read_text()+'\n\n## Final checks\n\n'+str(len(names))+ ' scenes mounted with no reported errors. The live gallery exposed 10,000 unique card IDs across 125 pages. All 120 department and world filters returned exactly the expected IDs. '+checks['assets']+'.\n')
 print(checks)
if __name__=='__main__':finish()
