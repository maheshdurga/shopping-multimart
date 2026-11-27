from html.parser import HTMLParser

class TagChecker(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.errors = []
        self.VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
    def handle_starttag(self, tag, attrs):
        if tag not in self.VOID:
            self.stack.append(tag)
    def handle_endtag(self, tag):
        if tag in self.VOID:
            return
        if self.stack and self.stack[-1] == tag:
            self.stack.pop()
        else:
            top = self.stack[-1] if self.stack else "empty"
            self.errors.append("Unexpected close: </" + tag + ">, stack top=" + top)

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

checker = TagChecker()
checker.feed(content)
if checker.errors:
    for e in checker.errors[:10]:
        print("ERROR:", e)
elif checker.stack:
    print("Unclosed tags:", checker.stack[-5:])
else:
    print("All tags balanced OK")
print("index.html total lines:", content.count('\n'))
