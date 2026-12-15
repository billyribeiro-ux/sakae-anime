from pathlib import Path
def fix(d,n,css='',pairs=[]):
 p=Path(f'scenes/SFT-{d:02}-O{n}/CandidateScene.svelte');s=p.read_text()
 for a,b in pairs:
    assert a in s,a;s=s.replace(a,b)
 if css:s=s.replace('  @media(prefers-reduced-motion','  '+css+'\n  @media(prefers-reduced-motion')
 p.write_text(s);(p.parent/'ready').touch()
def header(a,art):return [(a,a+'''<svg class="hero" viewBox="0 0 600 220" aria-hidden="true">'''+art+'</svg>')]
hero='svg.hero{height:auto;width:100%;display:block;max-height:30dvh}'

