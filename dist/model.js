export function localClock(date=new Date()) {
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date).map(x=>[x.type,x.value]));
 const day=`${p.year}-${p.month}-${p.day}`;
 return {date:day,time:`${p.hour}:${p.minute}`,day:new Date(`${day}T12:00:00Z`).getUTCDay()};
}
function parsedDate(date){if(!/^\d{4}-\d{2}-\d{2}$/.test(date||''))return null;const d=new Date(`${date}T12:00:00Z`);return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===date?d:null;}
function recurrenceMatches(rule,d){const day=d.getUTCDate(),last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();return rule.day===d.getUTCDay()&&(!rule.months||rule.months.includes(d.getUTCMonth()+1))&&rule.nth.some(n=>n===-1?day+7>last:Math.ceil(day/7)===n);}
export function hoursFor(r,day){return r.schedule==null?null:(r.schedule[Number(day)]||[]);}
export function hoursOnDate(r,date){
 const d=parsedDate(date);if(!d)return null;
 if((r.closureRanges||[]).some(x=>date>=x.from&&date<=x.to))return [];
 if(Object.hasOwn(r.exceptions||{},date))return r.exceptions[date];
 if(r.scheduleExpires&&date>r.scheduleExpires)return null;
 if(r.schedule==null)return null;
 if((r.closedRecurrences||[]).some(x=>recurrenceMatches(x,d)))return [];
 let hours=[...(r.schedule[d.getUTCDay()]||[]),...(r.recurrences||[]).filter(x=>recurrenceMatches(x,d)).flatMap(x=>x.hours)].map(x=>[...x]);
 if(r.seasonalCutoff?.months.includes(d.getUTCMonth()+1))hours=hours.map(([a,b])=>{const m=Number(b.slice(0,2))*60+Number(b.slice(3))-r.seasonalCutoff.minutes;return [a,`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`];});
 return hours.sort((a,b)=>a[0].localeCompare(b[0]));
}
export function openAt(r,day,time,date){const hours=date?hoursOnDate(r,date):hoursFor(r,day);return !!hours?.some(([a,b])=>time>=a&&time<b);}
export function timeLabel(t){const[h,m]=t.split(':').map(Number);return `${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h>=12?'pm':'am'}`;}
export function hoursLabel(r,day,date){const hours=date?hoursOnDate(r,date):hoursFor(r,day);return hours===null?'Confirm hours':hours.length?hours.map(([a,b])=>`${timeLabel(a)}–${timeLabel(b)}`).join(' · '):'No service listed';}
export function filterResources(all,f,clock=localClock()) {
 const words=(f.q||'').toLowerCase().trim().split(/\s+/).filter(Boolean);
 const rows=all.filter(r=>{
  const searchable=[r.name,r.area,r.address,r.zip,r.type,...(r.services||[]),...(r.foods||[]),...(r.keywords||[])].join(' ').toLowerCase();
  if(!words.every(w=>searchable.includes(w)))return false;
  if(f.type&&!(r.services||[r.type]).includes(f.type))return false;
  if(f.area&&r.area!==f.area)return false;
  if(f.noId&&r.idRequired!==false)return false;
  if(f.stepFree&&r.stepFree!==true)return false;
  if(f.provider&&!r.website)return false;
  if(f.openNow&&(r.appointment===true||r.status==='needs-confirmation'||!openAt(r,clock.day,clock.time,clock.date)))return false;
  if(f.date){const hours=hoursOnDate(r,f.date);if(!hours?.length)return false;if(f.time&&!hours.some(([a,b])=>f.time>=a&&f.time<b))return false;}
  return true;
 });
 const alpha=(a,b)=>a.name.localeCompare(b.name);
 if(f.sort==='area')return rows.sort((a,b)=>a.area.localeCompare(b.area)||alpha(a,b));
 if(f.sort==='source')return rows.sort((a,b)=>Number(b.status!=='needs-confirmation')-Number(a.status!=='needs-confirmation')||alpha(a,b));
 return rows.sort(alpha);
}
export function nextVisit(r,clock=localClock()) {
 if(r.appointment!==true)for(let i=0;i<93;i++){const d=parsedDate(clock.date);d.setUTCDate(d.getUTCDate()+i);const date=d.toISOString().slice(0,10);for(const[a,b]of hoursOnDate(r,date)||[]){let time=a;if(i===0&&time<=clock.time){const m=Number(clock.time.slice(0,2))*60+Number(clock.time.slice(3))+30;time=`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;}if(time<b)return{date,time};}}
 const d=parsedDate(clock.date);d.setUTCDate(d.getUTCDate()+1);return{date:d.toISOString().slice(0,10),time:'12:00',needsConfirmation:true};
}
export function validateVisit(r,date,time,clock=localClock()) {
 if(!parsedDate(date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time||''))return 'Choose a valid date and time.';
 if(date<clock.date||(date===clock.date&&time<=clock.time))return 'Choose a date and time in the future.';
 const h=hoursOnDate(r,date);
 if(h!==null&&!h.some(([a,b])=>time>=a&&time<b))return `Published service hours do not include that time. ${h.length?'Hours that day: '+h.map(([a,b])=>`${timeLabel(a)}–${timeLabel(b)}`).join(' · ')+'.':'No service is listed that day. Choose another date or contact the provider.'}`;
 return '';
}
export function normalizeStore(raw,ids){
 const valid=new Set(ids);let x;try{x=JSON.parse(raw||'{}');}catch{return{saved:[],plans:[],reports:[]};}if(!x||typeof x!=='object')x={};
 return {saved:Array.isArray(x.saved)?[...new Set(x.saved.filter(id=>valid.has(id)))]:[],plans:Array.isArray(x.plans)?x.plans.filter(p=>p&&valid.has(p.resourceId)&&typeof p.id==='string'&&parsedDate(p.date)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(p.time)&&Array.isArray(p.items)).map(p=>({...p,notes:typeof p.notes==='string'?p.notes:'',items:p.items.filter(i=>i&&typeof i.text==='string').map(i=>({text:i.text,done:!!i.done}))})):[],reports:Array.isArray(x.reports)?x.reports.filter(r=>r&&valid.has(r.resourceId)&&typeof r.note==='string'):[]};
}
export function calendarText(r,p){const esc=s=>String(s||'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');const dt=p.date.replaceAll('-','')+'T'+p.time.replace(':','')+'00';return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//PantryPath//Visit planner//EN','BEGIN:VEVENT',`UID:${esc(p.id)}@pantrypath.local`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}`,`DTSTART;TZID=America/New_York:${dt}`,`SUMMARY:${esc('Personal plan: '+r.name)}`,`LOCATION:${esc(r.remote?'Phone / online':r.address||'Contact provider')}`,`DESCRIPTION:${esc('Confirm hours, eligibility and any appointment with the provider. This reminder does not reserve food or a place.\n'+(r.website||r.sources?.[0]?.url||'')+'\n'+p.items.map(i=>'• '+i.text).join('\n'))}`,'END:VEVENT','END:VCALENDAR',''].join('\r\n');}
