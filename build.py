from pathlib import Path
import json
import pypdfium2 as pdf

root = Path(__file__).resolve().parent
data = []
for i, path in enumerate(sorted((root/'ppt').glob('*.pdf'))):
    doc = pdf.PdfDocument(path)
    folder = root/'slides'/str(i)
    folder.mkdir(parents=True, exist_ok=True)
    pages = []
    for n, page in enumerate(doc, 1):
        pages.append(page.get_textpage().get_text_bounded().splitlines())
        target = folder/f'{n}.webp'
        page.render(scale=1720/page.get_width()).to_pil().convert('RGB').save(target,quality=87,method=2)
        page.close()
    data.append(dict(file=path.name,pages=pages))
    print(path,len(pages),flush=True)
(root/'data.js').write_text('const decks='+json.dumps(data,ensure_ascii=False))
