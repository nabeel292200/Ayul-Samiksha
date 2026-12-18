# Cuts the Parmatma idol out of custom/IMG_0012-clean.jpg for the hero section.
# Usage: python make-parmatma.py  -> writes custom/parmatma.webp
from PIL import Image
import numpy as np, cv2
im = cv2.imread('custom/IMG_0012-clean.jpg')
h, w = im.shape[:2]
k = w / 1394
# right and left outline of the idol, traced by hand (pixels at 1394 wide)
pts = [(560,738),(620,726),(735,726),(795,738),(815,800),(815,880),(800,945),(826,960),(828,1000),(818,1085),
       (880,1080),(930,1125),(958,1190),(962,1365),(1000,1385),(1008,1430),(985,1478),(1045,1480),(1082,1510),(1082,1570),(1045,1598),
       (740,1600),(715,1632),(632,1632),(605,1600),(310,1598),(268,1570),(268,1510),(300,1480),(360,1476),(340,1430),(348,1385),(385,1365),
       (386,1190),(412,1125),(465,1080),(538,1085),(532,1000),(536,960),(555,945),(538,880),(538,800)]
poly = (np.array(pts) * k).astype(np.int32)
solid = np.zeros((h, w), np.uint8); cv2.fillPoly(solid, [poly], 255)
r = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2*int(n*k)+1,)*2)
inner, outer = cv2.erode(solid, r(14)), cv2.dilate(solid, r(7))
mask = np.full((h, w), cv2.GC_BGD, np.uint8)
mask[outer > 0] = cv2.GC_PR_BGD; mask[solid > 0] = cv2.GC_PR_FGD; mask[inner > 0] = cv2.GC_FGD
cv2.grabCut(im, mask, None, np.zeros((1,65)), np.zeros((1,65)), 4, cv2.GC_INIT_WITH_MASK)
a = np.where((mask == 1) | (mask == 3), 255, 0).astype(np.uint8)
a = cv2.morphologyEx(cv2.morphologyEx(a, cv2.MORPH_CLOSE, r(9)), cv2.MORPH_OPEN, r(7))
a = cv2.GaussianBlur(cv2.erode(a, r(1)), (0, 0), 2.2 * k)
rgb = cv2.cvtColor(im, cv2.COLOR_BGR2RGB)
out = Image.fromarray(np.dstack([rgb, a]))
out = out.crop(out.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox())
out.thumbnail((900, 1100), Image.LANCZOS)
out.save('custom/parmatma.webp', quality=90)
print(out.size)
