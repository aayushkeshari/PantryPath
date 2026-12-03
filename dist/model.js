export function localClock(date=new Date()) {
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date).map(x=>[x.type,x.value]));
  const day=`${p.year}-${p.month}-${p.day}`;
  return {date:day,time:`${p.hour}:${p.minute}`,day:new Date(`${day}T12:00:00Z`).getUTCDay()};
}
export function hoursFor(r,day){return r.schedule[Number(day)]||[];}
export function openAt(r,day,time){return hoursFor(r,day).some(([a,b])=>time>=a&&time<b);}
export function timeLabel(t){const[h,m]=t.split(':').map(Number);return `${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h>=12?'pm':'am'}`;}
export function hoursLabel(r,day){const h=hoursFor(r,day);return h.length?h.map(([a,b])=>`${timeLabel(a)}–${timeLabel(b)}`).join(' · '):'Closed';}
export function filterResources(all,f,clock=localClock()) {
  let rows=all.filter(r=>(!f.q||`${r.name} ${r.area} ${r.type} ${r.foods.join(' ')}`.toLowerCase().includes(f.q.toLowerCase().trim()))&&(!f.type||r.type===f.type)&&(!f.distance||r.distance<=Number(f.distance))&&(!f.noId||!r.idRequired)&&(!f.stepFree||r.stepFree)&&(!f.vegetarian||r.vegetarian)&&(!f.openNow||openAt(r,clock.day,clock.time))&&(f.day===''||f.day===undefined|| (f.time?openAt(r,Number(f.day),f.time):hoursFor(r,Number(f.day)).length>0)));
  return rows.sort(f.sort==='name'?(a,b)=>a.name.localeCompare(b.name):(a,b)=>a.distance-b.distance);
}
export function nextVisit(r,clock=localClock()) {
 for(let i=0;i<32;i++){const d=new Date(`${clock.date}T12:00:00Z`);d.setUTCDate(d.getUTCDate()+i);const date=d.toISOString().slice(0,10);for(const [a,b]of hoursFor(r,d.getUTCDay())){let time=a;if(i===0&&time<=clock.time){const m=Number(clock.time.slice(0,2))*60+Number(clock.time.slice(3))+30;time=`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;}if(time<b)return{date,time};}}
 return {date:clock.date,time:'12:00'};
}
export function validateVisit(r,date,time,clock=localClock()) {
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return 'Choose a valid date and time.';
 const d=new Date(`${date}T12:00:00Z`);if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==date)return 'Choose a valid date.';
 if(date<clock.date||(date===clock.date&&time<=clock.time))return 'Choose a date and time in the future.';
 if(!openAt(r,d.getUTCDay(),time))return `This resource is closed at that time. ${hoursLabel(r,d.getUTCDay())==='Closed'?'Choose another day.':'Hours that day: '+hoursLabel(r,d.getUTCDay())+'.'}`;
 return '';
}
export function normalizeStore(raw,ids){
 const valid=new Set(ids);let x;try{x=JSON.parse(raw||'{}');}catch{return {saved:[],plans:[],reports:[]};}
 if(!x||typeof x!=='object')x={};
 return {saved:Array.isArray(x.saved)?[...new Set(x.saved.filter(id=>valid.has(id)))]:[],plans:Array.isArray(x.plans)?x.plans.filter(p=>p&&valid.has(p.resourceId)&&typeof p.id==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(p.date)&&/^\d{2}:\d{2}$/.test(p.time)&&Array.isArray(p.items)).map(p=>({...p,notes:typeof p.notes==='string'?p.notes:'',items:p.items.filter(i=>i&&typeof i.text==='string').map(i=>({text:i.text,done:!!i.done}))})):[],reports:Array.isArray(x.reports)?x.reports.filter(r=>r&&valid.has(r.resourceId)&&typeof r.note==='string'):[]};
}
export function calendarText(r,p){const esc=s=>s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');const dt=p.date.replaceAll('-','')+'T'+p.time.replace(':','')+'00';return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//PantryPath//Visit planner//EN','BEGIN:VEVENT',`UID:${p.id}@pantrypath.local`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}`,`DTSTART;TZID=America/New_York:${dt}`,`SUMMARY:${esc('Practice visit: '+r.name)}`,`DESCRIPTION:${esc('Class prototype: fictional resource. Personal plan only; no appointment or food reservation.\n'+p.items.map(i=>'• '+i.text).join('\n'))}`,'END:VEVENT','END:VCALENDAR',''].join('\r\n');}
