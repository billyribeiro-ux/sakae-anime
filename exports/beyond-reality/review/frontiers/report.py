from deploy8 import *
import statistics
def json_data(name):
 return json.loads(Path(name).read_text())
def finish():
 data=json_data('mounted.json')['entries']
 tests=json_data('filter-results.json')
 samples=json_data('live-performance.json')['rows']
 assert len(samples)==64 and all(not s['errors'] for s in samples)
 assert len(tests)==491 and all(s['found']==s['count'] for s in tests)
 assert len(data)==4800 and all(s['nodes'] and not s['errors']for s in data.values())
 assert set(data)=={r['id']for r,d in json_data('records.json')}
 proof=json_data('verification.json')['entries']
 old=json_data('legacy.json')
 assert len(set(v['source_sha256'] for v in [*proof.values(),*old.values()]))==4800
 for artifact in ['live-performance.json','mounted.json','legacy.json','filter-results.json']:
    copy(base/artifact,folder/artifact)
    copy(base/artifact,archive/artifact)
 frames=json_data('scroll-proof.json')['frames']
 assert len({v['sha'] for v in frames})==5
 for f in ['scroll-proof.json']+[v['file'] for v in frames]:
    copy(base/f,folder/f)
    copy(base/f,archive/f)
 s=Path('evidence.html').read_text().replace('<a href="coverage.json">','<a href="legacy.json">Original hashes</a><a href="coverage.json">')
 s=s.replace('These checks measure pixel changes, including UI responses.', 'These checks measure pixel changes, including UI responses. Grid Noise had identical desktop frames at the two recorded times. A separate scroll test captured five distinct frames.').replace('<a href="motion.json">Desktop changes</a>', '<a href="motion.json">Desktop changes</a><a href="scroll-proof.json">Grid Noise scroll test</a><a href="scroll-0.png">Start</a><a href="scroll-900.png">Middle</a><a href="scroll-1800.png">End</a>')
 assert 'id="similar"' in s
 s=s.replace('<div><h3>Visual similarity',"""<div><h3>Live gallery</h3><p>Chromium opened all 4,800 scenes on the local server with reduced motion enabled. Each mounted a nonempty component. We checked 491 filter results against expected counts and compared the served thumbnails and compiled chunks with local files.</p><nav><a href="mounted.json">Scene playback</a><a href="filter-results.json">Filter counts</a></nav></div>
<div><h3>Frame timing</h3><p>One scene from every new collection was sampled over 40 animation intervals in desktop Chromium. The timing log shows the renderer, browser version, frame intervals and heap readings. Short samples on one computer cannot predict performance on other devices.</p><nav><a href="live-performance.json">64 timing samples</a></nav></div>
<div><h3>Visual similarity""")
 Path('published-evidence.html').write_text(s)
 copy(base/'published-evidence.html',folder/'evidence.html')
 for p in [*base.glob('gallery*.png'),*base.glob('preview*.png'),*base.glob('matrix*.png'),*base.glob('opening-*.png')]:copy(p,archive/'screens'/p.name)
 keep()
 print('Unique sources',len(data),'Timing medians across 64 samples',statistics.median(x['median'] for x in samples),'max cls',max(r['max_cls'] for r in proof.values()))
 print('WebGL required',sum(r['webgl'] for r in proof.values()))
 print('Verified counts',json_data('balance.json')['checks'])
if __name__=='__main__':finish()
