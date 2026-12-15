from audit import *
from common import worlds
patterns.update({'Three.js data textures':r'\bDataTexture\b','Three.js instancing':r'\bInstancedMesh\b','Three.js point clouds':r'\bPointsMaterial\b','Three.js custom shading':r'\bShaderMaterial\b','SVG displacement':r'\bfeDisplacementMap\b','SVG mask':r'<mask\b','SVG turbulence':r'\bfeTurbulence\b','Path2D':r'\bPath2D\b','2D compositing':r'\bglobalCompositeOperation\b','Pixel buffers':r'\bcreateImageData\b','Conic paint':r'\bcreateConicGradient\b','CSS blend':r'mix-blend-mode','CSS motion path':r'\boffset-path','GL instancing':r'draw(?:Arrays|Elements)Instanced','CSS mask':r'mask-image|mask:','GSAP MotionPath':r'MotionPathPlugin','Pointer capture':r'setPointerCapture','Scroll observer':r'IntersectionObserver','DOM canvas raster':r'drawImage\(','Postprocessing':r"['\x22]postprocessing['\x22]",'Simplex noise':r"['\x22](?:open-)?simplex-noise['\x22]",'Svelte transitions':r'svelte/transition','Svelte motion':r'svelte/motion'})
patterns.update({'GSAP DrawSVG':r'\bDrawSVGPlugin\b','GSAP ScrollTo':r'\bScrollToPlugin\b','Tube geometry':r'TubeGeometry','Lathe geometry':r'LatheGeometry','SVG path sampling':r'getPointAtLength','SVG clipping':r'<clipPath','Line segments':r'LineSegments','Three ShaderMaterial variants':r'ShaderMaterial','Canvas as texture':r'CanvasTexture|texImage2D\([^;]*(?:atlas|panel)\)','Custom motion preferences':r'prefers-reduced-motion'})
def summary(records):
 ds=[Path(d) for row,d in records]
 a=coverage(ds)
 for k in ['volume','category','world']:
    a[k]=dict(Counter(row[k] for row,d in records))
 a['department']=dict(Counter(d.name[4:6] for d in ds))
 a['tiers']=dict(Counter(json.load(open(d/'meta.json'))['tier'] for d in ds))
 a['world_order']=[w.replace('_',' ').capitalize() for w in worlds]
 return a
if __name__=='__main__':
 records=json.load(open('../sakae7/records.json'))
 assert len(records)==len(set(row['id'] for row,d in records))==3200
 data=summary(records)
 print(data['techniques'],data['tiers'])
 print('hash issues',sum(digest(Path(d))!=json.load(open(Path(d)/'verdict.json'))['source_sha256'] for _,d in records))
 Path('before.json').write_text(json.dumps(data,indent=2))
