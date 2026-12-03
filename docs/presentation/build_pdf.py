from pathlib import Path
import json
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader
from PIL import Image

WORK=Path(__file__).resolve().parent
LAYOUT=WORK/'slides'
OUT=WORK
OUT.mkdir(parents=True,exist_ok=True)
PDF=OUT/'Petal-Nicholas-Nguyen-nn8524.pdf'
import reportlab
font=Path('C:/Windows/Fonts/arial.ttf')
if not font.exists():
    font=Path(reportlab.__file__).resolve().parent/'fonts/Vera.ttf'
pdfmetrics.registerFont(TTFont('PetalSearch',str(font)))
links=json.loads((WORK/'links.json').read_text(encoding='utf-8'))
c=canvas.Canvas(str(PDF),pagesize=(960,540),pageCompression=1)
c.setTitle('Petal - final project')
c.setAuthor('Nicholas Nguyen (nn8524)')
c.setSubject('Solo project: bouquet builder, digital cards and 3D print preparation')
page_stats=[]
for i in range(6):
    png=LAYOUT/f'slide-{i+1}.png'
    assert Image.open(png).size==(2560,1440),(png,Image.open(png).size)
    layout=json.loads((LAYOUT/f'slide-{i+1}.layout.json').read_text(encoding='utf-8'))
    c.drawImage(str(png),0,0,width=960,height=540)
    title=next(x['text'] for x in layout['elements'] if x.get('name')=='title')
    c.bookmarkPage(f'slide-{i+1}')
    c.addOutlineEntry(title.replace('\n',' '),f'slide-{i+1}',level=0)
    # Keep text searchable while the image preserves the reviewed slide rendering exactly.
    for e in layout['elements']:
        if not e.get('text'):
            continue
        p=e['position'];size=e.get('style',{}).get('fontSize',24)*.75
        t=c.beginText(p['left']*.75,540-p['top']*.75-size)
        t.setFont('PetalSearch',size)
        t.setLeading(size*1.2)
        t.setTextRenderMode(3)
        for para in e['text'].split('\n'):
            words=para.split();line=''
            for word in words:
                candidate=(line+' '+word).strip()
                if line and pdfmetrics.stringWidth(candidate,'PetalSearch',size)>p['width']*.75:
                    t.textLine(line);line=word
                else:
                    line=candidate
            t.textLine(line)
        c.drawText(t)
    for link in links[i]['links']:
        p=link['position'];x=p['left']*.75;y=540-(p['top']+p['height'])*.75
        c.linkURL(link['hyperlink']['uri'],(x,y,x+p['width']*.75,y+p['height']*.75),relative=0,thickness=0)
    page_stats.append({'page':i+1,'title':title,'links':len(links[i]['links'])})
    c.showPage()
c.save()
r=PdfReader(str(PDF))
assert len(r.pages)==6
text='\n'.join(p.extract_text() for p in r.pages)
for expected in ['Nicholas Nguyen','nn8524','Tech stack','73faa78','Loose stems instead of pegged inserts','An upper-wall collision','custom flowers','97.4','eight designed flowers','Parsing experiment','Maintainer approval']:
    assert expected in text,expected
assert sum(len(p.get('/Annots',[])) for p in r.pages)==sum(len(p['links']) for p in links)
result={'pdf':PDF.name,'bytes':PDF.stat().st_size,'pages':len(r.pages),'links':sum(len(p.get('/Annots',[])) for p in r.pages),'slides':page_stats}
(WORK/'pdf-verification.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
print(json.dumps(result,indent=2))
