import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resources,REVIEWED} from '../dist/data.js';
import {localClock,openAt,hoursOnDate,hoursLabel,timeLabel,filterResources,nextVisit,validateVisit,normalizeStore,calendarText} from '../dist/model.js';
const get=id=>resources.find(r=>r.id===id),cain=get('cain'),uc=get('uc-bearcats');
const clock={date:'2026-12-03',time:'09:00',day:4};
const filter=(f,c=clock)=>filterResources(resources,f,c);
test('source catalogue agrees with the app and every record has provenance',()=>{
 const source=JSON.parse(fs.readFileSync(new URL('../dist/docs/resource-sources.json',import.meta.url),'utf8'));
 assert.deepEqual(source.resources,resources);assert.equal(source.reviewed,REVIEWED);
 assert(resources.length>100);assert.equal(new Set(resources.map(r=>r.id)).size,resources.length);
 for(const r of resources){assert(r.name&&r.area&&r.sources.length);assert.equal(r.reviewed,REVIEWED);for(const s of r.sources)assert.equal(new URL(s.url).protocol,'https:');assert(!Object.hasOwn(r,'distance'));}
});
test('all published intervals are valid and directory leads do not imply known hours',()=>{
 for(const r of resources){if(r.status==='needs-confirmation')assert.equal(r.schedule,null,r.id);
 for(const [a,b] of [...Object.values(r.schedule||{}).flat(),...(r.recurrences||[]).flatMap(x=>x.hours),...Object.values(r.exceptions||{}).flat()]){assert.match(a,/^([01]\d|2[0-3]):[0-5]\d$/);assert.match(b,/^([01]\d|2[0-3]):[0-5]\d$/);assert(a<b,r.id);}}
});
test('opening is inclusive and last-admission cutoff is exclusive',()=>{assert(openAt(cain,4,'10:00','2026-12-03'));assert(!openAt(cain,4,'12:45','2026-12-03'));assert(!openAt(cain,4,'09:59','2026-12-03'))});
test('UC split schedule excludes the midday break',()=>{assert(openAt(uc,1,'13:29','2026-12-07'));assert(!openAt(uc,1,'13:30','2026-12-07'));assert(openAt(uc,1,'14:00','2026-12-07'))});
test('last Friday and Saturday service uses actual calendar dates',()=>{assert.deepEqual(hoursOnDate(get('st-george'),'2026-12-18'),[]);assert.deepEqual(hoursOnDate(get('st-george'),'2026-12-25'),[['12:00','13:30']]);assert.deepEqual(hoursOnDate(get('st-george'),'2027-01-30'),[['10:00','11:30']]);});
test('third Thursday closure does not cancel other Thursdays',()=>{assert.deepEqual(hoursOnDate(get('camp-cupboard'),'2026-12-17'),[]);assert.deepEqual(hoursOnDate(get('camp-cupboard'),'2026-12-10'),[['12:00','14:30']]);});
test('seasonal last-Saturday exclusions are respected',()=>{assert.deepEqual(hoursOnDate(get('soul'),'2026-12-26'),[]);assert.deepEqual(hoursOnDate(get('soul'),'2027-01-30'),[['09:30','11:00']]);});
test('holiday closure ranges and special intervals override regular hours',()=>{assert.deepEqual(hoursOnDate(uc,'2026-12-15'),[['10:00','14:00']]);assert.deepEqual(hoursOnDate(uc,'2026-12-21'),[]);assert.deepEqual(hoursOnDate(get('sem'),'2026-12-31'),[['10:00','14:00']]);assert.deepEqual(hoursOnDate(get('ipm'),'2026-12-28'),[])});
test('expired schedules become unknown rather than permanently recurring',()=>{assert.equal(hoursOnDate(uc,'2027-01-11'),null);assert.equal(hoursOnDate(cain,'2027-03-04'),null)});
test('November and December shopping cutoffs adjust only those months',()=>{assert.deepEqual(hoursOnDate(get('bea-taylor'),'2026-12-03'),[['09:00','16:30']]);assert.deepEqual(hoursOnDate(get('bea-taylor'),'2027-01-07'),[['09:00','17:00']]);});
test('unknown hours are distinct from an unlisted day',()=>{assert.equal(hoursOnDate(get('city-gospel'),'2026-12-03'),null);assert.equal(hoursLabel(get('city-gospel'),4,'2026-12-03'),'Confirm hours');assert.equal(hoursLabel(cain,3,'2026-12-02'),'No service listed')});
test('ID and accessible-route filters require explicit evidence',()=>{const rs=filter({type:'Groceries',noId:true,stepFree:true});assert.deepEqual(rs.map(r=>r.id),['cain']);assert(!filter({noId:true}).some(r=>r.id==='camp-cupboard'));assert(!filter({stepFree:true}).some(r=>r.stepFree===null))});
test('multiword search matches ZIP, organization and service terms',()=>{assert(filter({q:'  45202   BREAD '}).some(r=>r.id==='our-daily-bread'));assert(filter({q:'kosher Clifton'}).some(r=>r.id==='heldman'));assert.equal(filter({q:'zzzzzz'}).length,0)});
test('service filters include secondary services and area is exact',()=>{assert(filter({type:'Community support'}).some(r=>r.id==='community-matters'));assert(filter({area:'Northside'}).every(r=>r.area==='Northside'))});
test('date and time filters intersect and exclude missing intervals',()=>{const rs=filter({noId:true,date:'2026-12-03',time:'12:30'});assert(rs.some(r=>r.id==='cain'));assert(!rs.some(r=>r.id==='our-daily-bread'));assert(!rs.some(r=>r.id==='washington-lunch'))});
test('scheduled-now excludes appointments and unknown hours',()=>{const rs=filter({openNow:true},{...clock,time:'10:30'});assert(rs.some(r=>r.id==='cain'));assert(!rs.some(r=>r.id==='sem'));assert(!rs.some(r=>r.id==='heldman'));assert(!rs.some(r=>r.id==='city-gospel'))});
test('provider-page filter is independent of service-confirmation status',()=>{assert(filter({provider:true}).some(r=>r.id==='new-emmanuel'));assert(!filter({provider:true}).some(r=>r.id==='union-baptist'))});
test('source sort puts reviewed provider programs before directory leads',()=>{const rows=filter({sort:'source'}),split=rows.findIndex(r=>r.status==='needs-confirmation');assert(split>0);assert(rows.slice(split).every(r=>r.status==='needs-confirmation'))});
test('Cincinnati clock handles UTC day boundaries and daylight saving time',()=>{assert.deepEqual(localClock(new Date('2026-12-03T02:15:00Z')),{date:'2026-12-02',time:'21:15',day:3});assert.equal(localClock(new Date('2026-07-01T16:30:00Z')).time,'12:30')});
test('past dates and published closed hours are rejected with useful feedback',()=>{assert.match(validateVisit(cain,'2026-12-02','12:00',clock),/future/);assert.match(validateVisit(cain,'2026-12-03','23:00',clock),/Published service hours/);assert.equal(validateVisit(cain,'2026-12-03','12:00',clock),'')});
test('unknown schedules permit a personal contact reminder',()=>{assert.equal(validateVisit(get('city-gospel'),'2026-12-03','12:00',clock),'');assert.equal(nextVisit(get('city-gospel'),clock).needsConfirmation,true)});
test('invalid calendar dates and time syntax are rejected',()=>{assert.match(validateVisit(cain,'2027-02-30','12:00',clock),/valid date/);assert.match(validateVisit(cain,'2026-12-03','24:10',clock),/valid/);assert.equal(hoursOnDate(cain,'2026-02-31'),null)});
test('next visit skips closed days and past cutoffs',()=>{assert.deepEqual(nextVisit(cain,{date:'2026-12-05',time:'12:50',day:6}),{date:'2026-12-07',time:'17:00'})});
test('appointments never produce an automatic opening suggestion',()=>{assert.equal(nextVisit(get('sem'),clock).needsConfirmation,true)});
test('next visit handles year boundary',()=>{assert.deepEqual(nextVisit({schedule:{5:[['10:00','12:00']]}},{date:'2026-12-31',time:'18:00',day:4}),{date:'2027-01-01',time:'10:00'})});
test('corrupt storage and original sample IDs recover without real-provider remapping',()=>{const ids=resources.map(r=>r.id);assert.deepEqual(normalizeStore('{broken',ids),{saved:[],plans:[],reports:[]});assert.deepEqual(normalizeStore(JSON.stringify({saved:['clifton','cain','cain','missing'],plans:[null,{}],reports:[null]}),ids),{saved:['cain'],plans:[],reports:[]})});
test('valid checklist content and completion survive normalization',()=>{const p={id:'test',resourceId:'cain',date:'2026-12-04',time:'12:00',items:[{text:'Bring a bag',done:true}],notes:'Check bus home'};assert.deepEqual(normalizeStore(JSON.stringify({plans:[p]}),['cain']).plans,[p]);assert.equal(normalizeStore(JSON.stringify({plans:[{...p,date:'2026-02-30'}]}),['cain']).plans.length,0)});
test('calendar contains real location, source, Eastern time and a personal-plan warning',()=>{const text=calendarText(cain,{id:'p1',date:'2026-12-03',time:'12:00',items:[{text:'Bring bag, water; check\nnotes'}]});assert(text.includes('DTSTART;TZID=America/New_York:20261203T120000'));assert(text.includes('Personal plan: The Market at CAIN'));assert(text.includes('4230 Hamilton'));assert(text.includes('https://caincincy.org/themarket/'));assert(text.includes('does not reserve food'));assert(text.includes('bag\\, water\\; check\\nnotes'));assert(text.endsWith('END:VCALENDAR\r\n'))});
test('phone-only services are not exported as pickup locations',()=>{const text=calendarText(get('cap'),{id:'p',date:'2026-12-03',time:'12:00',items:[]});assert(text.includes('LOCATION:Phone / online'))});
test('hour formatting handles noon and midnight',()=>{assert.equal(timeLabel('12:30'),'12:30 pm');assert.equal(timeLabel('00:00'),'12 am')});
