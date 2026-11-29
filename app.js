const phone='201277382626', tg='titosploit', email='elsayedm0hamed19850@gmail.com';
const categories=[
['01','Broken Access Control وIDOR وBOLA وBFLA وPrivilege Escalation'],
['02','Injection: SQL وNoSQL وLDAP وXPath وOS Command وCode وHeader Injection'],
['03','Cross-Site Scripting: Reflected وStored وDOM-based XSS'],
['04','CSRF وClickjacking وUI Redressing وTabnabbing'],
['05','SSRF وXXE وXML External Entity وUnsafe XML Processing'],
['06','SSTI وTemplate Injection وExpression Language Injection'],
['07','Path Traversal وLFI وRFI وImproper File Path Validation'],
['08','Unrestricted File Upload وUnsafe File Handling وMIME Validation'],
['09','Authentication Weaknesses وAccount Recovery وPassword Policy'],
['10','Session Management وSession Fixation وSession Expiration'],
['11','Brute-force Exposure وCredential Stuffing وInsufficient Rate Limiting'],
['12','User Enumeration وAccount Discovery وInconsistent Error Messages'],
['13','JWT Validation وToken Lifecycle وWeak Signing Configuration'],
['14','OAuth 2.0 وOpenID Connect وSAML Misconfiguration'],
['15','MFA Weaknesses وInsecure Account Lockout Controls'],
['16','API Security وObject-Level Authorization وFunction-Level Authorization'],
['17','GraphQL Security Configuration وExcessive Query Complexity'],
['18','CORS Misconfiguration وOrigin Validation وUnsafe postMessage'],
['19','WebSocket Security وMissing Origin Validation وMessage Authorization'],
['20','HTTP Request Smuggling وResponse Splitting'],
['21','Host Header Injection وHTTP Method وVerb Misconfiguration'],
['22','Cache Poisoning وWeb Cache Deception وCache Control Errors'],
['23','HTTP Parameter Pollution وParameter Tampering'],
['24','Race Conditions وTOCTOU وConcurrency Control'],
['25','Business Logic Flaws وWorkflow Bypass وImproper State Validation'],
['26','Mass Assignment وImproper Object Binding'],
['27','Insecure Deserialization وUnsafe Object Reconstruction'],
['28','Prototype Pollution وClient-Side Object Manipulation'],
['29','Regular Expression Denial of Service (ReDoS)'],
['30','Integer Overflow وNumeric Boundary Validation'],
['31','Information Disclosure وVerbose Errors وStack Traces'],
['32','Exposed Source Maps وDebug Endpoints وDiagnostic Interfaces'],
['33','Sensitive Files وBackup Exposure وRepository Metadata Exposure'],
['34','Cloud Storage Permissions وPublic Resource Exposure'],
['35','Hardcoded Secrets وAPI Key Exposure وCredential Leakage'],
['36','CI/CD Pipeline Security وBuild Artifact Exposure'],
['37','Dependency Risks وOutdated Components وSupply Chain Weaknesses'],
['38','Weak Randomness وPredictable Tokens وInsufficient Entropy'],
['39','Timing Side Channels وInconsistent Cryptographic Error Handling'],
['40','Security Misconfiguration وDefault Settings وUnnecessary Services'],
['41','Default Credentials وWeak Administrative Access Controls'],
['42','Directory Listing وUnintended Resource Discovery'],
['43','Security Headers وCSP وHSTS وFrame Ancestors'],
['44','Subresource Integrity وMixed Content وContent-Type Sniffing'],
['45','TLS Configuration وCertificate Validation وWeak Protocol Settings'],
['46','DNS Security وDangling DNS Records وSubdomain Takeover Risk'],
['47','Open Redirect وUnvalidated Redirect Destinations'],
['48','Cookie Security وSecure وHttpOnly وSameSite Attributes'],
['49','Local Storage وClient-Side Sensitive Data Handling'],
['50','Webhook Authentication وSignature Validation وReplay Protection'],
['51','Email Header Injection وEmail Configuration Weaknesses'],
['52','CSV Formula Injection وUnsafe Data Export'],
['53','Logging وMonitoring Gaps وAudit Trail Integrity'],
['54','Backup وRestore Security وRecovery Configuration'],
['55','Availability Risks وResource Exhaustion وImproper Request Limits'],
['56','Privacy Controls وSensitive Data Retention وExcessive Data Exposure'],
['57','Multi-Tenant Isolation وCross-Tenant Data Access'],
['58','File Download Controls وContent-Disposition وUnsafe Preview'],
['59','Mobile-Web API Integration وDeep Link Validation'],
['60','Third-Party Integration Permissions وOverprivileged API Scopes']
];
const list=document.getElementById('scopeList');
const scopeCount=document.getElementById('scopeCount');
const scopeEmpty=document.getElementById('scopeEmpty');
function renderScope(q=''){
 const query=q.trim().toLocaleLowerCase();
 const rows=categories.filter(x=>x.join(' ').toLocaleLowerCase().includes(query));
 list.innerHTML=rows.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('');
 scopeCount.textContent=`${rows.length} من ${categories.length} فئة`;
 scopeEmpty.hidden=rows.length!==0;
}
renderScope();
document.getElementById('scopeSearch').addEventListener('input',e=>renderScope(e.target.value));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
const choice=document.getElementById('contactChoice');
document.querySelectorAll('.plan-btn').forEach(btn=>btn.addEventListener('click',()=>{
 const name=btn.dataset.plan;
 const msg=`مرحباً، أرغب في الاستعلام عن ${name} من موقع Tito Sploit. أرجو تزويدي بالتفاصيل والخطوات التالية.`;
 document.getElementById('choiceTitle').textContent=`التواصل بخصوص: ${name}`;
 document.getElementById('choiceWa').href=`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
 document.getElementById('choiceTg').href=`https://t.me/${tg}?text=${encodeURIComponent(msg)}`;
 document.getElementById('choiceMail').href=`mailto:${email}?subject=${encodeURIComponent('استفسار عن '+name)}&body=${encodeURIComponent(msg)}`;
 choice.hidden=false;choice.scrollIntoView({behavior:'smooth',block:'center'});
}));
document.getElementById('closeChoice').addEventListener('click',()=>choice.hidden=true);
// Gentle scroll response: the 3D brand mark settles slightly downward as the visitor scrolls.
(()=>{
 const stage=document.getElementById('heroLogoStage');
 const logo=document.getElementById('heroLogo');
 if(!stage||!logo) return;
 let ticking=false;
 const update=()=>{
   const rect=stage.getBoundingClientRect();
   const progress=Math.max(0,Math.min(1,(window.innerHeight-rect.top)/(window.innerHeight+rect.height)));
   const settle=progress*22;
   logo.style.transform=`translate3d(0,${settle}px,0) rotateX(${3-progress*1.5}deg) rotateY(${-5+progress*2}deg)`;
   ticking=false;
 };
 window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true;}},{passive:true});
 stage.addEventListener('pointermove',e=>{
   const r=stage.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
   logo.style.transform=`translate3d(${x*7}px,${y*7}px,0) rotateX(${3-y*5}deg) rotateY(${-5+x*7}deg)`;
 });
 stage.addEventListener('pointerleave',update);
 update();
})();
