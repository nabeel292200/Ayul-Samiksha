# Shrinks oversized gallery photos: full-size ones use 10-12 MB of phone memory each once decoded.
# Usage: python shrink-photos.py  -> rewrites custom/couple-*.webp wider than 900px (originals are in git history)
import glob
from PIL import Image
for f in sorted(glob.glob('custom/couple-*.webp')):
    im = Image.open(f); im.load()
    if im.width > 900:
        im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS).save(f, quality=86, method=6)
        print(f, im.size, '-> 900 wide')
