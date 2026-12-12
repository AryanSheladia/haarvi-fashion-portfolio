"""Extract individual artwork and photographs; never render PDF pages for the site."""
from pathlib import Path
from pypdf import PdfReader
from PIL import Image, ImageOps, ImageChops, ImageDraw
import json

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'public' / 'assets'
ASSETS.mkdir(parents=True, exist_ok=True)
reader = PdfReader(ROOT.parent / 'Fashion 2.pdf')

# Crops separate a single photo or drawing from a flattened embedded contact sheet.
# Coordinates refer to that original image, never to the surrounding PDF page.
items = {
 'haarvi': (2,1,(.20,.40,.76,.98),False),
 'melted-city-runway': (10,1,None,False), 'melted-city-detail': (10,2,None,False),
 'patiala-editorial': (16,1,None,False), 'patiala-portrait': (16,2,None,False),
 'colour-runway': (22,1,None,False), 'colour-back': (22,2,None,False),
 'britpop-guitar': (26,1,None,False), 'britpop-standing': (26,2,None,False),
 'britpop-reclining': (26,3,None,False),
 'biomaterial-bag': (27,1,(.051,.211,.320,.595),False),
 'study-melted-heat': (5,1,None,False),
 'study-melted-architecture': (5,2,None,False),
 'study-melted-volume': (7,2,(.04,.10,.325,.94),True),
 'study-melted-drape': (7,2,(.325,.10,.63,.94),True),
 'study-melted-front': (9,1,(.02,.03,.43,.94),True),
 'study-melted-back': (9,1,(.43,.03,.98,.98),True),
 'study-patiala-heritage': (12,1,None,False),
 'study-patiala-pleats': (12,3,None,False),
 'study-patiala-drape-a': (14,2,None,True),
 'study-patiala-drape-b': (14,3,None,True),
 'study-patiala-final': (15,1,None,True),
 'study-colour-market': (18,2,None,False),
 'study-colour-flowers': (18,3,None,False),
 'study-colour-fruit': (18,4,None,False),
 'study-colour-silhouette': (20,1,(.08,.01,.28,.50),True),
 'study-colour-front': (21,1,(.02,.02,.49,.99),True),
 'study-colour-back': (21,1,(.50,.02,.99,.99),True),
 'study-britpop-band': (24,1,None,False),
 'study-britpop-style': (24,3,None,False),
 'study-material-peels': (28,1,(486/1579,554/891,848/1579,850/891),False),
 'study-material-pour': (28,1,(299/1579,0,578/1579,551/891),False),
 'study-material-paste': (28,1,(720/1579,0,1029/1579,551/891),False),
 'study-material-trial-a': (29,1,(655/1542,280/1089,970/1542,704/1089),False),
 'study-material-trial-b': (29,1,(1004/1542,224/1089,1363/1542,704/1089),False),
 'study-bag-alternate': (27,1,(.542,.263,.780,.641),False),
 'study-patola-loom': (32,1,None,False),
 'study-patola-weave': (32,3,None,False),
 'study-sacred-geometry': (32,4,None,True),
 'study-corset-draft-a': (34,3,None,True),
 'study-corset-draft-b': (34,4,None,True),
 'study-corset-illustration': (35,1,(.12,.12,.48,.91),True),
 'study-corset-front': (36,1,(.50,0,1,1),True),
 'study-corset-back': (36,1,(0,0,.50,1),True),
}

def trim_paper(im):
    # Remove only unused outer canvas, preserving the original artwork.
    rgb=Image.new('RGB',im.size,'white')
    if im.mode=='RGBA': rgb.paste(im,mask=im.getchannel('A'))
    else: rgb.paste(im.convert('RGB'))
    mask=ImageChops.difference(rgb,Image.new('RGB',rgb.size,'white')).convert('L')
    bounds=mask.point(lambda v:255 if v>45 else 0).getbbox()
    if bounds:
        pad=max(8,int(max(im.size)*.025)); l,t,r,b=bounds
        return rgb.crop((max(0,l-pad),max(0,t-pad),min(rgb.width,r+pad),min(rgb.height,b+pad)))
    return rgb

metadata={}
for name,(page,index,crop,trim) in items.items():
    im=ImageOps.exif_transpose(reader.pages[page-1].images[index].image.copy())
    if crop:
        w,h=im.size
        im=im.crop(tuple(round(v*(w if i%2==0 else h)) for i,v in enumerate(crop)))
    if trim: im=trim_paper(im)
    for suffix,limit in [('',1500),('-small',640)]:
        out=im.copy();out.thumbnail((limit,limit),Image.Resampling.LANCZOS)
        out.save(ASSETS/(name+suffix+'.webp'),'WEBP',quality=88,method=6)
        metadata[name+suffix]={'width':out.width,'height':out.height}
for path in ASSETS.glob('*.webp'):
    if path.stem not in metadata:
        with Image.open(path) as im: metadata[path.stem]={'width':im.width,'height':im.height}
(ASSETS/'image-meta.json').write_text(json.dumps(metadata),encoding='utf-8')
audit=ROOT/'tmp'/'editorial-source';audit.mkdir(parents=True,exist_ok=True)
(audit/'provenance.json').write_text(json.dumps({k:{'page':v[0],'image':v[1],'crop':v[2]} for k,v in items.items()},indent=2))
names=[n for n in items if n.startswith('study-')]
for start in range(0,len(names),16):
    group=names[start:start+16]
    sheet=Image.new('RGB',(1200,((len(group)+3)//4)*300),'#eee');draw=ImageDraw.Draw(sheet)
    for i,name in enumerate(group):
        im=Image.open(ASSETS/(name+'.webp')); x,y=i%4*300,i//4*300
        sheet.paste(ImageOps.contain(im.convert('RGB'),(285,258)),(x+7,y+30))
        draw.text((x+7,y+8),name,fill='#111')
    sheet.save(audit/f'curated-{start//16+1}.jpg')
print(f'Extracted {len(items)} individual images. No PDF pages or download generated.')
