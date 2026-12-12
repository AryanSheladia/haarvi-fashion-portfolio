"""Extract and optimise Haarvi's own portfolio assets without modifying the source."""
from pathlib import Path
from pypdf import PdfReader, PdfWriter
from PIL import Image, ImageOps, ImageDraw
import subprocess
import json

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / 'Fashion 2.pdf'
ASSETS = ROOT / 'public' / 'assets'
ASSETS.mkdir(parents=True, exist_ok=True)
reader = PdfReader(SOURCE)
photos = {
    'haarvi': (2, 1),
    'melted-city-runway': (10, 1), 'melted-city-detail': (10, 2),
    'patiala-editorial': (16, 1), 'patiala-portrait': (16, 2),
    'colour-runway': (22, 1), 'colour-back': (22, 2),
    'britpop-guitar': (26, 1), 'britpop-standing': (26, 2), 'britpop-reclining': (26, 3),
    'biomaterial-bag': (27, 1), 'biomaterial-details': (30, 1),
    'sacred-corset': (31, 1), 'sacred-final': (36, 1),
}
for name, (page, index) in photos.items():
    im = reader.pages[page-1].images[index].image.copy()
    im = ImageOps.exif_transpose(im)
    if name == 'haarvi':
        w,h=im.size; im=im.crop((int(w*.20),int(h*.40),int(w*.76),int(h*.98)))
    elif name == 'biomaterial-bag':
        w,h=im.size; im=im.crop((int(w*.051),int(h*.211),int(w*.320),int(h*.595)))
    elif name == 'sacred-corset':
        im=im.crop((770,0,1420,960))
    for suffix, size in [('', 1500), ('-small', 640)]:
        out = im.copy()
        out.thumbnail((size, size), Image.Resampling.LANCZOS)
        out.save(ASSETS / (name + suffix + '.webp'), 'WEBP', quality=86, method=6)
    print(name, im.size)

boards = {
    'melted-research': 5, 'melted-moodboard': 6, 'melted-sketches': 7, 'melted-illustration': 9,
    'patiala-moodboard': 13, 'patiala-sketches': 14, 'patiala-illustration': 15,
    'colour-research': 18, 'colour-concept': 19, 'colour-sketches': 20, 'colour-illustration': 21,
    'britpop-moodboard': 25,
    'biomaterial-research': 28, 'biomaterial-experiments': 29,
    'sacred-research': 32, 'sacred-moodboard': 33, 'sacred-sketches': 34, 'sacred-illustration': 35,
}
for name, page in boards.items():
    tmp = ROOT / 'tmp' / 'pdfs' / name
    subprocess.run(['pdftoppm', '-f', str(page), '-l', str(page), '-scale-to', '1800', '-singlefile', '-png', str(SOURCE), str(tmp)], check=True, capture_output=True)
    im = Image.open(str(tmp) + '.png')
    im.save(ASSETS / (name + '.webp'), 'WEBP', quality=88, method=6)
    print(name, 'page', page)

# Keep text, links and vector art; downsample only the oversized embedded images.
writer = PdfWriter(clone_from=SOURCE)
seen = set()
for page in writer.pages:
    for asset in page.images:
        key = asset.indirect_reference.idnum if asset.indirect_reference else asset.name
        if key in seen:
            continue
        seen.add(key)
        im = asset.image.copy()
        im.thumbnail((1600,1600), Image.Resampling.LANCZOS)
        if im.mode == 'RGBA':
            bg=Image.new('RGBA',im.size,'white'); bg.alpha_composite(im); im=bg.convert('RGB')
        else:
            im=im.convert('RGB')
        im.info.clear()
        asset.replace(im, quality=80)
writer.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
writer.write(ASSETS / 'haarvi-patel-portfolio.pdf')
print('Web PDF bytes:', (ASSETS / 'haarvi-patel-portfolio.pdf').stat().st_size)
metadata={p.stem: {'width':Image.open(p).width, 'height':Image.open(p).height} for p in ASSETS.glob('*.webp')}
(ASSETS/'image-meta.json').write_text(json.dumps(metadata))

thumbs = [(name, Image.open(ASSETS / (name+'.webp'))) for name in photos]
sheet = Image.new('RGB', (1200, ((len(thumbs)+4)//5)*290), '#eee')
draw = ImageDraw.Draw(sheet)
for i, (name, im) in enumerate(thumbs):
    x, y = (i%5)*240, (i//5)*290
    if im.mode == 'RGBA':
        bg = Image.new('RGBA', im.size, '#e7d8d6')
        bg.alpha_composite(im)
        im = bg.convert('RGB')
    sheet.paste(ImageOps.contain(im, (230, 250)), (x, y+28))
    draw.text((x+3, y+6), name, fill='#222')
sheet.save(ROOT / 'tmp' / 'pdfs' / 'assets-contact.jpg')
