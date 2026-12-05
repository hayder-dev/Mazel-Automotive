"""Maakt WebP-versies van alle JPG-foto's in public/images (groot 1600px en klein 800px).
Slaat foto's over waarvan de WebP-versies al bestaan. Wordt bij elke build aangeroepen.
Een vervangen foto krijgt via de beheerpagina altijd een nieuwe bestandsnaam."""
import os, sys
from PIL import Image, ImageOps

root = os.path.join(os.path.dirname(__file__), '..', 'public', 'images')
nieuw = 0
for map_, _, bestanden in os.walk(root):
    for b in bestanden:
        if not b.lower().endswith(('.jpg', '.jpeg')):
            continue
        bron = os.path.join(map_, b)
        stam = os.path.splitext(bron)[0]
        doelen = [(stam + '.webp', 1600, 78), (stam + '-800.webp', 800, 74)]
        if all(os.path.exists(d) for d, _, _ in doelen):
            continue
        im = ImageOps.exif_transpose(Image.open(bron)).convert('RGB')
        for doel, breed, q in doelen:
            kopie = im.copy()
            kopie.thumbnail((breed, breed * 2), Image.LANCZOS)
            kopie.save(doel, 'WEBP', quality=q, method=6)
        nieuw += 1
print(f'webp: {nieuw} nieuwe foto’s omgezet')
