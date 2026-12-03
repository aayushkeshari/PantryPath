from pathlib import Path
import re,html
ROOT=Path(__file__).resolve().parents[1]
D=ROOT/'dist/docs'
# Normalize report asset references so the Markdown is portable within docs/.
p=D/'project-report.md'
s=p.read_text().replace('](docs/','](')
p.write_text(s)
def inline(x):
    x=html.escape(x)
    x=re.sub(r'`([^`]+)`',r'<code>\1</code>',x)
    x=re.sub(r'\*\*([^*]+)\*\*',r'<strong>\1</strong>',x)
    x=re.sub(r'\*([^*]+)\*',r'<em>\1</em>',x)
    def link(m):
        label,url=m.groups();url=url if url.startswith(('http','#')) else 'docs/'+url
        return f'<a href="{url}">{label}</a>'
    return re.sub(r'\[([^\]]+)\]\(([^)]+)\)',link,x)
lines=s.splitlines();out=[];toc=[];i=0
while i<len(lines):
    l=lines[i]
    if not l.strip():i+=1;continue
    m=re.match(r'^(#{1,3}) (.+)',l)
    if m:
        level=len(m[1]);title=m[2];slug=re.sub('[^a-z0-9]+','-',title.lower()).strip('-')
        if title=='Data provenance and limitations':slug='data'
        if level==1:i+=1;continue
        out.append(f'<h{level} id="{slug}">{inline(title)}</h{level}>')
        if level==2:toc.append((slug,title))
        i+=1;continue
    m=re.match(r'!\[([^\]]*)\]\(([^)]+)\)',l)
    if m:
        alt,url=m.groups();out.append(f'<figure><a href="docs/{url}" target="_blank" rel="noopener"><img src="docs/{url}" alt="{html.escape(alt)}" loading="lazy"></a><figcaption>{html.escape(alt)}</figcaption></figure>');i+=1;continue
    if l.startswith('|'):
        table=[]
        while i<len(lines) and lines[i].startswith('|'):
            cells=[x.strip() for x in lines[i].strip('|').split('|')]
            if not all(re.match(r'^:?-+:?$',x) for x in cells):table.append(cells)
            i+=1
        out.append('<div class="doc-table"><table><thead><tr>'+''.join('<th scope="col">'+inline(x)+'</th>' for x in table[0])+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+inline(x)+'</td>' for x in row)+'</tr>' for row in table[1:])+'</tbody></table></div>');continue
    if re.match(r'^\d+\. ',l):
        items=[]
        while i<len(lines) and re.match(r'^\d+\. ',lines[i]):items.append('<li>'+inline(re.sub(r'^\d+\. ','',lines[i]))+'</li>');i+=1
        out.append('<ol>'+''.join(items)+'</ol>');continue
    para=[l];i+=1
    while i<len(lines) and lines[i].strip() and not lines[i].startswith(('#','|','![')):
        para.append(lines[i]);i+=1
    out.append('<p>'+inline(' '.join(para))+'</p>')
nav=''.join(f'<a href="#{slug}">{html.escape(title)}</a>' for slug,title in toc)
page='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PantryPath — Project documentation</title><meta name="description" content="Design, implementation, evaluation, screenshots, and demo for PantryPath, an individual UI project by Aayush Keshari."><link rel="icon" href="assets/favicon.svg"><link rel="stylesheet" href="docs/report.css"></head><body><a class="skip" href="#report">Skip to report</a><header class="doc-header"><a class="doc-brand" href="index.html"><img src="assets/favicon.svg" alt="">PantryPath.</a><nav aria-label="Documentation navigation"><a href="index.html">Open the prototype</a><a href="#demo">Watch demo</a><a class="download-link" href="docs/PantryPath-source.zip" download>Download source</a></nav></header><div class="doc-hero"><p class="kicker">UI PROJECT 3 · INDIVIDUAL PROJECT</p><h1>Good food.<br>A clearer next step.</h1><p>The design and development of PantryPath.<br>By Aayush Keshari, University of Cincinnati.</p><div class="doc-tags"><span>Food access</span><span>Interaction design</span><span>Student support</span></div></div><div class="doc-layout"><aside class="doc-toc"><p>IN THIS REPORT</p><a href="#demo">Demo & downloads</a>'''+nav+'''</aside><main id="report"><section id="demo" class="demo-panel"><p class="kicker">SEE THE JOURNEY</p><h2>From finding food to planning a visit.</h2><p>A three-minute captioned walkthrough using actual captures of the working interface. No audio; a complete transcript is available below.</p><video controls preload="metadata" poster="docs/screenshots/01-find.jpg" aria-label="PantryPath captioned demonstration"><source src="docs/demo.mp4" type="video/mp4"><track kind="captions" src="docs/demo.vtt" srclang="en" label="English"><p><a href="docs/demo.mp4">Download the demo video</a></p></video><div class="downloads"><a href="docs/demo.mp4" download>Demo video (.mp4)</a><a href="docs/demo-transcript.md" download>Transcript / narration script</a><a href="docs/project-report.md" download>Project report (.md)</a><a href="docs/usability-study.md" download>Participant study kit</a><a href="docs/PantryPath-source.zip" download>Source code (.zip)</a></div></section>'''+''.join(out)+'''<div class="end-panel"><h2>Try the complete journey.</h2><p>Explore the prototype, or download the source to run it locally.</p><a href="index.html">Open PantryPath</a></div></main></div><footer>PantryPath · Aayush Keshari · UI Project 3<br>Real resources with linked sources. Confirm current details with providers.</footer></body></html>'''
(ROOT/'dist/project.html').write_text(page)
print('Built project.html from project-report.md')
