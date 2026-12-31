const services=[
{id:'curfew',icon:'◷',title:'Working Student – Late Return',desc:'Request permission for work-related returns after the standard 11:00 PM curfew.'},
{id:'checkout',icon:'⇥',title:'Hostel Check-Out / Vacating',desc:'Submit notice and coordinate your inspection and hostel check-out.'},
{id:'change',icon:'⇄',title:'Hostel Change Request',desc:'Request a room or hostel-unit change with a valid reason.'},
{id:'leave',icon:'⌁',title:'Temporary Leave / Outstation',desc:'Record travel plans and your expected return to the hostel.'},
{id:'maintenance',icon:'⚒',title:'Maintenance Request / Report',desc:'Report a hostel fault and attach photos or supporting evidence.'}];
const schemas={
curfew:[['Student full name','text',1],['Student ID','text',1],['Contact number','tel',1],['Hostel / unit','text',1],['Room number','text',1],['Employer / company','text',1],['Workplace address','text',1],['Job role','text',1],['Supervisor name and contact','text',1],['Working days','text',1],['Shift start time','time',1],['Shift end time','time',1],['Estimated travel time','text',1],['Expected hostel arrival time','time',1],['Requested period from','date',1],['Requested period until','date',1],['Reason for request','textarea',1],['Employer confirmation letter','file',1,'Required: upload employer confirmation.'],['Work schedule / duty roster','file',0,'Required where available.'],['Parent / guardian consent','file',0,'Proposed internal requirement; subject to management approval.'],['Other supporting evidence','file',0]],
checkout:[['Student full name','text',1],['Student ID','text',1],['Contact number','tel',1],['Hostel / unit','text',1],['Room number','text',1],['Hostel check-in date','date',1],['Intended check-out date','date',1],['Date notice submitted','date',1],['Minimum one academic semester fulfilled?','select',1,['Yes','No','Unsure']],['Two months notice provided?','select',1,['Yes','No','Unsure']],['Reason for vacating','textarea',0],['Parent / guardian name and contact','text',0],['Supporting documents','file',0]],
change:[['Student full name','text',1],['Student ID','text',1],['Contact number','tel',1],['Hostel (Boys / Girls)','select',1,['Boys','Girls']],['Current hostel / unit','text',1],['Current room number','text',1],['Requested hostel / unit','text',0],['Requested room number','text',0],['Preferred effective date','date',1],['Reason for request','textarea',1],['Parent / guardian name and contact','text',0],['Supporting document','file',0]],
leave:[['Student full name','text',1],['Student ID','text',1],['Contact number','tel',1],['Hostel / unit','text',1],['Room number','text',1],['Reason for travel','select',1,['Going back to hometown','Outstation trip','Family matter','Other']],['Destination / full address','text',1],['Departure date','date',1],['Departure time','time',1],['Expected return date','date',1],['Expected return time','time',1],['Mode of transport','select',1,['Bus','Train','Flight','Private vehicle','Other']],['Travelling with','text',0],['Destination contact name','text',0],['Destination contact number','tel',0],['Parent / guardian name and contact','text',0],['Travel ticket / supporting document','file',0]],
maintenance:[['Student full name','text',1],['Student ID','text',1],['Contact number','tel',1],['Hostel / building','text',1],['Floor / room / exact location','text',1],['Issue category','select',1,['Electrical','Plumbing','Furniture','Air-conditioning','Cleaning','Internet / network','Safety / security','Other']],['Urgency','select',1,['Low','Normal','High','Urgent']],['Issue description','textarea',1],['Photos / supporting files','file',1,'Attach at least one photo or supporting file.']]
};
let selectedService=null, loggedIn=false, activeTab='overview';const $=s=>document.querySelector(s);const records=()=>JSON.parse(localStorage.getItem('abricksRecords')||'[]');const save=x=>localStorage.setItem('abricksRecords',JSON.stringify(x));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2600)}
function renderServices(){$('#serviceGrid').innerHTML=services.map(s=>`<button class="service" data-service="${s.id}"><div class="ico">${s.icon}</div><h3>${s.title}</h3><p>${s.desc}</p></button>`).join('');document.querySelectorAll('[data-service]').forEach(b=>b.onclick=()=>openForm(b.dataset.service))}
function openForm(id){selectedService=id;const s=services.find(x=>x.id===id);$('#formTitle').textContent=s.title;$('#receipt').classList.add('hidden');$('#applicationForm').classList.remove('hidden');$('#dynamicFields').innerHTML=schemas[id].map((f,i)=>{let [name,type,required,extra]=f;let key='f'+i, label=`<label for="${key}">${name} ${required?'<span style="color:#b2934c">*</span>':''}<span class="hint">${extra||''}</span></label>`;let control=type==='textarea'?`<textarea id="${key}" name="${name}" ${required?'required':''}></textarea>`:type==='select'?`<select id="${key}" name="${name}" ${required?'required':''}><option value="">Select</option>${extra.map(x=>`<option>${x}</option>`).join('')}</select>`:`<input id="${key}" name="${name}" type="${type}" ${required?'required':''} ${type==='file'?'multiple':''} ${type==='file'?'accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"':''}>`;return `<div class="field ${type==='textarea'||type==='file'?'full':''}">${label}${control}</div>`}).join('');$('#applicationPanel').classList.remove('hidden');$('#applicationPanel').scrollIntoView({behavior:'smooth'})}
$('#closeForm').onclick=()=>$('#applicationPanel').classList.add('hidden');$('#applicationForm').onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target),data={};for(const [k,v] of fd.entries()){if(v instanceof File){if(v.name)(data[k]??=[]).push({name:v.name,size:v.size,type:v.type});}else data[k]=v;}const email=data['College email'];if(!email||!email.endsWith('@sdckl.edu.my')){toast('Please use your college email address.');return}const files=[...e.target.querySelectorAll('input[type=file]')];if(selectedService==='maintenance'&&files[0].files.length===0){toast('Please attach at least one supporting photo or file.');return}const ref='ABH-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,8).toUpperCase();const item={ref,service:services.find(s=>s.id===selectedService).title,type:selectedService,email,submitted:new Date().toISOString(),status:'Pending Review',data,notes:'',history:[{status:'Pending Review',date:new Date().toISOString(),by:'System'}]};const all=records();all.unshift(item);save(all);$('#applicationForm').classList.add('hidden');$('#receipt').classList.remove('hidden');$('#receipt').innerHTML=`<b>Application received (demo)</b><p>Your reference number is <strong>${ref}</strong>.</p><p>Status: Pending Review</p><p class="tiny">This browser-only preview stores a local test record. It does not yet send email or securely store attachments. Do not submit real personal information until the backend is configured.</p>`;toast('Demo application saved locally.');};
function switchPage(p){document.querySelectorAll('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.page===p));$('#studentPage').classList.toggle('hidden',p!=='student');$('#adminPage').classList.toggle('hidden',p!=='admin');if(p==='admin')renderDash()};document.querySelectorAll('.navbtn').forEach(b=>b.onclick=()=>switchPage(b.dataset.page));
$('#loginForm').onsubmit=e=>{e.preventDefault();const email=$('#adminEmail').value.trim().toLowerCase(),pass=$('#adminPassword').value;const configured=localStorage.getItem('abricksDemoAdmin');if(!configured){if(email!=='durghaa@sdckl.edu.my'){toast('Use the designated admin email for demo setup.');return}localStorage.setItem('abricksDemoAdmin',btoa(email+':'+pass));toast('Demo admin configured on this browser.');}else if(btoa(email+':'+pass)!==configured){toast('Incorrect demo credentials.');return}loggedIn=true;$('#adminLogin').classList.add('hidden');$('#dashboard').classList.remove('hidden');renderDash()};$('#logout').onclick=()=>{loggedIn=false;$('#dashboard').classList.add('hidden');$('#adminLogin').classList.remove('hidden');$('#adminPassword').value=''};
document.querySelectorAll('.side[data-tab]').forEach(b=>b.onclick=()=>{activeTab=b.dataset.tab;document.querySelectorAll('.side[data-tab]').forEach(x=>x.classList.toggle('active',x===b));renderDash()});
function renderDash(){if(!loggedIn)return;let r=records(),pending=r.filter(x=>x.status==='Pending Review').length,approved=r.filter(x=>x.status==='Approved').length,maint=r.filter(x=>x.type==='maintenance'&&!['Completed','Rejected'].includes(x.status)).length;const headings={overview:'Hostel Management Dashboard',applications:'Applications',students:'Student Records',maintenance:'Maintenance Management',inspections:'Inspections',reports:'Reports & Export','service-curfew':'Working Student – Late Return','service-checkout':'Hostel Check-Out / Vacating','service-change':'Hostel Change Request','service-leave':'Temporary Leave / Outstation','service-maintenance':'Maintenance Request / Report'};$('#dashHeading').textContent=headings[activeTab];let content='';if(activeTab==='overview'){content=`<div class="stats"><div class="stat"><b>${r.length}</b><span>Total applications</span></div><div class="stat"><b>${pending}</b><span>Pending review</span></div><div class="stat"><b>${approved}</b><span>Approved</span></div><div class="stat"><b>${maint}</b><span>Open maintenance cases</span></div></div><div class="section-head"><h2>Recent submissions</h2><button class="action" onclick="activeTab='applications';renderDash()">View all</button></div>${table(r.slice(0,8))}`}
else if(activeTab==='applications'||activeTab==='maintenance'){let list=activeTab==='maintenance'?r.filter(x=>x.type==='maintenance'):r;content=`<div class="section-head"><h2>${list.length} records</h2></div>${table(list)}`}
else if(activeTab==='students'){let map={};r.forEach(x=>{let d=x.data;map[d['Student ID']||d['College email']]=d});content=`<div class="section-head"><h2>Students in submitted applications</h2></div><div class="table-wrap"><table><thead><tr><th>Student</th><th>Student ID</th><th>Email</th><th>Contact</th></tr></thead><tbody>${Object.values(map).map(d=>`<tr><td>${esc(d['Student full name']||'—')}</td><td>${esc(d['Student ID']||'—')}</td><td>${esc(d['College email']||'—')}</td><td>${esc(d['Contact number']||'—')}</td></tr>`).join('')||'<tr><td colspan="4" class="empty">No student records yet.</td></tr>'}</tbody></table></div>`}
else if(activeTab==='inspections'){content=`<div class="notice"><b>Inspection register</b><span>Inspection scheduling and check-out inspection records will be enabled when the secure database backend is connected.</span></div>`}
else{content=`<div class="panel"><h2>Export application data</h2><p class="muted">Download a workbook with application, service-type, approval-history and student sheets. This demo export contains test records saved in this browser only.</p><button class="primary" onclick="exportWorkbook()">Download Excel workbook</button></div><div class="panel"><h2>Data scope</h2><p class="muted">All applications, Curfew, Check-Out, Room Changes, Temporary Leave, Maintenance Requests, Maintenance Reports, Approval History, Students and Notifications.</p></div>`}$('#dashContent').innerHTML=content}
function table(list){if(!list.length)return '<div class="table-wrap"><div class="empty">No applications yet. Student submissions will appear here.</div></div>';return `<div class="table-wrap"><table><thead><tr><th>Reference</th><th>Student</th><th>Service</th><th>Submitted</th><th>Status</th><th>Action</th></tr></thead><tbody>${list.map(x=>`<tr><td><b>${x.ref}</b></td><td>${esc(x.data['Student full name']||'—')}</td><td>${esc(x.service)}</td><td>${new Date(x.submitted).toLocaleDateString()}</td><td><span class="status">${x.status}</span></td><td><button class="action" onclick="review('${x.ref}')">Review</button></td></tr>`).join('')}</tbody></table></div>`}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
window.review=ref=>{let all=records(),x=all.find(a=>a.ref===ref);if(!x)return;let choice=prompt(`Application ${ref}\n${x.service}\nStudent: ${x.data['Student full name']}\nCurrent status: ${x.status}\n\nEnter status: Approved / Rejected / Further Information Required / In Progress / Completed`);if(!choice)return;let allowed=['Approved','Rejected','Further Information Required','In Progress','Completed','On Hold','Acknowledged'];if(!allowed.includes(choice)){toast('Status not recognised.');return}let note=prompt('Add staff remarks (optional):')||'';x.status=choice;x.notes=note;x.history.push({status:choice,date:new Date().toISOString(),by:'Admin (demo)',note});save(all);toast('Demo status updated. Email notification is not configured.');renderDash()};
window.exportWorkbook=()=>{let all=records();if(!window.XLSX){toast('Excel library unavailable. Check internet connection.');return}const wb=XLSX.utils.book_new();const sheet=(name,rows)=>XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows.length?rows:[{Info:'No records'}]),name);const flat=x=>({Reference:x.ref,Service:x.service,Status:x.status,Email:x.email,Submitted:x.submitted,...x.data});sheet('All Applications',all.map(flat));const types={Curfew:'curfew', 'Check-Out':'checkout','Room Changes':'change','Temporary Leave':'leave','Maintenance Requests':'maintenance'};Object.entries(types).forEach(([n,t])=>sheet(n,all.filter(x=>x.type===t).map(flat)));sheet('Maintenance Reports',all.filter(x=>x.type==='maintenance').map(x=>({Reference:x.ref,Status:x.status,Remarks:x.notes,Submitted:x.submitted})));sheet('Approval History',all.flatMap(x=>x.history.map(h=>({Reference:x.ref,...h}))));let students={};all.forEach(x=>students[x.email]=x.data);sheet('Students',Object.values(students));sheet('Inspections',[]);sheet('Notifications',[]);XLSX.writeFile(wb,'Abricks_Hostel_Management_Export.xlsx');toast('Excel workbook downloaded.')};
renderServices();


// === SHARED SUPABASE BACKEND (live database/auth integration) ===
const SUPABASE_URL = "https://ewbqnuxkracaoolwdmpx.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_v0LbBCO0WKWrnOSKEj0oCA_fN9V4wzB";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

$('#statusCheckForm').onsubmit=async e=>{
 e.preventDefault();
 const reference=$('#statusReference').value.trim().toUpperCase();
 const studentId=$('#statusStudentId').value.trim();
 const result=$('#statusResult');
 result.classList.remove('hidden');
 result.textContent='Checking your application...';
 const {data,error}=await db.rpc('check_hostel_application_status',{p_reference:reference,p_student_id:studentId});
 if(error){result.textContent='Unable to check status right now. Please try again later.';return;}
 if(!data||!data.length){result.textContent='No matching application found. Please check your reference number and Student ID.';return;}
 const item=data[0];
 result.innerHTML='<b>Application found</b><p><strong>Reference:</strong> '+esc(item.reference_no)+'</p><p><strong>Service:</strong> '+esc(item.service_title)+'</p><p><strong>Current status:</strong> <span class="status">'+esc(item.status)+'</span></p><p><strong>Submitted:</strong> '+new Date(item.submitted_at).toLocaleString()+'</p><p><strong>Last updated:</strong> '+new Date(item.updated_at).toLocaleString()+'</p><div class="student-staff-remarks"><strong>Staff Remarks</strong><p>'+esc(item.staff_remarks||'No remarks from staff yet.')+'</p></div>';
};

let currentUser = null;
let sharedRecords = [];
// Students submit applications directly without creating accounts.
$('#serviceGrid').classList.remove('hidden');
$('#applicationPanel').classList.add('hidden');

async function loadSharedRecords(){
 const {data,error}=await db.from('applications').select('*').order('submitted_at',{ascending:false});
 if(error){toast('Could not load applications: '+error.message);return;}
 sharedRecords=(data||[]).map(x=>({ref:x.reference_no,service:x.service_title,type:x.service_type,email:'',submitted:x.submitted_at,status:x.status,notes:x.staff_remarks,data:x.form_data||{},history:[] ,id:x.id,user_id:x.user_id}));
}
// Shared records are loaded from Supabase; no browser-local records are used.

$('#applicationForm').onsubmit=async e=>{
 e.preventDefault();
 const fd=new FormData(e.target),data={},filesToUpload=[];
 for(const [k,v] of fd.entries()){if(v instanceof File){if(v.name)filesToUpload.push({field:k,file:v});}else data[k]=v;}
 if(selectedService==='maintenance'&&!filesToUpload.length){toast('Please attach at least one supporting photo or file.');return;}
 const ref='ABH-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const service=services.find(s=>s.id===selectedService);
 const uploads=filesToUpload.map(item=>{const safeName=item.file.name.replace(/[^a-zA-Z0-9._-]/g,'_');return {...item,path:'public-submissions/'+ref+'/'+crypto.randomUUID()+'_'+safeName};});
 // Upload every supporting document first. Never save a database record containing a file path
 // unless the object has actually been stored successfully.
 const uploadedPaths=[];
 for(const item of uploads){
  const {error:upErr}=await db.storage.from('hostel-private').upload(item.path,item.file,{contentType:item.file.type||'application/octet-stream',upsert:false});
  if(upErr){
   if(uploadedPaths.length)await db.storage.from('hostel-private').remove(uploadedPaths);
   toast('Document upload failed for '+item.file.name+': '+upErr.message+'. The application was not submitted. Please try again.');
   return;
  }
  uploadedPaths.push(item.path);
 }
 data['Supporting file records']=uploads.map(x=>({field:x.field,name:x.file.name,path:x.path,contentType:x.file.type||'application/octet-stream',size:x.file.size}));
 const {error}=await db.from('applications').insert({reference_no:ref,user_id:null,service_type:selectedService,service_title:service.title,form_data:data});
 if(error){
  if(uploadedPaths.length)await db.storage.from('hostel-private').remove(uploadedPaths);
  toast('Submission failed: '+error.message+'. Uploaded documents were cleaned up; please try again.');
  return;
 }
 await loadSharedRecords();
 $('#applicationForm').classList.add('hidden');$('#receipt').classList.remove('hidden');
 $('#receipt').innerHTML='<b>Application submitted</b><p>Your reference number is <strong>'+esc(ref)+'</strong>.</p><p>Status: Pending Review</p><p>Your application and supporting documents have been saved. Hostel Management will review your submission. Keep this reference number.</p>';
 toast('Application and supporting documents submitted successfully.');
};

const oldLoginForm=$('#loginForm');
oldLoginForm.onsubmit=async e=>{
 e.preventDefault();
 const email=$('#adminEmail').value.trim().toLowerCase(),password=$('#adminPassword').value;
 const {data,error}=await db.auth.signInWithPassword({email,password});
 if(error){toast('Sign-in failed: '+error.message);return;}
 const {data:profile,error:profileError}=await db.from('profiles').select('role').eq('id',data.user.id).single();
 if(profileError||!['admin','staff'].includes(profile?.role)){
  await db.auth.signOut();toast('This account is not authorised for the staff workspace.');return;
 }
 currentUser=data.user;loggedIn=true;$('#adminLogin').classList.add('hidden');$('#dashboard').classList.remove('hidden');
 await loadSharedRecords();await renderDash();toast('Staff workspace opened.');
};
$('#logout').onclick=async()=>{loggedIn=false;await db.auth.signOut();$('#dashboard').classList.add('hidden');$('#adminLogin').classList.remove('hidden');$('#adminPassword').value='';};
document.querySelectorAll('.side[data-tab]').forEach(b=>b.onclick=async()=>{activeTab=b.dataset.tab;document.querySelectorAll('.side[data-tab]').forEach(x=>x.classList.toggle('active',x===b));await renderDash();});
document.querySelectorAll('.side[data-service-tab]').forEach(b=>b.onclick=async()=>{
 activeTab='service-'+b.dataset.serviceTab;
 document.querySelectorAll('.side[data-tab],.side[data-service-tab]').forEach(x=>x.classList.toggle('active',x===b));
 await renderDash();
});

renderDash=async function(){
 if(!loggedIn)return;
 await loadSharedRecords();
 let r=sharedRecords,pending=r.filter(x=>x.status==='Pending Review').length,approved=r.filter(x=>x.status==='Approved').length,maint=r.filter(x=>x.type==='maintenance'&&!['Completed','Rejected'].includes(x.status)).length;
 const allStatuses=['Pending Review','Approved','Rejected','Further Information Required','In Progress','Completed','On Hold','Acknowledged'];
 const serviceInfo=[{id:'curfew',name:'Working Student – Late Return'},{id:'checkout',name:'Hostel Check-Out / Vacating'},{id:'change',name:'Hostel Change Request'},{id:'leave',name:'Temporary Leave / Outstation'},{id:'maintenance',name:'Maintenance Request / Report'}];
 const countStatus=(list,status)=>list.filter(x=>x.status===status).length;
 const statusCards=list=>'<div class="service-status-grid">'+allStatuses.map(st=>'<div class="service-status-card"><b>'+countStatus(list,st)+'</b><span>'+esc(st)+'</span></div>').join('')+'</div>';
 const headings={overview:'Hostel Management Dashboard',applications:'Applications',students:'Student Records',maintenance:'Maintenance Management',inspections:'Inspections',reports:'Reports & Export'};
 $('#dashHeading').textContent=headings[activeTab]||serviceInfo.find(x=>'service-'+x.id===activeTab)?.name||headings.overview;
 let content='';
 if(activeTab==='overview'){
  const {data:inspectionRows}=await db.from('hostel_inspections').select('id,inspection_date,hostel_name,unit_number,inspector_name,status').order('inspection_date',{ascending:true});
  const inspections=inspectionRows||[],today=new Date().toLocaleDateString('en-CA');
  const upcoming=inspections.filter(x=>x.inspection_date>=today&&!['completed','passed','failed'].includes(String(x.status||'').toLowerCase())).slice(0,8);
  const inspectionCounts={total:inspections.length,planned:upcoming.length,inProgress:inspections.filter(x=>['in_progress','in progress'].includes(String(x.status||'').toLowerCase())).length,followUp:inspections.filter(x=>['follow_up','follow-up required','failed'].includes(String(x.status||'').toLowerCase())).length,completed:inspections.filter(x=>['completed','passed'].includes(String(x.status||'').toLowerCase())).length};
  const serviceRows=serviceInfo.map(svc=>{const list=r.filter(x=>x.type===svc.id);return '<tr><td><button class="action" onclick="activeTab=\'service-'+svc.id+'\';renderDash()">'+esc(svc.name)+'</button></td><td>'+list.length+'</td>'+allStatuses.map(st=>'<td>'+countStatus(list,st)+'</td>').join('')+'</tr>';}).join('');
  const upcomingTable=upcoming.length?'<div class="table-wrap"><table><thead><tr><th>Date</th><th>Hostel</th><th>Unit</th><th>Inspector</th><th>Status</th></tr></thead><tbody>'+upcoming.map(x=>'<tr><td>'+esc(x.inspection_date)+'</td><td>'+esc(x.hostel_name)+'</td><td>'+esc(x.unit_number)+'</td><td>'+esc(x.inspector_name)+'</td><td>'+esc(x.status)+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">No upcoming inspections planned yet. Open Inspections to schedule one.</div>';
  content='<div class="stats"><div class="stat"><b>'+r.length+'</b><span>Total applications</span></div><div class="stat"><b>'+pending+'</b><span>Pending review</span></div><div class="stat"><b>'+approved+'</b><span>Approved</span></div><div class="stat"><b>'+maint+'</b><span>Open maintenance cases</span></div></div>'+
  '<div class="section-head"><h2>Service dashboards – application status</h2><button class="action" onclick="activeTab=\'applications\';renderDash()">All applications</button></div>'+
  '<div class="table-wrap service-summary-wrap"><table><thead><tr><th>Service</th><th>Total</th>'+allStatuses.map(st=>'<th>'+esc(st)+'</th>').join('')+'</tr></thead><tbody>'+serviceRows+'</tbody></table></div>'+
  '<div class="section-head"><h2>Inspection planning</h2><button class="action" onclick="activeTab=\'inspections\';renderDash()">Open inspection calendar</button></div>'+
  '<div class="stats inspection-summary-stats"><div class="stat"><b>'+inspectionCounts.total+'</b><span>Total inspections</span></div><div class="stat"><b>'+inspectionCounts.planned+'</b><span>Planned / upcoming</span></div><div class="stat"><b>'+inspectionCounts.inProgress+'</b><span>In progress</span></div><div class="stat"><b>'+inspectionCounts.followUp+'</b><span>Follow-up / failed</span></div><div class="stat"><b>'+inspectionCounts.completed+'</b><span>Completed / passed</span></div></div>'+
  '<h3>Upcoming planned inspections</h3>'+upcomingTable+
  '<div class="section-head"><h2>Recent submissions</h2><button class="action" onclick="activeTab=\'applications\';renderDash()">View all</button></div>'+table(r.slice(0,8));
 }
 else if(activeTab==='applications'||activeTab==='maintenance'){const list=activeTab==='maintenance'?r.filter(x=>x.type==='maintenance'):r;content='<div class="section-head"><h2>'+list.length+' records</h2></div>'+table(list);}
 else if(activeTab.startsWith('service-')){
  const serviceType=activeTab.slice(8);
  const list=r.filter(x=>x.type===serviceType);
  content='<div class="section-head"><h2>'+esc(serviceInfo.find(x=>x.id===serviceType)?.name||'Service')+' – '+list.length+' applications</h2></div>'+statusCards(list)+table(list);
 }
 else if(activeTab==='students'){
  const {data:profiles,error}=await db.from('profiles').select('full_name,email,role,created_at').order('created_at',{ascending:false});
  content='<div class="section-head"><h2>Students from applications</h2></div><div class="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Registered</th></tr></thead><tbody>'+(profiles||[]).map(p=>'<tr><td>'+esc(p.full_name||'—')+'</td><td>'+esc(p.email||'—')+'</td><td>'+esc(p.role)+'</td><td>'+new Date(p.created_at).toLocaleDateString()+'</td></tr>').join('')+'</tbody></table></div>';
  if(error)content+='<p class="muted">'+esc(error.message)+'</p>';
 }else if(activeTab==='inspections'){
 const {data:inspectionRows,error:inspectionError}=await db.from('hostel_inspections').select('*').order('inspection_date',{ascending:false}).order('created_at',{ascending:false});
 const inspections=inspectionRows||[];
 const statuses=['Scheduled','In Progress','Passed','Failed','Follow-up Required','Completed'];
 const statusValue=v=>({'Scheduled':'scheduled','In Progress':'in_progress','Passed':'passed','Failed':'failed','Follow-up Required':'follow_up','Completed':'completed'}[v]||v);
 const statusLabel=v=>({'pending':'Scheduled','scheduled':'Scheduled','in_progress':'In Progress','passed':'Passed','failed':'Failed','follow_up':'Follow-up Required','completed':'Completed'}[v]||v);
 const month=window.inspectionCalendarMonth instanceof Date?new Date(window.inspectionCalendarMonth):new Date();
 month.setDate(1);
 const monthTitle=month.toLocaleDateString('en-MY',{month:'long',year:'numeric'});
 const firstDay=new Date(month.getFullYear(),month.getMonth(),1).getDay();
 const daysInMonth=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
 const localDate=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const byDate={};inspections.forEach(x=>{(byDate[x.inspection_date]||(byDate[x.inspection_date]=[])).push(x);});
 let calendarCells='';
 for(let blank=0;blank<firstDay;blank++)calendarCells+='<div class="inspection-calendar-empty"></div>';
 for(let day=1;day<=daysInMonth;day++){
  const key=localDate(new Date(month.getFullYear(),month.getMonth(),day));
  const items=byDate[key]||[];
  calendarCells+='<button type="button" class="inspection-calendar-day'+(items.length?' has-inspections':'')+'" onclick="selectInspectionDate(\''+key+'\')"><span class="calendar-day-number">'+day+'</span>'+(items.length?'<span class="calendar-day-events">'+items.length+' inspection'+(items.length>1?'s':'')+'</span>':'')+'</button>';
 }
 const calendarHtml='<section class="panel inspection-calendar-panel"><div class="inspection-calendar-head"><div><h3>Inspection Calendar</h3><p class="muted">Plan inspections in advance. Select a date to start scheduling.</p></div><div class="inspection-calendar-nav"><button type="button" class="action" onclick="changeInspectionMonth(-1)">‹</button><strong>'+monthTitle+'</strong><button type="button" class="action" onclick="changeInspectionMonth(1)">›</button></div></div><div class="inspection-calendar-grid">'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>'<div class="inspection-calendar-weekday">'+d+'</div>').join('')+calendarCells+'</div><div class="inspection-calendar-legend"><span></span> Dates with scheduled or recorded inspections</div></section>';
 content='<div class="inspection-toolbar"><div><h2>Inspection register</h2><p class="muted">Schedule, record and track hostel room inspections.</p></div><div class="inspection-toolbar-actions"><span class="inspection-count">'+inspections.length+' records</span><button type="button" class="primary" onclick="exportInspectionWorkbook()">Download Inspection Excel</button></div></div>'+
 (inspectionError?'<div class="notice">Unable to load inspections: '+esc(inspectionError.message)+'</div>':'')+calendarHtml+
 '<form id="newInspectionForm" class="panel inspection-form"><h3>New Inspection</h3><div class="inspection-form-grid">'+
 '<label>Inspection type<select name="inspection_type" required><option value="scheduled">Scheduled inspection</option><option value="on_spot">On-the-spot inspection</option></select></label>'+
 '<label>Inspection date<input name="inspection_date" type="date" required value="'+new Date().toLocaleDateString('en-CA')+'"></label>'+
 '<label>Hostel / building<input name="hostel_name" type="text" required placeholder="e.g. Abadi Indah"></label>'+
 '<label>Room / unit number<input name="unit_number" type="text" required placeholder="e.g. Unit A-03"></label>'+
 '<label>Inspector name<input name="inspector_name" type="text" required placeholder="Staff name"></label>'+
 '<label>Inspection status<select name="status" required>'+statuses.map(v=>'<option>'+v+'</option>').join('')+'</select></label>'+
 '<div class="inspection-subsection"><h4>1. Whole-unit cleanliness inspection</h4><p>Check bedrooms, bathrooms, kitchen, living area, floors, walls, windows, furniture and rubbish disposal.</p><label>Cleanliness condition<select name="cleanliness_status" required><option value="Good">Good – Clean and well maintained</option><option value="Satisfactory">Satisfactory – Minor cleaning needed</option><option value="Needs Cleaning">Needs Cleaning – Action required</option></select></label><label class="inspection-findings">Cleanliness notes / items to follow up<textarea name="cleanliness_notes" rows="4" placeholder="Record findings for the entire unit: bedrooms, bathrooms, kitchen, living area, floors, walls, windows, furniture, rubbish, odour and other areas…"></textarea></label></div>'+
 '<div class="inspection-subsection"><h4>2. Whole-unit maintenance inspection</h4><p>Check plumbing, electrical points, lights, fans, air-conditioning, doors, locks, windows, furniture, appliances, ceiling and walls.</p><label>Maintenance condition<select name="maintenance_status" required><option value="Good Condition">Good Condition – No repair needed</option><option value="Minor Repairs">Minor Repairs Required</option><option value="Major Repairs">Major Repairs Required</option><option value="Urgent">Urgent – Immediate attention</option></select></label><label class="inspection-findings">Maintenance notes / defects reported<textarea name="maintenance_notes" rows="4" placeholder="Record defects for the entire unit: leaking taps/pipes, blocked drains, sockets, lights, fans, air-conditioning, doors/locks, windows, furniture, appliances, ceiling/walls and repairs needed…"></textarea></label></div>'+
 '<label class="inspection-findings">Additional overall remarks<textarea name="findings" rows="3" placeholder="Other observations, instructions or follow-up actions…"></textarea></label>'+
 '</div><button class="primary" type="submit">Save Inspection</button></form>'+
 '<div class="section-head"><h2>Inspection records ('+inspections.length+')</h2></div>'+
 '<div class="table-wrap"><table><thead><tr><th>Date</th><th>Type</th><th>Hostel</th><th>Room / Unit</th><th>Inspector</th><th>Cleanliness</th><th>Maintenance</th><th>Additional Findings</th><th>Status</th><th>Action</th></tr></thead><tbody>'+
 (inspections.length?inspections.map(x=>'<tr><td>'+esc(x.inspection_date)+'</td><td>'+esc(x.inspection_type==='scheduled'?'Scheduled':'On-the-spot')+'</td><td>'+esc(x.hostel_name)+'</td><td>'+esc(x.unit_number)+'</td><td>'+esc(x.inspector_name)+'</td><td>'+esc(x.cleanliness_status||'—')+'</td><td>'+esc(x.maintenance_status||'—')+'</td><td>'+esc(x.findings||'—')+'</td><td><select class="inspection-status" onchange="updateInspectionStatus(&quot;'+x.id+'&quot;,this.value)">'+statuses.map(v=>'<option value="'+statusValue(v)+'"'+(statusValue(v)===x.status||v===statusLabel(x.status)?' selected':'')+'>'+v+'</option>').join('')+'</select></td><td><div class="table-actions"><button type="button" class="action" onclick="viewInspection(&quot;'+x.id+'&quot;)">View</button><button type="button" class="action" onclick="editInspection(&quot;'+x.id+'&quot;)">Edit</button><button type="button" class="action danger-action" onclick="deleteInspection(&quot;'+x.id+'&quot;)">Delete</button></div></td></tr>').join(''):'<tr><td colspan="10" class="empty">No inspections recorded yet. Use New Inspection to create the first record.</td></tr>')+
 '</tbody></table></div>';
}
 else content='<div class="panel"><h2>Export application data</h2><p class="muted">Download a workbook of the shared applications currently stored in Supabase.</p><button class="primary" onclick="exportWorkbook()">Download Excel workbook</button></div>';
 $('#dashContent').innerHTML=content;
 if(activeTab==='inspections'){
  const form=document.getElementById('newInspectionForm');
  if(form)form.onsubmit=async e=>{
   e.preventDefault();
   const fd=new FormData(form);
   const payload={inspection_type:fd.get('inspection_type'),inspection_date:fd.get('inspection_date'),hostel_name:String(fd.get('hostel_name')).trim(),unit_number:String(fd.get('unit_number')).trim(),inspector_name:String(fd.get('inspector_name')).trim(),findings:String(fd.get('findings')||'').trim(),cleanliness_status:fd.get('cleanliness_status'),cleanliness_notes:String(fd.get('cleanliness_notes')||'').trim(),maintenance_status:fd.get('maintenance_status'),maintenance_notes:String(fd.get('maintenance_notes')||'').trim(),status:({'Scheduled':'scheduled','In Progress':'in_progress','Passed':'passed','Failed':'failed','Follow-up Required':'follow_up','Completed':'completed'}[fd.get('status')]||'pending'),created_by:currentUser?.id||null};
   const button=form.querySelector('button[type="submit"]');button.disabled=true;button.textContent='Saving…';
   const editId=form.dataset.editId;
   const result=editId?await db.from('hostel_inspections').update(payload).eq('id',editId):await db.from('hostel_inspections').insert(payload);
   button.disabled=false;button.textContent=editId?'Update Inspection':'Save Inspection';
   if(result.error){console.error('Inspection save failed:',result.error);toast('Could not save inspection: '+result.error.message);return;}
   delete form.dataset.editId;
   toast(editId?'Inspection updated successfully.':'Inspection saved successfully.');await renderDash();
  };
 }
};
window.changeInspectionMonth=async function(offset){
 const current=window.inspectionCalendarMonth instanceof Date?new Date(window.inspectionCalendarMonth):new Date();
 current.setDate(1);current.setMonth(current.getMonth()+offset);window.inspectionCalendarMonth=current;
 await renderDash();
};
window.selectInspectionDate=function(date){
 const field=document.querySelector('#newInspectionForm [name="inspection_date"]');
 if(field)field.value=date;
 const form=document.getElementById('newInspectionForm');
 if(form)form.scrollIntoView({behavior:'smooth',block:'start'});
 toast('Inspection date selected: '+date+'. Complete the form to schedule it.');
};
window.exportInspectionWorkbook=async function(){
 if(!window.XLSX){toast('Excel library unavailable. Check your internet connection.');return;}
 const button=document.querySelector('[onclick="exportInspectionWorkbook()"]');
 if(button){button.disabled=true;button.textContent='Preparing Excel…';}
 try{
  const {data:rows,error}=await db.from('hostel_inspections').select('*').order('inspection_date',{ascending:false}).order('created_at',{ascending:false});
  if(error)throw error;
  const records=rows||[];
  const wb=XLSX.utils.book_new();
  const addSheet=(name,data)=>XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(data.length?data:[{Information:'No inspection records available'}]),name);
  addSheet('Inspection Summary',records.map(x=>({
   'Inspection Type':x.inspection_type==='scheduled'?'Scheduled':'On-the-spot','Inspection Date':x.inspection_date,'Hostel / Building':x.hostel_name,'Room / Unit':x.unit_number,'Inspector':x.inspector_name,'Inspection Status':x.status,
   'Cleanliness Condition':x.cleanliness_status,'Cleanliness Notes':x.cleanliness_notes,'Maintenance Condition':x.maintenance_status,'Maintenance Notes':x.maintenance_notes,'Additional Remarks':x.findings,'Created At':x.created_at
  })));
  addSheet('Cleanliness Checks',records.map(x=>({'Inspection Date':x.inspection_date,'Hostel / Building':x.hostel_name,'Room / Unit':x.unit_number,'Inspector':x.inspector_name,'Condition':x.cleanliness_status,'Findings / Notes':x.cleanliness_notes})));
  addSheet('Maintenance Checks',records.map(x=>({'Inspection Date':x.inspection_date,'Hostel / Building':x.hostel_name,'Room / Unit':x.unit_number,'Inspector':x.inspector_name,'Condition':x.maintenance_status,'Defects / Repair Notes':x.maintenance_notes})));
  XLSX.writeFile(wb,'Abricks_Hostel_Inspection_Records.xlsx');
  toast('Inspection Excel downloaded ('+records.length+' records).');
 }catch(error){console.error('Inspection export failed:',error);toast('Could not download inspection Excel: '+error.message);}
 finally{if(button){button.disabled=false;button.textContent='Download Inspection Excel';}}
};
window.viewInspection=async function(id){
 const {data:x,error}=await db.from('hostel_inspections').select('*').eq('id',id).single();
 if(error){toast('Could not load inspection: '+error.message);return;}
 const modal=document.createElement('div');modal.className='inspection-modal-backdrop';
 modal.innerHTML='<div class="inspection-modal"><div class="inspection-modal-head"><h3>Inspection details</h3><button type="button" class="action" onclick="this.closest(\'.inspection-modal-backdrop\').remove()">Close</button></div><div class="inspection-detail-grid">'+
 [['Type',x.inspection_type==='scheduled'?'Scheduled inspection':'On-the-spot inspection'],['Date',x.inspection_date],['Hostel / Building',x.hostel_name],['Room / Unit',x.unit_number],['Inspector',x.inspector_name],['Status',x.status],['Cleanliness condition',x.cleanliness_status],['Cleanliness notes',x.cleanliness_notes],['Maintenance condition',x.maintenance_status],['Maintenance notes',x.maintenance_notes],['Additional remarks',x.findings]].map(([k,v])=>'<div class="inspection-detail"><strong>'+esc(k)+'</strong><p>'+esc(v||'—')+'</p></div>').join('')+'</div></div>';
 document.body.appendChild(modal);modal.addEventListener('click',e=>{if(e.target===modal)modal.remove();});
};
window.editInspection=async function(id){
 const {data:x,error}=await db.from('hostel_inspections').select('*').eq('id',id).single();
 if(error){toast('Could not load inspection: '+error.message);return;}
 const form=document.getElementById('newInspectionForm');if(!form){toast('Inspection form is unavailable.');return;}
 Object.entries({inspection_type:x.inspection_type||'on_spot',inspection_date:x.inspection_date,hostel_name:x.hostel_name,unit_number:x.unit_number,inspector_name:x.inspector_name,status:({'scheduled':'Scheduled','in_progress':'In Progress','passed':'Passed','failed':'Failed','follow_up':'Follow-up Required','completed':'Completed'}[x.status]||x.status),cleanliness_status:x.cleanliness_status,cleanliness_notes:x.cleanliness_notes,maintenance_status:x.maintenance_status,maintenance_notes:x.maintenance_notes,findings:x.findings}).forEach(([k,v])=>{const field=form.elements[k];if(field&&v!=null)field.value=v;});
 form.dataset.editId=id;
 const button=form.querySelector('button[type="submit"]');button.textContent='Update Inspection';
 form.scrollIntoView({behavior:'smooth',block:'start'});toast('Inspection loaded. Edit the details and click Update Inspection.');
};
window.updateInspectionStatus=async function(id,status){
 const allowed=['Scheduled','In Progress','Passed','Failed','Follow-up Required','Completed'];
 if(!allowed.includes(status)){toast('Invalid inspection status.');return;}
 const dbStatus=({'Scheduled':'scheduled','In Progress':'in_progress','Passed':'passed','Failed':'failed','Follow-up Required':'follow_up','Completed':'completed'})[status];
 const {error}=await db.from('hostel_inspections').update({status:dbStatus}).eq('id',id);
 if(error){toast('Could not update inspection: '+error.message);return;}
 toast('Inspection status updated.');
};
window.deleteInspection=async function(id){
 if(!window.confirm('Delete this inspection record permanently?'))return;
 const {error}=await db.from('hostel_inspections').delete().eq('id',id);
 if(error){toast('Could not delete inspection: '+error.message);return;}
 await renderDash();toast('Inspection record deleted.');
};
table=function(list){
 if(!list.length)return '<div class="table-wrap"><div class="empty">No applications have been submitted yet.</div></div>';
 return '<div class="table-wrap"><table><thead><tr><th>Reference</th><th>Student</th><th>Service</th><th>Submitted</th><th>Status</th><th>Action</th></tr></thead><tbody>'+list.map(x=>{
  const files=Array.isArray(x.data && x.data['Supporting file records'])?x.data['Supporting file records']:[];
  return '<tr><td><b>'+esc(x.ref)+'</b></td><td>'+esc(x.data['Student full name']||'—')+'</td><td>'+esc(x.service)+'</td><td>'+new Date(x.submitted).toLocaleDateString()+'</td><td><span class="status">'+esc(x.status)+'</span></td><td><div class="table-actions">'+'<button class="action" onclick="viewApplicationDetails(&quot;'+esc(x.ref)+'&quot;)">View Details</button>'+(files.length?'<button class="action" onclick="viewDocuments(\''+esc(x.ref)+'\')">Documents ('+files.length+')</button>':'<span class="muted">No files</span>')+'<button class="action" onclick="review(\''+esc(x.ref)+'\')">Review</button><button class="action danger-action" onclick="deleteApplication(&quot;'+esc(x.ref)+'&quot;)">Delete</button></div></td></tr>';
 }).join('')+'</tbody></table></div>';
};

window.viewApplicationDetails=async function(ref){
 const x=sharedRecords.find(a=>a.ref===ref);
 if(!x){toast('Application not found.');return;}
 const data=x.data||{};
 const files=Array.isArray(data['Supporting file records'])?data['Supporting file records']:[];
 const safeValue=value=>{if(value===null||value===undefined||value==='')return '—';if(typeof value==='object')return JSON.stringify(value,null,2);return String(value);};
 const fields=Object.entries(data).filter(([key])=>key!=='Supporting file records').map(([key,value])=>'<div class="detail-field"><span>'+esc(key)+'</span><div>'+esc(safeValue(value))+'</div></div>').join('');
 let modal=document.getElementById('applicationDetailModal');
 if(!modal){modal=document.createElement('div');modal.id='applicationDetailModal';modal.className='modal';document.body.appendChild(modal);}
 modal.innerHTML='<div class="modal-content application-detail-content"><div class="modal-header"><div><p class="eyebrow">APPLICATION DETAILS</p><h2>'+esc(x.ref)+'</h2><p class="muted">'+esc(x.service)+' · '+esc(new Date(x.submitted).toLocaleString())+'</p></div><button type="button" class="modal-close" id="closeApplicationDetail">×</button></div><div class="detail-summary"><div><span>Student</span><strong>'+esc(data['Student full name']||'—')+'</strong></div><div><span>Student ID</span><strong>'+esc(data['Student ID']||'—')+'</strong></div><div><span>Current status</span><strong>'+esc(x.status)+'</strong></div></div><h3>Submitted information</h3><div class="detail-grid">'+(fields||'<p class="muted">No additional information was submitted.</p>')+'</div><h3>Supporting documents ('+files.length+')</h3><div id="detailDocuments">'+(files.length?'<p class="muted">Loading secure document links…</p>':'<p class="muted">No supporting documents attached.</p>')+'</div><h3>Staff review</h3><div class="detail-review"><label for="detailStatus">Application status</label><select id="detailStatus"><option>Pending Review</option><option>Approved</option><option>Rejected</option><option>Further Information Required</option><option>In Progress</option><option>Completed</option><option>On Hold</option><option>Acknowledged</option></select><label for="detailRemarks">Staff remarks</label><textarea id="detailRemarks" rows="3" placeholder="Enter staff remarks…"></textarea><button type="button" class="primary" id="saveApplicationReview">Save Review</button></div></div>';
 modal.classList.remove('hidden');
 document.getElementById('closeApplicationDetail').onclick=()=>modal.classList.add('hidden');
 modal.onclick=e=>{if(e.target===modal)modal.classList.add('hidden');};
 document.getElementById('detailStatus').value=x.status;
 document.getElementById('detailRemarks').value=x.notes||'';
 document.getElementById('saveApplicationReview').onclick=async()=>{
  const button=document.getElementById('saveApplicationReview'),status=document.getElementById('detailStatus').value,remarks=document.getElementById('detailRemarks').value.trim();
  button.disabled=true;button.textContent='Saving…';
  const {error}=await db.from('applications').update({status,staff_remarks:remarks,updated_at:new Date().toISOString()}).eq('id',x.id);
  button.disabled=false;button.textContent='Save Review';
  if(error){toast('Update failed: '+error.message);return;}
  modal.classList.add('hidden');await loadSharedRecords();await renderDash();toast('Application review saved.');
 };
 const docBox=document.getElementById('detailDocuments');
 for(const file of files){
  if(!file||!file.path)continue;
  const {data:link,error}=await db.storage.from('hostel-private').createSignedUrl(file.path,600);
  if(error||!link?.signedUrl){docBox.insertAdjacentHTML('beforeend','<p class="muted">'+esc(file.name||'Document')+': '+esc(error?.message||'Secure link unavailable. Check staff storage permissions.')+'</p>');continue;}
  docBox.insertAdjacentHTML('beforeend','<div class="attachment-row"><div class="attachment-info"><strong>'+esc(file.name||'Supporting document')+'</strong><span>'+esc(file.field||'Attachment')+' · '+esc(file.contentType||'File')+'</span></div><div class="attachment-actions"><a class="action" href="'+esc(link.signedUrl)+'" target="_blank" rel="noopener noreferrer">View</a></div></div>');
 }
};

window.viewDocuments=async function(ref){
 const x=sharedRecords.find(a=>a.ref===ref);
 if(!x){toast('Application not found.');return;}
 const files=Array.isArray(x.data && x.data['Supporting file records'])?x.data['Supporting file records']:[];
 if(!files.length){toast('No supporting documents were attached to this application.');return;}
 let modal=document.getElementById('attachmentModal');
 if(!modal){modal=document.createElement('div');modal.id='attachmentModal';modal.className='modal';document.body.appendChild(modal);}
 modal.innerHTML='<div class="modal-content"><div class="modal-header"><div><p class="eyebrow">SUPPORTING DOCUMENTS</p><h2>'+esc(x.ref)+'</h2><p class="muted">'+esc(x.service)+'</p></div><button type="button" class="modal-close" id="closeAttachmentModal" aria-label="Close">×</button></div><div id="attachmentList"><p class="muted">Loading secure document links...</p></div></div>';
 modal.classList.remove('hidden');
 document.getElementById('closeAttachmentModal').onclick=()=>modal.classList.add('hidden');
 modal.onclick=e=>{if(e.target===modal)modal.classList.add('hidden');};
 const list=document.getElementById('attachmentList');
 const rows=[];
 for(const file of files){
  if(!file || !file.path){rows.push('<div class="receipt"><b>'+esc(file?.name||'Attachment')+'</b><p class="muted">File path is missing from the application record.</p></div>');continue;}
  const {data,error}=await db.storage.from('hostel-private').createSignedUrl(file.path,600);
  if(error || !data?.signedUrl){
   rows.push('<div class="receipt"><b>'+esc(file.name||'Supporting document')+'</b><p class="muted">Could not create a secure viewing link. '+esc(error?.message||'Check staff storage permissions.')+'</p></div>');
   continue;
  }
  const download=await db.storage.from('hostel-private').createSignedUrl(file.path,600,{download:true});
  const size=file.size?(file.size/1024/1024).toFixed(2)+' MB':'Size unavailable';
  rows.push('<div class="attachment-row"><div class="attachment-info"><strong>'+esc(file.name||'Supporting document')+'</strong><span>'+esc(file.field||'Supporting document')+' · '+esc(file.contentType||'File')+' · '+size+'</span></div><div class="attachment-actions"><a class="action" href="'+esc(data.signedUrl)+'" target="_blank" rel="noopener noreferrer">View</a>'+(download.data?.signedUrl?'<a class="action" href="'+esc(download.data.signedUrl)+'" target="_blank" rel="noopener noreferrer">Download</a>':'')+'</div></div>');
 }
 list.innerHTML=rows.join('');
};
window.deleteApplication=async function(ref){
 const x=sharedRecords.find(a=>a.ref===ref);
 if(!x){toast('Application not found.');return;}
 const student=x.data?.['Student full name']||'this student';
 const confirmed=window.confirm('PERMANENTLY DELETE APPLICATION?\\n\\nReference: '+ref+'\\nStudent: '+student+'\\n\\nThis deletes the application, its review history and attached files. This action cannot be undone.');
 if(!confirmed)return;
 const files=Array.isArray(x.data?.['Supporting file records'])?x.data['Supporting file records']:[];
 const paths=files.map(f=>f?.path).filter(Boolean);
 if(paths.length){
  const {error:storageError}=await db.storage.from('hostel-private').remove(paths);
  if(storageError){toast('Delete stopped: could not remove supporting files. '+storageError.message);return;}
 }
 const {error}=await db.from('applications').delete().eq('id',x.id);
 if(error){toast('Delete failed: '+error.message);return;}
 await loadSharedRecords();await renderDash();
 toast('Application '+ref+' and its attached files were deleted.');
};
window.review=window.review=async ref=>{
 const x=sharedRecords.find(a=>a.ref===ref);if(!x)return;
 const choice=prompt('Application '+ref+'\n'+x.service+'\nStudent: '+(x.data['Student full name']||'')+'\nCurrent status: '+x.status+'\n\nEnter status: Approved / Rejected / Further Information Required / In Progress / Completed / On Hold');
 if(!choice)return;
 const allowed=['Approved','Rejected','Further Information Required','In Progress','Completed','On Hold','Acknowledged'];
 if(!allowed.includes(choice)){toast('Status not recognised.');return;}
 const note=prompt('Add staff remarks (optional):')||'';
 const {error}=await db.from('applications').update({status:choice,staff_remarks:note,updated_at:new Date().toISOString()}).eq('id',x.id);
 if(error){toast('Update failed: '+error.message);return;}
 await renderDash();toast('Application status updated in the shared database.');
};
window.exportWorkbook=async()=>{
 await loadSharedRecords();
 if(!window.XLSX){toast('Excel library unavailable. Check internet connection.');return;}
 const all=sharedRecords,wb=XLSX.utils.book_new(),sheet=(name,rows)=>XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows.length?rows:[{Info:'No records'}]),name),flat=x=>({Reference:x.ref,Service:x.service,Status:x.status,Submitted:x.submitted,...x.data});
 sheet('All Applications',all.map(flat));
 const types={Curfew:'curfew','Check-Out':'checkout','Room Changes':'change','Temporary Leave':'leave','Maintenance Requests':'maintenance'};
 Object.entries(types).forEach(([n,t])=>sheet(n,all.filter(x=>x.type===t).map(flat)));
 const {data:hist}=await db.from('application_history').select('application_id,status,remarks,changed_at,changed_by');
 sheet('Approval History',(hist||[]).map(h=>({Application:h.application_id,...h})));
 const {data:profiles}=await db.from('profiles').select('full_name,email,role,created_at');
 sheet('Students',profiles||[]);
 sheet('Maintenance Reports',all.filter(x=>x.type==='maintenance').map(x=>({Reference:x.ref,Status:x.status,Remarks:x.notes,Submitted:x.submitted})));
 sheet('Inspections',[]);sheet('Notifications',[]);
 XLSX.writeFile(wb,'Abricks_Hostel_Management_Export.xlsx');
};
