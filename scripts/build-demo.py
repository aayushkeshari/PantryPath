from pathlib import Path
import subprocess,textwrap,tempfile,os
ROOT=Path(__file__).resolve().parents[1]
D=ROOT/'dist/docs';tmp=Path(tempfile.mkdtemp(prefix='pantrypath-video-'))
scenes=[
('01-find.jpg','A clearer next step',
 'PantryPath helps college students explore food support near UC and prepare for a visit, without creating an account.',
 'The problem is food insecurity. The interface addresses one part of it: finding a suitable resource and understanding the next step.'),
('02-filters.jpg','Find support that fits',
 'Choose groceries, then combine no-ID, step-free, and distance filters. The list updates immediately and shows how many options match.',
 'Here, two sample resources are within one mile of UC. You can also filter by weekday and arrival time, or reset everything.'),
('03-compare.jpg','Make the differences visible',
 'Select two or three resources to compare them. Consistent rows put distance, documents, access, and opening hours side by side.',
 'This reduces the need to remember details across screens. The comparison uses labeled table headers and can scroll on a small screen.'),
('04-details.jpg','Know what to expect',
 'The detail view explains who can visit, what to bring, the food offered, and the arrival process. Weekly hours stay nearby.',
 'Sample update dates illustrate information freshness. The listing is clearly fictional, and official assistance links are kept separate from the examples.'),
('05-plan.jpg','Make a personal visit plan',
 'Choose a future date and arrival time. PantryPath suggests the next opening and prepares a checklist from the resource requirements.',
 'The form makes the limit clear: this is a personal plan. It does not reserve food, book an appointment, or contact a provider.'),
('06-validation.jpg','Prevent an unsuccessful visit',
 'Trying to arrive at eleven at night produces an opening-hours error. The message tells you the available interval so you can correct it.',
 'Past dates, impossible dates, and duplicate plans are also rejected. These checks help make feedback specific and recovery straightforward.'),
('07-checklist.jpg','Prepare at your own pace',
 'My visits holds the saved plan and checklist. Add a water bottle, check off a task, and see the completion indicator update.',
 'The plan, notes, and checked items remain after reloading. You can edit the time, print the plan, export a calendar event, or undo removal.'),
('08-saved.jpg','Keep useful options close',
 'The heart control creates a shortlist in Saved places. The same card structure makes a saved resource easy to recognize and reopen.',
 'Saved places and visit plans stay in this browser. No registration is required, and a removal can be undone immediately.'),
('09-help.jpg','Set honest expectations',
 'The guide explains the journey and links to official UC Bearcats Pantry and Freestore Foodbank websites for real food assistance.',
 'All directory records are sample data. Issue notes are saved locally, not sent. Users can export or clear their local information.'),
('10-mobile.jpg','Designed for a smaller screen',
 'At a 390-pixel viewport, the layout becomes a single column. All four main tabs remain visible, with labeled controls and clear focus styles.',
 'The first mobile check revealed hidden navigation tabs. Revising the navigation removed that barrier without changing the core journey.'),
('11-mobile-plan.jpg','A checklist that travels with you',
 'The mobile visit screen keeps the date, preparation steps, and progress together. Labels communicate completion as well as the green progress bar.',
 'The prototype includes keyboard dialog controls and reduced-motion styling. Broader assistive-technology and physical-device testing remain future work.'),
('01-find.jpg','What the project demonstrates',
 'Eighteen automated logic tests passed, and the main journey was exercised in the browser. These are development checks, not participant research.',
 'The project report includes screenshots, design alternatives, AI disclosure, and a blank study kit. Real classmates are still needed to evaluate usability.')]
font=os.environ.get('PANTRYPATH_FONT_REGULAR','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf');bold=os.environ.get('PANTRYPATH_FONT_BOLD','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
vtt=['WEBVTT',''];trans=['# PantryPath — demo transcript and narration script','','Duration: 3 minutes. The delivered MP4 uses actual browser captures and burned-in captions. It has no audio. These paragraphs may be read for a student-recorded narration.','','The video is a guided capture-based walkthrough, not a continuous real-time screen recording.','']
def stamp(t):return f'{int(t//3600):02d}:{int(t//60)%60:02d}:{int(t)%60:02d}.{int(t%1*1000):03d}'
for n,(img,title,a,b) in enumerate(scenes):
    titlefile=tmp/f'title{n}.txt';titlefile.write_text(title)
    af=tmp/f'a{n}.txt';bf=tmp/f'b{n}.txt'
    af.write_text('\n'.join(textwrap.wrap(a,87)));bf.write_text('\n'.join(textwrap.wrap(b,87)))
    vf=f"scale=1320:810:force_original_aspect_ratio=decrease,pad=1440:1080:(ow-iw)/2:95:color=0xf6f8f2,drawbox=x=0:y=0:w=iw:h=78:color=0x244531:t=fill,drawbox=x=0:y=925:w=iw:h=155:color=0x244531:t=fill,drawtext=fontfile={bold}:textfile={titlefile}:fontsize=31:fontcolor=white:x=58:y=24,drawtext=fontfile={font}:text='PantryPath  |  UI Project 3':fontsize=19:fontcolor=0xd4e5c8:x=w-tw-45:y=31,drawtext=fontfile={font}:textfile={af}:fontsize=27:line_spacing=10:fontcolor=white:x=(w-tw)/2:y=958:enable='lt(t,7.5)',drawtext=fontfile={font}:textfile={bf}:fontsize=27:line_spacing=10:fontcolor=white:x=(w-tw)/2:y=958:enable='gte(t,7.5)'"
    subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-framerate','10','-i',str(D/'screenshots'/img),'-vf',vf,'-t','15','-r','10','-an','-c:v','libx264','-threads','2','-preset','veryfast','-crf','24','-pix_fmt','yuv420p',str(tmp/f'{n:02d}.mp4')],check=True)
    for j,caption in enumerate([a,b]):vtt.extend([str(n*2+j+1),stamp(n*15+j*7.5)+' --> '+stamp(n*15+(j+1)*7.5),caption,''])
    trans.extend([f'## {n*15//60:02d}:{n*15%60:02d} — {title}', '',a,'',b,''])
    print(f'Encoded scene {n+1} / {len(scenes)}',flush=True)
concat=tmp/'concat.txt';concat.write_text(''.join(f"file '{tmp/f'{n:02d}.mp4'}'\n" for n in range(len(scenes))))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(concat),'-c','copy','-movflags','+faststart',str(D/'demo.mp4')],check=True)
(D/'demo.vtt').write_text('\n'.join(vtt));(D/'demo-transcript.md').write_text('\n'.join(trans))
print('Completed 180-second captioned demo',flush=True)
