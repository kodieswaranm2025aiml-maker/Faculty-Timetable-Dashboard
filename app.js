let DATA=null,mode='faculty',selected='';
const $=id=>document.getElementById(id);
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function init(){
 const encoded=await(await fetch('data.json.gz.b64')).text();
 const bytes=Uint8Array.from(atob(encoded.trim()),c=>c.charCodeAt(0));
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 DATA=JSON.parse(await new Response(stream).text());
 $('facultySelect').addEventListener('change',e=>{selected=e.target.value;render()});
 $('searchInput').addEventListener('input',render);$('printBtn').addEventListener('click',()=>window.print());
 $('facultyNav').onclick=()=>setMode('faculty');$('classNav').onclick=()=>setMode('class');setMode('faculty');
}
function setMode(m){
 mode=m;selected='';$('searchInput').value='';$('facultyNav').classList.toggle('active',m==='faculty');$('classNav').classList.toggle('active',m==='class');
 $('crumbCurrent').textContent=m==='faculty'?'Faculty dashboard':'Class timetable';
 $('pageTitle').innerHTML=m==='faculty'?'Your teaching week,<br><em>at a glance.</em>':'Every section,<br><em>one clear view.</em>';
 $('pageSub').textContent=m==='faculty'?'Choose your name to see your personalised teaching schedule.':'Choose a class section to view its weekly timetable.';
 $('facultyToolbar').querySelector('label').textContent=m==='faculty'?'FACULTY MEMBER':'CLASS SECTION';
 const names=m==='faculty'?DATA.faculty.slice().sort((a,b)=>a.localeCompare(b)):DATA.classes.map(c=>c.name);
 $('facultySelect').innerHTML='<option value="">Select '+(m==='faculty'?'faculty member':'class section')+'</option>'+names.map(n=>'<option>'+escapeHtml(n)+'</option>').join('');
 $('scheduleTitle').textContent=m==='faculty'?'Your timetable':'Class timetable';render();
}
function render(){
 if(!DATA)return;const query=$('searchInput').value.toLowerCase().trim();let entries=[],title='';
 if(selected){if(mode==='faculty'){for(const c of DATA.classes)for(const e of c.entries)if(e.faculty.some(f=>f.toLowerCase()===selected.toLowerCase()))entries.push({...e,class:c.name});title=selected;}
 else{const c=DATA.classes.find(c=>c.name===selected);if(c){entries=c.entries.map(e=>({...e,class:c.name}));title=c.name;}}}
 entries=entries.filter(e=>!query||[e.subject,e.class,e.day,...e.faculty].join(' ').toLowerCase().includes(query));
 $('emptyState').hidden=!!selected;$('tableWrap').hidden=!selected;$('legend').hidden=!selected;$('stats').hidden=!selected;
 if(!selected){$('scheduleHint').textContent='Select a '+(mode==='faculty'?'faculty member':'class section')+' to load the timetable.';return;}
 $('scheduleHint').textContent=mode==='faculty'?'All assigned sessions across II, III and IV year sections.':'Weekly teaching plan from the published class timetable.';
 const days=[...new Set(entries.map(e=>e.day))];$('sessionCount').textContent=entries.length;$('classCount').textContent=new Set(entries.map(e=>e.class)).size;$('subjectCount').textContent=new Set(entries.map(e=>e.subject)).size;$('dayCount').textContent=days.length;
 const body=DAYS.map(day=>{const cells=Array.from({length:7},(_,i)=>{const es=entries.filter(e=>e.day===day&&e.period===i+1);if(!es.length)return '<td></td>';return '<td>'+es.map(e=>{const type=/LAB/.test(e.subject)?'lab':/PROJECT/.test(e.subject)?'project':/LIB|TWM|SS|COE|UHV|TRAINING/.test(e.subject)?'other':'theory';return '<div class="period-card '+type+' '+(es.length>1?'conflict':'')+'"><b>'+escapeHtml(e.subject)+'</b><small class="section">'+escapeHtml(e.class)+'</small><small>'+escapeHtml(e.time)+'</small></div>';}).join('')+'</td>';}).join('');return '<tr><th>'+day.slice(0,3).toUpperCase()+'<small style="display:block;color:#a5afbd;font-size:8px;margin-top:4px;font-weight:400">'+day+'</small></th>'+cells+'</tr>';}).join('');
 $('tableBody').innerHTML=body;$('scheduleTitle').textContent=title;
}
init().catch(err=>{$('emptyState').innerHTML='<h3>Could not load timetable data</h3><p>Please refresh the page or check the deployment files.</p>';console.error(err)});