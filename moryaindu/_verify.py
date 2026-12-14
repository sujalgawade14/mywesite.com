import os, sys
from PIL import Image
d = r"c:\Users\HP\Desktop\sujalweb\images"
fs = ["prod_pop-rivet.png","prod_hex-bolt.png","prod_plain-washer.png","prod_brass-inserts.png",
      "prod_copper-washer.png","prod_hem-lock-rivet.png","prod_furniture-d-nut.png","prod_trim-hex-sems-screw.png"]
for f in fs:
    im = Image.open(os.path.join(d,f)).convert("RGB")
    im.thumbnail((64,64))
    px = list(im.getdata())
    n = len(px)
    avg = tuple(sum(c[i] for c in px)//n for i in range(3))
    mx = tuple(max(c[i] for c in px) for i in range(3))
    mn = tuple(min(c[i] for c in px) for i in range(3))
    spread = sum(mx[i]-mn[i] for i in range(3))
    print(f, "avg", avg, "contrast", spread)