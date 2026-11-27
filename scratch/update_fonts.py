import glob

font_links = (
    '  <link rel="preconnect" href="https://fonts.googleapis.com">\n'
    '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
    '  <link href="https://fonts.googleapis.com/css2?family=Agrave+Pro:wght@100..700&display=swap" rel="stylesheet">\n'
)

for fn in sorted(glob.glob('d:/Product website/*.html')):
    with open(fn, 'r', encoding='utf-8') as f:
        text = f.read()
    if 'Agrave+Pro' in text:
        print('Already present:', fn)
        continue
    target = '  <link rel="stylesheet" href="css/style.css">'
    if target in text:
        new_text = text.replace(target, font_links + target, 1)
        with open(fn, 'w', encoding='utf-8') as f:
            f.write(new_text)
        print('Updated:', fn)
    else:
        print('Target not found in:', fn)
