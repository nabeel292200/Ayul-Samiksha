# Builds the hero image shown after the gate opens (replaces the palace cut-out).
# Usage: python make-hero.py  -> writes custom/hero-1734.webp and custom/hero-1000.webp
from PIL import Image
import numpy as np
im = Image.open('custom/hero-photo.png').convert('RGB')
W, H = im.size
ar = 1734 / 899
im = im.crop((0, H - int(W / ar), W, H))                  # keep the temples, trim empty sky on top
im = im.resize((1734, 899), Image.LANCZOS)
h, w = 899, 1734
y = np.linspace(0, 1, h)[:, None]; x = np.linspace(0, 1, w)[None, :]
top = np.clip(y / 0.38, 0, 1) ** 1.6                        # sky fades into the page background
side = np.clip(np.minimum(x, 1 - x) / 0.05, 0, 1)           # soft left/right edges
a = (top * side * 255).astype('uint8')
out = im.convert('RGBA'); out.putalpha(Image.fromarray(a))
out.save('custom/hero-1734.webp', quality=88)
out.resize((1000, 518), Image.LANCZOS).save('custom/hero-1000.webp', quality=88)
