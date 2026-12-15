from reports import matching
from pathlib import Path
import sys,re,json,hashlib,collections
sys.path.append('..')
from lab import check,digest
methods={
'Three.js point clouds':r'new T.Points\(',
'PointsMaterial':r'new T.PointsMaterial',
'DataTexture':r'new T.DataTexture',
'ShaderMaterial':r'new T.ShaderMaterial',
'Shadow-mapped meshes':r'shadowMap.enabled',
'Three.js geometry':r'new T.WebGLRenderer',
'Spring displacement':r'pen.addScaledVector',
'Pointer capture and inertia':r'node.setPointerCapture',
'Scene transition':r'curtain=node.animate',
'Local review workflow':r'approved=!',
'Parametric shader lines':r'new T.LineSegments',
'Elevation mapping':r'surface.setAttribute',
'Animated cloth grid':r'fabric.computeVertexNormals',
'Lathed solid profiles':r'new T.LatheGeometry',
'Swept tubes':r'new T.TubeGeometry',
'Parametric textile surface':r'out vec3 surface',
'Relief normals':r'float relief',
'Lofted automotive body':r'function loft',
'Ray marching':r'float field\(vec3 z',
'Branching structures':r'function fork',
'Indexed mesh':r'setIndex',
'OGL render targets':r'new RenderTarget',
'Instanced solid geometry':r'new T.InstancedMesh',
'Luminance bloom':r'aura=vec3',
'GPU point sprites':r'gl.POINTS',
'OGL feedback simulation':r'const buffers=\[0,1\]',
'Extruded profiles':r'new T.ExtrudeGeometry',
'Native WebGL2 programs':r'gl.createProgram',
'Analytic distance-field lettering':r'float glyph\(vec2 p',
'Explicit GLSL':r'#version 300 es|precision highp float|vertexShader:',
'Hand-generated geometry normals':r'computeVertexNormals',
'Frame-rate independent damping':r'Math.exp\(-7\*dt\)',
'Interactive range':r'type="range"',
'Interactive toggle':r'aria-pressed',
'Pointer motion':r'pointermove',
'Offscreen throttling':r'new IntersectionObserver',
'Reduced motion':r'prefers-reduced-motion: reduce'}
records={}
seen=json.loads(Path('seen.json').read_text())
source_index={}
af=json.load(open('af.json'))
for d in sorted(Path('scenes').glob('SFT-*')):
 uid=d.name
 file=d/'CandidateScene.svelte'
 s=file.read_text()
 if uid not in af:print("no af",uid);continue
 assert af[uid]['sha']==hashlib.sha256(file.read_bytes()).hexdigest() and not af[uid]['issues'] and not af[uid]['suggestions']
 source_index[uid]=dict(source=digest(d),component_sha=af[uid]['sha'],paired_review=seen.get(uid)==af[uid]['sha'])
 if check(d)!='pass':continue
 m=json.load(open(d/'meta.json'))
 v=json.load(open(d/'verdict.json'))
 r=v['gates']['chromium']
 assert len(r)==4
 assert all(g['canvases'][0]['hostRatio']>=.6 and g['webglContexts']>=1 and g['cls']<=.05 and not (g['smallTapTargets'] or g['pageErrors'] or g['consoleErrors'] or g['webglErrors'] or g['overflowPx']) for g in r)
 assert not any(r[2]['unmountLeakAudit'].values()) and r[2]['motionDeltaDetected'] and r[2]['canvasPixelAudit']['nonFlat']
 info=dict(title=m['title'],collection=m['collection'],**source_index[uid],methods=[name for name,pat in methods.items() if re.search(pat,s)],max_cls=max(g['cls'] for g in r),desktop_stddev=r[2]['canvasPixelAudit']['stdDev'],webgl_contexts=r[2]['webglContexts'],source_size_bytes=file.stat().st_size)
 probe=matching(uid,v['source_sha256'])
 if probe:
    info.update(release=probe.get('release'),probe_errors=probe.get('errors'),action=probe.get('action'),sample=probe.get('sample'))
 records[uid]=info
summary=dict(passed=len(records),packages=len(source_index),paired_reviews=sum(1 for r in records.values() if r['paired_review']),max_cls=max(r['max_cls'] for r in records.values()),min_desktop_stddev=min(r['desktop_stddev'] for r in records.values()),methods=collections.Counter(x for r in records.values() for x in r['methods']),release_checks=sum(1 for r in records.values() if r.get('release') and not r['release']['gl'] and not r['probe_errors']))
print(summary)
print('failed probes',[(i,r['probe_errors']) for i,r in records.items() if r.get('probe_errors')])
Path('summary.json').write_text(json.dumps(dict(summary=summary,entries=records,source_index=source_index),indent=2))

