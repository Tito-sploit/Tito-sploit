const phone='201277382626', tg='titosploit', email='elsayedm0hamed19850@gmail.com';
const plans=[['اشتراك لمرة واحدة','$49','USD / مرة واحدة'],['اشتراك شهري','$999','USD / شهرياً'],['اشتراك سنوي','$9,999','USD / سنوياً'],['عقد مخصص مفتوح','حسب الاتفاق','نطاق مخصص']];
const categories=[
['01','IDOR وBroken Access Control — التحكم في الوصول والوصول غير المصرح للموارد'],
['02','Injection — SQL / NoSQL / LDAP / XPath / OS Command / Code / Header / CRLF / Log'],
['03','XSS — Reflected / Stored / DOM-based، وCross-Site Script Inclusion (XSSI)'],
['04','CSRF وClickjacking وTabnabbing وReverse Tabnabbing وDrag & Drop'],
['05','SSRF وXXE وXML Bomb وServer-Side Includes (SSI) وExpression Language Injection'],
['06','SSTI وTemplate Injection وFile Inclusion (LFI / RFI / Wrappers) وPath Traversal'],
['07','Unrestricted File Upload وMIME Sniffing وContent-Type Validation وZip Slip'],
['08','Authentication & Session — ضعف المصادقة، كلمات المرور، تثبيت/اختطاف الجلسات، Account Takeover'],
['09','Brute Force وCredential Stuffing وRate Limiting وUser/Email Enumeration'],
['10','JWT Weaknesses وOAuth Misconfiguration وSAML وMFA وAccount Lockout'],
['11','Insecure API — BOLA / BFLA وGraphQL Introspection / Depth / Batching'],
['12','CORS Misconfiguration وInsecure postMessage وWebSocket Hijacking وCSWSH'],
['13','HTTP Request Smuggling / Response Splitting وHost Header Injection وHTTP Verb Tampering'],
['14','Cache Poisoning وWeb Cache Deception وHTTP Parameter Pollution وParameter Tampering'],
['15','Race Conditions وBusiness Logic Flaws وMass Assignment وPayment / Coupon Logic'],
['16','Insecure Deserialization وPrototype Pollution وReDoS وInteger Overflow'],
['17','Information Disclosure — Stack Traces وSource Maps وSwagger وphpinfo وserver-status'],
['18','Exposed .env / .git / Backups / Admin Panels / phpMyAdmin / Cloud Storage'],
['19','Hardcoded Secrets وCI/CD Secrets Leak وDependency Confusion وSupply Chain Risks'],
['20','Weak Randomness وPredictable Resource Locations وTiming Attacks وPadding Oracle'],
['21','Security Misconfiguration وDefault Credentials وDirectory Listing وForced Browsing'],
['22','Sensitive Data Exposure وlocalStorage وCookie Tossing وInsecure Cookies'],
['23','Missing Security Headers وSRI وMixed Content وWeak SSL/TLS'],
['24','DNS Rebinding وSubdomain Takeover وOpen Redirect وUnsafe Redirect'],
['25','Webhook Signature Validation وEmail Header Injection وCSV Formula Injection'],
['26','DoS / DDoS Risks وInsufficient Logging & Monitoring وInsecure Backup / Restore']
];
const list=document.getElementById('scopeList');
function renderScope(q=''){const rows=categories.filter(x=>x.join(' ').toLowerCase().includes(q.toLowerCase()));list.innerHTML=rows.map(x=>`<div class="scope-item"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');document.getElementById('scopeCount').textContent=`${rows.length} فئة`;}
renderScope();document.getElementById('scopeSearch').addEventListener('input',e=>renderScope(e.target.value));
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

// تحميل الأسعار المنشورة من Supabase. المفتاح Publishable عام بطبيعته؛
 // لا تضع هنا أي Secret key أو service_role.
(async function loadPublishedPlans() {
  if (!window.supabase?.createClient ||
      !window.SUPABASE_URL ||
      !window.SUPABASE_PUBLISHABLE_KEY) return;

  const client = window.supabase.createClient(
    window.SUPABASE_URL,
    window.SUPABASE_PUBLISHABLE_KEY
  );

  const { data, error } = await client
    .from('site_plans')
    .select('name,price,note,sort_order')
    .order('sort_order', { ascending: true });

  if (error || !data?.length) return;

  const cards = document.querySelectorAll('#plans .plan');
  data.forEach((plan, index) => {
    const card = cards[index];
    if (!card) return;
    const title = card.querySelector('h3');
    const price = card.querySelector('.price strong');
    const note = card.querySelector('.price small');
    const button = card.querySelector('.plan-btn');
    if (title) title.textContent = plan.name;
    if (price) price.textContent = plan.price;
    if (note) note.textContent = plan.note;
    if (button) button.dataset.plan = plan.name;
  });
})();
