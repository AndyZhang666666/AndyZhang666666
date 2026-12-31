"""Rebuild the profile art from a frozen score excerpt. No network or font download.

Run python3 scripts/editorial/cover.py [--check] [--source /path/to/consistency.json].
The optional original file must match the recorded edition. Art layers are decorative.
"""
import argparse, hashlib
from pathlib import Path
import math, json, xml.etree.ElementTree as ET
ET.register_namespace('','http://www.w3.org/2000/svg')
cli=argparse.ArgumentParser()
cli.add_argument('--source',type=Path)
cli.add_argument('--check',action='store_true')
args=cli.parse_args()
root=Path(__file__).resolve().parents[2]
dst=root/'assets/g18'
data=json.loads((root/'docs/decisions/g18.json').read_text())
scores=data['runs']
if args.source:
    raw=args.source.read_bytes()
    assert hashlib.sha256(raw).hexdigest()==data['source_sha256']
    row=next(x for x in json.loads(raw)['items'] if x['id']==data['sample'])
    assert scores==row['dims'][data['axis']]['runs']
    assert data['overall']==[r['overall'] for r in row['runs']]
assert data['axis']=='coherence' and data['overall']==[2,1,2]
if not args.check: dst.mkdir(parents=True,exist_ok=True)
assert scores==[4,1,4]
def cover(mobile=False,dark=False,move=False):
    name='pocket' if mobile else 'wide'
    scheme='dark' if dark else 'light'
    original=ET.parse(root/'assets/cover-art'/(name+'-'+scheme+'.svg')).getroot()
    paper,ink=('#15191e','#faf5eb') if dark else ('#f4f1e9','#161713')
    W,H=(760,286) if mobile else (1440,362)
    id='g18'
    body=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title"><title id="title">Andy Zhang · AI Product Manager. G18: three coherence scores for one diary, 4, 1, 4 out of 5.</title><rect width="100%" height="100%" fill="{paper}"/>']
    for i in [3,4,5,6,7]:
        item=original[i]
        if i!=5:item.set('fill',ink)
        v=ET.tostring(item,encoding='unicode').replace(' xmlns="http://www.w3.org/2000/svg"','')
        if mobile: v='<g transform="translate(0 16) scale(.875)">'+v+'</g>'
        body.append(v)
    x=[470,587,704] if mobile else [820,1080,1340]
    high,low=(80,206) if mobile else (82,251)
    y=[low-(n-1)*(low-high)/3 for n in scores]
    body.append('''<defs>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2=".32">
    <stop stop-color="#ff5e2d"/><stop offset=".53" stop-color="#fb340f"/><stop offset="1" stop-color="#c12208"/></linearGradient>
    <linearGradient id="b" x1="0" y1=".55" x2="1" y2="0">
    <stop stop-color="#881604"/><stop offset=".48" stop-color="#df2c0a"/><stop offset="1" stop-color="#ff5024"/></linearGradient>
    </defs>''')
    if move:
        body.append('<style>@keyframes turn{0%{transform:translate(12px,22px)}to{transform:translate(0,0)}}@keyframes run{0%{stroke-dashoffset:1}to{stroke-dashoffset:0}}@media(prefers-reduced-motion:no-preference){.sheet{animation:turn .74s cubic-bezier(.2,.68,.2,1) both}.run{stroke-dasharray:1;animation:run 1.1s cubic-bezier(.26,.6,.16,1) .05s both}}</style>')
    def label(x,y,size,v,weight=700,align='middle',color=ink,spacing=0,font='Helvetica Neue,Arial,sans-serif'):
        return f'<text x="{x}" y="{y}" text-anchor="{align}" fill="{color}" style="font-family:{font};font-size:{size}px;font-weight:{weight};letter-spacing:{spacing}px">{v}</text>'
    def xy(t):
        ax=50 if mobile else 107
        ay=70 if mobile else 111
        return [(x[0]-ax*(.54*t+.33*math.sin(t*2.45)),y[0]+ay*(1.06*t-.06*math.sin(t*math.pi))),
               (x[1]+ax*(-.42*t+.58*math.sin(t*math.pi)),y[1]+ay*(1.18*t+.11*math.sin(t*2*math.pi))),
               (x[2]+ax*(.94*t+.22*math.sin(t*math.pi)),y[2]+ay*(1.29*t+.24*math.sin(t*2.5)))]
    def path(coords):return 'M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in coords)
    if not mobile:
        body.append(f'<path d="M731 32V330" stroke="{ink}" opacity=".18"/>')
        body.append(label(1080,50,19,'G18 / COHERENCE',550,'middle',ink,1.0,'Menlo,monospace'))
    else:body.append(label(587,61,18,'G18 / COHERENCE',600,'middle',ink,.2,'Menlo,monospace'))
    n=18 if mobile else 28
    for i in reversed(range(n)):
        front=xy(i/n)
        back=xy((i+1.05)/n)
        body.append(f'<g class="sheet" style="animation-delay:{(n-i)*.008:.3f}s">')
        for col,k in [('a',0),('b',1)]:
            pts=[front[k],front[k+1],back[k+1],back[k]]
            body.append(f'<path d="{path(pts)}Z" fill="url(#{col})" stroke="url(#{col})" stroke-width="1"/>')

        body.append('</g>')
    for i in range(1,n):
        body.append(f'<path class="sheet" style="animation-delay:{(n-i)*.008:.3f}s" d="{path(xy(i/n))}" fill="none" stroke="#340901" stroke-width="1.65" opacity=".73"/>')
    body.append(f'<path d="{path(list(zip(x,y)))}" class="run" pathLength="1" stroke="{ink}" stroke-width="3" fill="none"/>')
    for i,(a,b) in enumerate(zip(x,y)):
        body.append(f'<circle cx="{a}" cy="{b}" r="8" fill="{ink}" stroke="{paper}" stroke-width="3"/>')
        body.append(label(a,b-18,58 if not mobile else 52, str(scores[i]),750,'middle',ink,-2))
    body.append('</svg>')
    dest=name+'-'+scheme+('' if move else '-still')+'.svg'
    result=''.join(body)
    ET.fromstring(result)
    if args.check: assert (dst/dest).read_text()==result+'\n',dest
    else: (dst/dest).write_text(result+'\n')
for m in (False,True):
 for d in (False,True):
  for a in (False,True):cover(m,d,a)
