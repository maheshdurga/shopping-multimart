with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

for cat in ['travel', 'sports', 'shoe', 'jewelry', 'health', 'food', 'fitness']:
    old = f'href="shop.html?category={cat}" class="category-strip-item"'
    new = f'href="#top-categories-section" data-strip-category="{cat}" class="category-strip-item"'
    html = html.replace(old, new)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print('Updated category-strip-item links:', html.count('data-strip-category='))
