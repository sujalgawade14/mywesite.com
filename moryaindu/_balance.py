import re
html = open(r"c:\Users\HP\Desktop\sujalweb\index.html", encoding="utf-8").read()

# 1) Categories section region balance
start = html.index('<!-- ============ PRODUCT CATEGORIES')
end = html.index('<!-- ============ CTA BAND')
seg = html[start:end]
print("CATEGORIES REGION:")
for tag in ["section","div","article","dl","dt","dd","button","img"]:
    o = len(re.findall(r"<%s[ >]" % tag, seg))
    c = len(re.findall(r"</%s>" % tag, seg))
    print(" ", tag, o, c, "OK" if o==c else "MISMATCH")

# 2) find extraneous </ul> and </div> positions (pre-existing areas)
print("UL opens:", [m.start() for m in re.finditer(r"<ul", html)])
print("UL closes:", [m.start() for m in re.finditer(r"</ul>", html)])
lines = html.split("\n")
# locate a region before categories (hero/about/products) with div imbalance
pre = html[:start]
for tag in ["div","ul","section"]:
    o = len(re.findall(r"<%s[ >]" % tag, pre))
    c = len(re.findall(r"</%s>" % tag, pre))
    print("PRE(before categories)", tag, o, c, "OK" if o==c else "MISMATCH")
post = html[end:]
for tag in ["div","ul","section"]:
    o = len(re.findall(r"<%s[ >]" % tag, post))
    c = len(re.findall(r"</%s>" % tag, post))
    print("POST(after categories)", tag, o, c, "OK" if o==c else "MISMATCH")
