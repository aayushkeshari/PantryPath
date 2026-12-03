from pathlib import Path
import html
D=Path(__file__).resolve().parents[1]/'dist/docs'
def text(x,y,t,size=20,color='#46544a',weight=400):return f'<text x="{x}" y="{y}" font-family="Arial,sans-serif" font-size="{size}" fill="{color}" font-weight="{weight}">{html.escape(t)}</text>'
def box(x,y,w,h,fill='#fff',stroke='#a6b1a9',rx=9):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}"/>'
def line(x,y,w):return f'<path d="M{x} {y}h{w}" stroke="#b5c0b7" stroke-width="5" stroke-linecap="round"/>'
def svg(body):return '<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="650" viewBox="0 0 1400 650"><rect width="1400" height="650" fill="#f5f7f3"/>'+body+'</svg>'
b=text(35,46,'Exploring three ways to find food support',30,'#244531',600)+text(35,79,'Concept sketches documented alongside implementation. No participant research implied.',18)
for x,title in [(35,'Map-first'),(490,'Guided questions'),(945,'Search + resource cards')]:b+=box(x,110,420,430)+text(x+20,148,title,24,'#244531',600)
b+=box(55,178,380,260,'#eef1ec')
for x,y,w in [(70,210,345),(65,290,350),(70,370,340)]:b+=line(x,y,w)
for x in [130,230,340]:b+=f'<path d="M{x} 180v255" stroke="#d1d9d0" stroke-width="13"/>'
for x,y in [(140,240),(270,330),(360,265)]:b+=f'<circle cx="{x}" cy="{y}" r="14" fill="#667d69" stroke="white" stroke-width="4"/>'
b+=box(70,460,345,51)+text(87,492,'Open a marker for requirements',18)
b+=text(515,205,'What kind of help do you need?',20)+box(515,231,365,54,'#eef2e9')+text(533,265,'Groceries',20)+box(515,300,365,54)+text(533,334,'A prepared meal',20)+box(515,369,365,54)+text(533,403,'Fresh produce',20)+box(735,459,145,51,'#e0e8d9')+text(774,491,'Continue',18)
b+=box(966,176,377,48)+text(981,207,'Search neighborhood or food',18)+box(966,236,110,35,'#e4eddb')+text(978,260,'No ID',16)+box(1086,236,130,35,'#e4eddb')+text(1097,260,'Step-free',16)
for x in [966,1161]:
 b+=box(x,290,181,218)+box(x+10,301,161,55,'#e9eee3')+line(x+16,383,145)+line(x+16,410,115)+text(x+15,447,'Hours + access',16)+box(x+13,464,151,30,'#e4eddc')+text(x+40,485,'View details',15)
b+=text(35,581,'Good geographic overview.',19)+text(35,611,'More tapping to discover constraints.',18)+text(490,581,'Helpful for a first visit.',19)+text(490,611,'Harder to compare or revise answers.',18)+text(945,581,'SELECTED',19,'#245b3e',700)+text(945,611,'Visible choices and quick comparisons.',18)
(D/'design-alternatives.svg').write_text(svg(b))
b=text(35,46,'From discovery to a practical visit plan',30,'#244531',600)+text(35,79,'Structural wireframes for the implemented journey.',18)
for x,title in [(35,'Find food'),(490,'Review a resource'),(945,'My visit')]:b+=box(x,110,420,480)+text(x+20,149,title,25,'#244531',600)
b+=box(55,175,380,61,'#e5eddf')+text(73,213,'Good food. One less worry.',21)+box(55,251,380,45)+text(71,280,'Search + service type',18)+box(55,309,380,39,'#f0f4eb')+text(70,335,'Time · distance · access filters',18)
for x in [55,252]:b+=box(x,366,183,202)+box(x+11,377,161,52,'#edf1e7')+line(x+14,452,150)+text(x+14,482,'Hours + documents',16)+box(x+12,516,158,37,'#e3ecdc')+text(x+38,541,'View details',16)
b+=box(509,176,381,82,'#e4eddc')+text(528,209,'Clifton Community Pantry',22)+text(528,239,'Location · distance · free support',17)+text(514,298,'Who can visit',20,'#244531',600)+line(515,323,350)+text(514,366,'What to bring',20,'#244531',600)+line(515,391,320)+text(514,432,'Weekly hours + accessibility',20,'#244531',600)+line(515,458,350)+box(514,504,172,49,'#245b3e')+text(547,536,'Plan a visit',18,'white')+box(700,504,171,49)+text(730,536,'Save place',18)
b+=text(966,192,'Thursday · 1 pm',21)+text(966,225,'Personal plan, not a reservation',17)+text(966,272,'Before you go',21,'#244531',600)+box(966,289,375,7,'#e0e9d7',stroke='none',rx=3)+box(966,289,94,7,'#708f5f',stroke='none',rx=3)
for y,t in [(331,'Check current hours'),(379,'Bring a reusable bag'),(427,'Pack a water bottle')]:b+=box(967,y-17,20,20,rx=3)+text(1000,y,t,19)
b+=box(966,454,375,43)+text(980,482,'Add checklist item',18)+box(966,519,117,41,'#e3ecdc')+text(984,547,'Edit plan',16)+box(1093,519,116,41)+text(1111,547,'Calendar',16)+box(1219,519,121,41)+text(1249,547,'Print',16)
b+=text(35,628,'Recognition and filtering',18)+text(490,628,'Progressive disclosure and clear expectations',18)+text(945,628,'Feedback, persistence, and user control',18)
(D/'wireframes.svg').write_text(svg(b))
print('Created two design-diagram SVGs')
