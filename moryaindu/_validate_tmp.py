import html.parser

class V(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.errs = []
        self.void = {'meta','link','br','hr','img','input','circle','path','rect','line','for','use','source','iframe'}
    def handle_starttag(self, t, a):
        if t not in self.void:
            self.stack.append((t, self.getpos()))
    def handle_startendtag(self, t, a):
        pass
    def handle_endtag(self, t):
        if t in self.void:
            return
        if self.stack and self.stack[-1][0] == t:
            self.stack.pop()
        else:
            self.errs.append(('mismatch', t, self.getpos()))

src = open('index.html', encoding='utf-8').read()
v = V()
v.feed(src)
bad = [x for x in v.stack if x[0] not in ('html','body','svg')]
print('UNCLOSED:', bad)
print('ERRORS:', v.errs)
print('OK' if not bad and not v.errs else 'ISSUES FOUND')