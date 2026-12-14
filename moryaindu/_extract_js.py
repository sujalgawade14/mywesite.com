import re
html = open(r"c:\Users\HP\Desktop\sujalweb\index.html", encoding="utf-8").read()
# Extract the last inline script (the main IIFE)
m = re.search(r"<script>(.*?)</script>", html, re.S)
open(r"c:\Users\HP\Desktop\sujalweb\_check.js", "w", encoding="utf-8").write(m.group(1))
print("script_extracted", len(m.group(1)))
# simple block-tag balance for the categories section
for tag in ["section","div","article","figure","dl","button","ul","li","form"]:
    o = len(re.findall(r"<%s[ >]" % tag, html))
    c = len(re.findall(r"</%s>" % tag, html))
    print(tag, o, c, "OK" if o==c else "MISMATCH")
