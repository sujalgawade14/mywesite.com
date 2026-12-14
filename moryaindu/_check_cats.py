import re, os
h = open(r"c:\Users\HP\Desktop\sujalweb\index.html", encoding="utf-8").read()
names = re.findall(r'<h3 class="cat-name">([^<]+)</h3>', h)
expected = ['Hem-Luk Rivets','Tri-Luk Rivets','Inter-Luk Rivets','Mono-Luk Rivets',
'Multigrip Rivets-A','Multigrip Rivets-B','Multigrip Rivets-G','Unigrip Rivets',
'Closed End Rivets','Peel Rivets','Stainless Steel Rivets','Steel Rivets',
'Alu. Rivets','All Alu. Rivets','Copper Rivets','Grooved Rivets','Hem-Luk Rivets-A','Rivet Tool']
print("CATEGORY_COUNT", len(names))
print("ORDER_OK", names == expected)
if names != expected:
    print("GOT", names)
imgs = set(re.findall(r'<img src="(assets/images/[^"]+)"', h))
base = r"c:\Users\HP\Desktop\sujalweb"
missing = [i for i in imgs if not os.path.exists(os.path.join(base, i.replace("/", os.sep)))]
print("LOCAL_IMGS", len(imgs), "MISSING", missing)
print("GALLERY_LEFT", ("gallery-grid" in h) or ("g-item" in h) or ('id="gallery"' in h))
print("CARDS_OPEN", h.count("<article"), "CARDS_CLOSE", h.count("</article>"))
print("TOGGLE_BTNS", h.count('class="cat-toggle"'))
# count all img tags and check local ones referenced exist
all_srcs = set(re.findall(r'<img[^>]+src="([^"]+)"', h))
print("ALL_IMG_SRC_COUNT", len(all_srcs))
