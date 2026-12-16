const services=[
{id:'curfew',icon:'◷',title:'Working Student – Late Return',desc:'Request permission for work-related returns after the standard 11:00 PM curfew.'},
{id:'checkout',icon:'⇥',title:'Hostel Check-Out / Vacating',desc:'Submit notice and coordinate your inspection and hostel check-out.'},
{id:'change',icon:'⇄',title:'Hostel Change Request',desc:'Request a room or hostel-unit change with a valid reason.'},
{id:'leave',icon:'⌁',title:'Temporary Leave / Outstation',desc:'Record travel plans and your expected return to the hostel.'},
{id:'maintenance',icon:'⚒',title:'Maintenance Request / Report',desc:'Report a hostel fault and attach photos or supporting evidence.'}];
const schemas={
curfew:[['Student full name','text',1],['Student ID','text',1],['College email','email',1],['Contact number','tel',1],['Hostel / unit','text',1],['Room number','text',1],['Employer / company','text',1],['Workplace address','text',1],['Job role','text',1],['Supervisor name and contact','text',1],['Working days','text',1],['Shift start time','time',1],['Shift end time','time',1],['Estimated travel time','text',1],['Expected hostel arrival time','time',1],['Requested period from','date',1],['Requested period until','date',1],['Reason for request','textarea',1],['Employer confirmation letter','file',1,'Required: upload employer confirmation.'],['Work schedule / duty roster','file',0,'Required where available.'],['Parent / guardian consent','file',0,'Proposed internal requirement; subject to management approval.'],['Other supporting evidence','file',0]],
checkout:[['Student full name','text',1],['Student ID','text',1],['College email','email',1],['Contact number','tel',1],['Hostel / unit','text',1],['Room number','text',1],['Hostel check-in date','date',1],['Intended check-out date','date',1],['Date notice submitted','date',1],['Minimum one academic semester fulfilled?','select',1,['Yes','No','Unsure']],['Two months notice provided?','select',1,['Yes','No','Unsure']],['Reason for vacating','textarea',0],['Parent / guardian name and contact','text',0],['Supporting documents','file',0]],
change:[['Student full name','text',1],['Student ID','text',1],['College email','email',1],['Contact number','tel',1],['Hostel (Boys / Girls)','select',1,['Boys','Girls']],['Current hostel / unit','text',1],['Current room number','text',1],['Requested hostel / unit','text',0],['Requested room number','text',0],['Preferred effective date','date',1],['Reason for request','textarea',1],['Parent / guardian name and contact','text',0],['Supporting document','file',0]],
leave:[['Student full name','text',1],['Student ID','text',1],['College email','email',1],['Contact number','tel',1],['Hostel / unit','text',1],['Room number','text',1],['Reason for travel','select',1,['Going back to hometown','Outstation trip','Family matter','Other']],['Destination / full address','text',1],['Departure date','date',1],['Departure time','time',1],['Expected return date','date',1],['Expected return time','time',1],['Mode of transport','select',1,['Bus','Train','Flight','Private vehicle','Other']],['Travelling with','text',0],['Destination contact name','text',0],['Destination contact number','tel',0],['Parent / guardian name and contact','text',0],['Travel ticket / supporting document','file',0]],
maintenance:[['Student full name','text',1],['Student ID','text',1],['College email','email',1],['Contact number','tel',1],['Hostel / building','text',1],['Floor / room / exact location','text',1],['Issue category','select',1,['Electrical','Plumbing','Furniture','Air-conditioning','Cleaning','Internet / network','Safety / security','Other']],['Urgency','select',1,['Low','Normal','High','Urgent']],['Issue description','textarea',1],['Photos / supporting files','file',1,'Attach at least one photo or supporting file.']]
};
let selectedService=null, loggedIn=false, activeTab='overview';const $=s=>document.querySelector(s);const records=()=>JSON.parse(localStorage.getItem('abricksRecords')||'[]');const save=x=>localStorage.setItem('abricksRecords',JSON.stringify(x));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2600)}
function renderServices(){$('#serviceGrid').innerHTML=services.map(s=>`<button class="service" data-service="${s.id}"><div class="ico">${s.icon}</div><h3>${s.title}</h3><p>${s.desc}</p></button>`).join('');document.querySelectorAll('[data-service]').forEach(b=>b.onclick=()=>openForm(b.dataset.service))}
function openForm(id){selectedService=id;const s=services.find(x=>x.id===id);$('#formTitle').textContent=s.title;$('#receipt').classList.add('hidden');$('#applicationForm').classList.remove('hidden');$('#dynamicFields').innerHTML=schemas[id].map((f,i)=>{let [name,type,required,extra]=f;let key='f'+i, label=`<label for="${key}">${name} ${required?'<span style="color:#b2934c">*</span>':''}<span class="hint">${extra||''}</span></label>`;let control=type==='textarea'?`<textarea id="${key}" name="${name}" ${required?'required':''}></textarea>`:type==='select'?`<select id="${key}" name="${name}" ${required?'required':''}><option value="">Select</option>${extra.map(x=>`<option>${x}</option>`).join('')}</select>`:`<input id="${key}" name="${name}" type="${type}" ${required?'required':''} ${type==='file'?'multiple':''} ${type==='file'?'accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"':''}>`;return `<div class="field ${type==='textarea'||type==='file'?'full':''}">${label}${control}</div>`}).join('');$('#applicationPanel').classList.remove('hidden');$('#applicationPanel').scrollIntoView({behavior:'smooth'})}
$('#closeForm').onclick=()=>$('#applicationPanel').classList.add('hidden');$('#applicationForm').onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target),data={};for(const [k,v] of fd.entries()){if(v instanceof File){if(v.name)(data[k]??=[]).push({name:v.name,size:v.size,type:v.type});}else data[k]=v;}const email=data['College email'];if(!email||!email.endsWith('@sdckl.edu.my')){toast('Please use your college email address.');return}const files=[...e.target.querySelectorAll('input[type=file]')];if(selectedService==='maintenance'&&files[0].files.length===0){toast('Please attach at least one supporting photo or file.');return}const ref='ABH-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,8).toUpperCase();const item={ref,service:services.find(s=>s.id===selectedService).title,type:selectedService,email,submitted:new Date().toISOString(),status:'Pending Review',data,notes:'',history:[{status:'Pending Review',date:new Date().toISOString(),by:'System'}]};const all=records();all.unshift(item);save(all);$('#applicationForm').classList.add('hidden');$('#receipt').classList.remove('hidden');$('#receipt').innerHTML=`<b>Application received (demo)</b><p>Your reference number is <strong>${ref}</strong>.</p><p>Status: Pending Review</p><p class="tiny">This browser-only preview stores a local test record. It does not yet send email or securely store attachments. Do not submit real personal information until the backend is configured.</p>`;toast('Demo application saved locally.');};
function switchPage(p){document.querySelectorAll('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.page===p));$('#studentPage').classList.toggle('hidden',p!=='student');$('#adminPage').classList.toggle('hidden',p!=='admin');if(p==='admin')renderDash()};document.querySelectorAll('.navbtn').forEach(b=>b.onclick=()=>switchPage(b.dataset.page));
$('#loginForm').onsubmit=e=>{e.preventDefault();const email=$('#adminEmail').value.trim().toLowerCase(),pass=$('#adminPassword').value;const configured=localStorage.getItem('abricksDemoAdmin');if(!configured){if(email!=='durghaa@sdckl.edu.my'){toast('Use the designated admin email for demo setup.');return}localStorage.setItem('abricksDemoAdmin',btoa(email+':'+pass));toast('Demo admin configured on this browser.');}else if(btoa(email+':'+pass)!==configured){toast('Incorrect demo credentials.');return}loggedIn=true;$('#adminLogin').classList.add('hidden');$('#dashboard').classList.remove('hidden');renderDash()};$('#logout').onclick=()=>{loggedIn=false;$('#dashboard').classList.add('hidden');$('#adminLogin').classList.remove('hidden');$('#adminPassword').value=''};
document.querySelectorAll('.side[data-tab]').forEach(b=>b.onclick=()=>{activeTab=b.dataset.tab;document.querySelectorAll('.side[data-tab]').forEach(x=>x.classList.toggle('active',x===b));renderDash()});
function renderDash(){if(!loggedIn)return;let r=records(),pending=r.filter(x=>x.status==='Pending Review').length,approved=r.filter(x=>x.status==='Approved').length,maint=r.filter(x=>x.type==='maintenance'&&!['Completed','Rejected'].includes(x.status)).length;const headings={overview:'Hostel Management Dashboard',applications:'Applications',students:'Student Records',maintenance:'Maintenance Management',inspections:'Inspections',reports:'Reports & Export'};$('#dashHeading').textContent=headings[activeTab];let content='';if(activeTab==='overview'){content=`<div class="stats"><div class="stat"><b>${r.length}</b><span>Total applications</span></div><div class="stat"><b>${pending}</b><span>Pending review</span></div><div class="stat"><b>${approved}</b><span>Approved</span></div><div class="stat"><b>${maint}</b><span>Open maintenance cases</span></div></div><div class="section-head"><h2>Recent submissions</h2><button class="action" onclick="activeTab='applications';renderDash()">View all</button></div>${table(r.slice(0,8))}`}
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
let currentUser = null;
let sharedRecords = [];

const authGate = document.createElement('section');
authGate.className = 'panel';
authGate.id = 'studentAuthGate';
authGate.innerHTML = `
 <div class="panel-head"><div><p class="eyebrow">STUDENT ACCESS</p><h2>Sign in to submit an application</h2></div></div>
 <p class="muted">Use your @sdckl.edu.my college email. Create an account once, then use the same login for future applications.</p>
 <div class="form-grid">
  <div class="field"><label for="studentName">Full name (for new account)</label><input id="studentName" autocomplete="name"></div>
  <div class="field"><label for="studentEmail">College email</label><input id="studentEmail" type="email" placeholder="name@sdckl.edu.my" autocomplete="username"></div>
  <div class="field"><label for="studentPassword">Password</label><input id="studentPassword" type="password" autocomplete="current-password"></div>
 </div>
 <div class="form-actions"><button class="primary" id="studentSignIn">Sign in</button><button class="action" id="studentSignUp">Create student account</button></div>
 <p id="studentAuthMessage" class="muted tiny"></p>`;
$('#studentPage').insertBefore(authGate, $('#serviceGrid'));
$('#serviceGrid').classList.add('hidden');
$('#applicationPanel').classList.add('hidden');

function studentMessage(msg){$('#studentAuthMessage').textContent=msg;}
function collegeEmail(email){return /^[^\s@]+@sdckl\.edu\.my$/i.test(email);}
async function syncStudentSession(){
 const {data:{session}}=await db.auth.getSession();
 currentUser=session?.user||null;
 if(currentUser){
  authGate.classList.add('hidden');$('#serviceGrid').classList.remove('hidden');
  const {data:profile}=await db.from('profiles').select('full_name,role').eq('id',currentUser.id).maybeSingle();
  const welcome=document.getElementById('studentWelcome');
  if(!welcome){const p=document.createElement('div');p.id='studentWelcome';p.className='notice';p.innerHTML='<b>Signed in</b><span></span><button class="action" id="studentSignOut">Sign out</button>';$('#studentPage').insertBefore(p,$('#serviceGrid'));p.querySelector('span').textContent=currentUser.email; p.querySelector('#studentSignOut').onclick=async()=>{await db.auth.signOut();location.reload();};}
  else welcome.querySelector('span').textContent=currentUser.email;
 }else{
  authGate.classList.remove('hidden');$('#serviceGrid').classList.add('hidden');$('#applicationPanel').classList.add('hidden');
  document.getElementById('studentWelcome')?.remove();
 }
}
$('#studentSignIn').onclick=async()=>{
 const email=$('#studentEmail').value.trim().toLowerCase(),password=$('#studentPassword').value;
 if(!collegeEmail(email)){studentMessage('Please use your college email ending @sdckl.edu.my.');return;}
 const {error}=await db.auth.signInWithPassword({email,password});
 if(error){studentMessage(error.message);return;} await syncStudentSession();toast('Signed in successfully.');
};
$('#studentSignUp').onclick=async()=>{
 const email=$('#studentEmail').value.trim().toLowerCase(),password=$('#studentPassword').value,name=$('#studentName').value.trim();
 if(!collegeEmail(email)){studentMessage('Please use your college email ending @sdckl.edu.my.');return;}
 if(password.length<8){studentMessage('Use a password with at least 8 characters.');return;}
 if(!name){studentMessage('Please enter your full name.');return;}
 const {data,error}=await db.auth.signUp({email,password,options:{data:{full_name:name}}});
 if(error){studentMessage(error.message);return;}
 if(data.session){await syncStudentSession();studentMessage('Account created and signed in.');}
 else studentMessage('Account created. Check your college email for the confirmation link, then sign in.');
};
db.auth.onAuthStateChange(()=>{setTimeout(syncStudentSession,0);});
syncStudentSession();

async function loadSharedRecords(){
 const {data,error}=await db.from('applications').select('*').order('submitted_at',{ascending:false});
 if(error){toast('Could not load applications: '+error.message);return;}
 sharedRecords=(data||[]).map(x=>({ref:x.reference_no,service:x.service_title,type:x.service_type,email:'',submitted:x.submitted_at,status:x.status,notes:x.staff_remarks,data:x.form_data||{},history:[] ,id:x.id,user_id:x.user_id}));
}
records=()=>sharedRecords;
save=()=>{}; // Shared records are saved directly to Supabase.

$('#applicationForm').onsubmit=async e=>{
 e.preventDefault();
 if(!currentUser){toast('Please sign in first.');return;}
 const fd=new FormData(e.target),data={},filesToUpload=[];
 for(const [k,v] of fd.entries()){
  if(v instanceof File){if(v.name)filesToUpload.push({field:k,file:v});}
  else data[k]=v;
 }
 const email=(currentUser.email||'').toLowerCase();
 if(!collegeEmail(email)){toast('Please sign in with your college email.');return;}
 if(selectedService==='maintenance'&&!filesToUpload.length){toast('Please attach at least one supporting photo or file.');return;}
 const ref='ABH-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const service=services.find(s=>s.id===selectedService);
 const {data:inserted,error}=await db.from('applications').insert({
  reference_no:ref,user_id:currentUser.id,service_type:selectedService,service_title:service.title,form_data:data
 }).select('id').single();
 if(error){toast('Submission failed: '+error.message);return;}
 let uploadErrors=[];
 for(const item of filesToUpload){
  const safeName=item.file.name.replace(/[^a-zA-Z0-9._-]/g,'_');
  const path=currentUser.id+'/'+ref+'/'+Date.now()+'_'+safeName;
  const {error:upErr}=await db.storage.from('hostel-private').upload(path,item.file,{contentType:item.file.type||'application/octet-stream',upsert:false});
  if(upErr){uploadErrors.push(item.file.name+': '+upErr.message);continue;}
  const {error:metaErr}=await db.from('application_attachments').insert({
   application_id:inserted.id,uploaded_by:currentUser.id,object_path:path,original_filename:item.file.name,content_type:item.file.type,file_size:item.file.size
  });
  if(metaErr)uploadErrors.push(item.file.name+': '+metaErr.message);
 }
 await loadSharedRecords();
 $('#applicationForm').classList.add('hidden');$('#receipt').classList.remove('hidden');
 $('#receipt').innerHTML='<b>Application submitted</b><p>Your reference number is <strong>'+esc(ref)+'</strong>.</p><p>Status: Pending Review</p><p>It has been saved to the shared Hostel Management database. Keep this reference number.</p>'+(uploadErrors.length?'<p>Some attachments need attention: '+esc(uploadErrors.join('; '))+'</p>':'');
 toast(uploadErrors.length?'Application saved; some attachments failed.':'Application submitted successfully.');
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

renderDash=async function(){
 if(!loggedIn)return;
 await loadSharedRecords();
 let r=sharedRecords,pending=r.filter(x=>x.status==='Pending Review').length,approved=r.filter(x=>x.status==='Approved').length,maint=r.filter(x=>x.type==='maintenance'&&!['Completed','Rejected'].includes(x.status)).length;
 const headings={overview:'Hostel Management Dashboard',applications:'Applications',students:'Student Records',maintenance:'Maintenance Management',inspections:'Inspections',reports:'Reports & Export'};
 $('#dashHeading').textContent=headings[activeTab]||headings.overview;
 let content='';
 if(activeTab==='overview')content='<div class="stats"><div class="stat"><b>'+r.length+'</b><span>Total applications</span></div><div class="stat"><b>'+pending+'</b><span>Pending review</span></div><div class="stat"><b>'+approved+'</b><span>Approved</span></div><div class="stat"><b>'+maint+'</b><span>Open maintenance cases</span></div></div><div class="section-head"><h2>Recent submissions</h2><button class="action" onclick="activeTab=\'applications\';renderDash()">View all</button></div>'+table(r.slice(0,8));
 else if(activeTab==='applications'||activeTab==='maintenance'){const list=activeTab==='maintenance'?r.filter(x=>x.type==='maintenance'):r;content='<div class="section-head"><h2>'+list.length+' records</h2></div>'+table(list);}
 else if(activeTab==='students'){
  const {data:profiles,error}=await db.from('profiles').select('full_name,email,role,created_at').order('created_at',{ascending:false});
  content='<div class="section-head"><h2>Registered student accounts</h2></div><div class="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Registered</th></tr></thead><tbody>'+(profiles||[]).map(p=>'<tr><td>'+esc(p.full_name||'—')+'</td><td>'+esc(p.email||'—')+'</td><td>'+esc(p.role)+'</td><td>'+new Date(p.created_at).toLocaleDateString()+'</td></tr>').join('')+'</tbody></table></div>';
  if(error)content+='<p class="muted">'+esc(error.message)+'</p>';
 }else if(activeTab==='inspections')content='<div class="notice"><b>Inspection register</b><span>Inspection scheduling is not yet connected.</span></div>';
 else content='<div class="panel"><h2>Export application data</h2><p class="muted">Download a workbook of the shared applications currently stored in Supabase.</p><button class="primary" onclick="exportWorkbook()">Download Excel workbook</button></div>';
 $('#dashContent').innerHTML=content;
};
table=function(list){
 if(!list.length)return '<div class="table-wrap"><div class="empty">No applications have been submitted yet.</div></div>';
 return '<div class="table-wrap"><table><thead><tr><th>Reference</th><th>Student</th><th>Service</th><th>Submitted</th><th>Status</th><th>Action</th></tr></thead><tbody>'+list.map(x=>'<tr><td><b>'+esc(x.ref)+'</b></td><td>'+esc(x.data['Student full name']||'—')+'</td><td>'+esc(x.service)+'</td><td>'+new Date(x.submitted).toLocaleDateString()+'</td><td><span class="status">'+esc(x.status)+'</span></td><td><button class="action" onclick="review(\''+esc(x.ref)+'\')">Review</button></td></tr>').join('')+'</tbody></table></div>';
};
window.review=async ref=>{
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
