const $ = id => document.getElementById(id);

const defaults = [
  { id: 1, name: 'اشتراك لمرة واحدة', price: '$49', note: 'USD / مرة واحدة', sort_order: 1 },
  { id: 2, name: 'اشتراك شهري', price: '$999', note: 'USD / شهرياً', sort_order: 2 },
  { id: 3, name: 'اشتراك سنوي', price: '$9,999', note: 'USD / سنوياً', sort_order: 3 },
  { id: 4, name: 'عقد مخصص مفتوح', price: 'حسب الاتفاق', note: 'نطاق مخصص', sort_order: 4 }
];

let supabase;
let currentPlans = [];

function showMessage(message) {
  $('loginMsg').textContent = message;
}

function isConfigured() {
  return window.SUPABASE_URL &&
    window.SUPABASE_PUBLISHABLE_KEY &&
    window.SUPABASE_ADMIN_USER_ID &&
    window.supabase?.createClient;
}

function isAdmin(user) {
  return user && user.id === window.SUPABASE_ADMIN_USER_ID;
}

function showDashboard() {
  $('login').classList.add('hidden');
  $('dashboard').classList.remove('hidden');
}

function showLogin() {
  $('dashboard').classList.add('hidden');
  $('login').classList.remove('hidden');
}

async function loadPlans() {
  const { data, error } = await supabase
    .from('site_plans')
    .select('id,name,price,note,sort_order')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  currentPlans = data || [];
  draw();
}

function draw() {
  $('fields').innerHTML = currentPlans.map((plan) => `
    <div class="field">
      <label>${plan.sort_order}. ${plan.name}</label>
      <input data-id="${plan.id}" value="${String(plan.price).replaceAll('"', '&quot;')}" aria-label="السعر">
    </div>
  `).join('');
}

async function enter() {
  if (!isConfigured()) {
    showMessage('إعداد Supabase غير مكتمل. راجع ملف supabase-config.js.');
    return;
  }

  const email = $('email').value.trim();
  const password = $('pass').value;
  if (!email || !password) {
    showMessage('أدخل البريد الإلكتروني وكلمة المرور.');
    return;
  }

  $('loginBtn').disabled = true;
  showMessage('جارٍ التحقق من بيانات الدخول...');

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  $('loginBtn').disabled = false;

  if (error) {
    showMessage('تعذر تسجيل الدخول. تحقق من البريد وكلمة المرور.');
    return;
  }

  if (!isAdmin(data.user)) {
    await supabase.auth.signOut();
    showMessage('هذا الحساب غير مصرح له بإدارة الموقع.');
    return;
  }

  try {
    await loadPlans();
    showDashboard();
    showMessage('');
  } catch (err) {
    showMessage('تم تسجيل الدخول، لكن تعذر تحميل الخطط. راجع إعداد جدول site_plans وسياسات RLS.');
  }
}

async function savePlans() {
  const inputs = [...document.querySelectorAll('#fields input[data-id]')];
  $('status').textContent = 'جارٍ حفظ التغييرات...';

  for (const input of inputs) {
    const { error } = await supabase
      .from('site_plans')
      .update({ price: input.value.trim() })
      .eq('id', Number(input.dataset.id));

    if (error) {
      $('status').textContent = 'لم يكتمل الحفظ. تحقق من صلاحيات RLS واتصال المشروع.';
      return;
    }
  }

  $('status').textContent = 'تم حفظ الأسعار في قاعدة البيانات، وستظهر للزوار بعد تحديث الموقع.';
}

async function resetPlans() {
  for (const plan of defaults) {
    const { error } = await supabase
      .from('site_plans')
      .update({ name: plan.name, price: plan.price, note: plan.note, sort_order: plan.sort_order })
      .eq('id', plan.id);

    if (error) {
      $('status').textContent = 'تعذرت استعادة القيم الافتراضية. تحقق من صلاحيات RLS.';
      return;
    }
  }

  await loadPlans();
  $('status').textContent = 'تمت استعادة القيم الافتراضية في قاعدة البيانات.';
}

async function init() {
  if (!isConfigured()) {
    showMessage('ملف supabase-config.js غير مكتمل أو مكتبة Supabase لم تُحمّل.');
    return;
  }

  supabase = window.supabase.createClient(
    window.SUPABASE_URL,
    window.SUPABASE_PUBLISHABLE_KEY
  );

  $('loginBtn').addEventListener('click', enter);
  $('pass').addEventListener('keydown', event => {
    if (event.key === 'Enter') enter();
  });
  $('email').addEventListener('keydown', event => {
    if (event.key === 'Enter') enter();
  });

  $('logout').addEventListener('click', async () => {
    await supabase.auth.signOut();
    $('pass').value = '';
    showLogin();
  });

  $('save').addEventListener('click', savePlans);
  $('reset').addEventListener('click', resetPlans);

  const { data: { session } } = await supabase.auth.getSession();
  if (session?.user && isAdmin(session.user)) {
    try {
      await loadPlans();
      showDashboard();
    } catch {
      showMessage('تعذر تحميل الخطط. راجع جدول site_plans وسياسات RLS.');
    }
  } else if (session?.user) {
    await supabase.auth.signOut();
    showMessage('هذا الحساب غير مصرح له بإدارة الموقع.');
  }
}

init();
