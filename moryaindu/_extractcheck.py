import re
h = open(r"c:\Users\HP\Desktop\sujalweb\index.html", encoding="utf-8").read()
m = re.search(r"<script>(.*?)</script>", h, re.S)
open(r"c:\Users\HP\Desktop\sujalweb\_js.js", "w", encoding="utf-8").write(m.group(1))
print("extracted", len(m.group(1)))
