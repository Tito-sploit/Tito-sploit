const $ = id => document.getElementById(id);

const defaults = [
  { id: 1, name: 'اشتراك لمرة واحدة', price: '$49', note: 'USD / مرة واحدة', sort_order: 1 },
  { id: 2, name: 'اشتراك شهري', price: '$999', note: 'USD / شهرياً', sort_order: 2 },
  { id: 3, name: 'اشتراك سنوي', price: '$9,999', note: 'USD / سنوياً', sort_order: 3 },
  { id: 4, name: 'عقد مخصص مفتوح', price: 'حسب الاتفاق', note: 'نطاق مخصص', sort_order: 4 }
];

let supabase;
let currentPlans = [];

function showLoginMessage(message) {
  $('loginMsg').textContent = message;
}

function showStatus(message) {
  $('status').textContent = message;
}

function isConfigured() {
  return Boolean(
    window.SUPABASE_URL &&
    window.SUPABASE_PUBLISHABLE_KEY &&
    window.SUPABASE_ADMIN_USER_ID &&
    window.supabase &&
    window.supabase.createClient
  );
}

function isAdmin(user) {
  return Boolean(
    user &&
    user.id.toLowerCase() ===
    window.SUPABASE_ADMIN_USER_ID.toLowerCase()
  );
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

  if (!data || data.length === 0) {
    throw new Error('لا توجد خطط في جدول site_plans');
  }

  currentPlans = data;
  drawPlans();
}

function drawPlans() {
  const container = $('fields');
  container.replaceChildren();

  currentPlans.forEach(plan => {
    const field = document.createElement('div');
    field.className = 'field';

    const label = document.createElement('label');
    label.textContent = `${plan.sort_order}. ${plan.name}`;

    const input = document.createElement('input');
    input.type = 'text';
    input.value = plan.price ?? '';
    input.dataset.id = plan.id;
    input.setAttribute('aria-label', `سعر ${plan.name}`);

    field.append(label, input);
    container.appendChild(field);
  });
}

async function enter() {
  if (!isConfigured()) {
    showLoginMessage(
      'إعداد Supabase غير مكتمل. راجع ملف supabase-config.js.'
    );
    return;
  }

  const email = $('email').value.trim();
  const password = $('pass').value;

  if (!email || !password) {
    showLoginMessage('أدخل البريد الإلكتروني وكلمة المرور.');
    return;
  }

  $('loginBtn').disabled = true;
  showLoginMessage('جارٍ التحقق من بيانات الدخول...');

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      showLoginMessage('فشل تسجيل الدخول. تحقق من البريد وكلمة المرور.');
      return;
    }

    if (!isAdmin(data.user)) {
      await supabase.auth.signOut();
      showLoginMessage('هذا الحساب غير مصرح له بإدارة الموقع.');
      return;
    }

    await loadPlans();
    showDashboard();
    showLoginMessage('');

  } catch (error) {
    console.error(error);
    showLoginMessage(
      'حدث خطأ أثناء تحميل الخطط. تأكد من إعداد جدول site_plans وسياسات RLS.'
    );
  } finally {
    $('loginBtn').disabled = false;
  }
}

async function savePlans() {
  const inputs = document.querySelectorAll('#fields input[data-id]');

  if (!inputs.length) {
    showStatus('لا توجد أسعار لحفظها.');
    return;
  }

  $('save').disabled = true;
  showStatus('جارٍ حفظ التغييرات...');

  try {
    for (const input of inputs) {
      const { data, error } = await supabase
        .from('site_plans')
        .update({ price: input.value.trim() })
        .eq('id', Number(input.dataset.id))
        .select('id');

      if (error) throw error;

      if (!data || data.length === 0) {
        throw new Error('لم يتم تحديث أي صف. تحقق من صلاحيات RLS ومعرّف المدير.');
      }
    }

    await loadPlans();
    showStatus('تم حفظ الأسعار بنجاح في قاعدة البيانات.');

  } catch (error) {
    console.error(error);
    showStatus('فشل الحفظ: ' + (error.message || 'تحقق من اتصال Supabase والصلاحيات.'));
  } finally {
    $('save').disabled = false;
  }
}

async function resetPlans() {
  if (!confirm('هل تريد استعادة الأسعار الافتراضية؟')) return;

  $('reset').disabled = true;
  showStatus('جارٍ استعادة الأسعار...');

  try {
    for (const plan of defaults) {
      const { data, error } = await supabase
        .from('site_plans')
        .update({
          name: plan.name,
          price: plan.price,
          note: plan.note,
          sort_order: plan.sort_order
        })
        .eq('id', plan.id)
        .select('id');

      if (error) throw error;

      if (!data || data.length === 0) {
        throw new Error('لم يتم تحديث الخطة رقم ' + plan.id);
      }
    }

    await loadPlans();
    showStatus('تمت استعادة الأسعار الافتراضية بنجاح.');

  } catch (error) {
    console.error(error);
    showStatus('تعذرت الاستعادة: ' + (error.message || 'خطأ غير معروف.'));
  } finally {
    $('reset').disabled = false;
  }
}

async function init() {
  if (!isConfigured()) {
    showLoginMessage(
      'لم يتم تحميل إعدادات Supabase. تأكد من ملف supabase-config.js.'
    );
    return;
  }

  supabase = window.supabase.createClient(
    window.SUPABASE_URL,
    window.SUPABASE_PUBLISHABLE_KEY
  );

  $('loginBtn').addEventListener('click', enter);

  $('email').addEventListener('keydown', event => {
    if (event.key === 'Enter') enter();
  });

  $('pass').addEventListener('keydown', event => {
    if (event.key === 'Enter') enter();
  });

  $('save').addEventListener('click', savePlans);
  $('reset').addEventListener('click', resetPlans);

  $('logout').addEventListener('click', async () => {
    await supabase.auth.signOut();
    $('pass').value = '';
    showLogin();
  });

  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    if (data.session?.user) {
      if (!isAdmin(data.session.user)) {
        await supabase.auth.signOut();
        showLoginMessage('هذا الحساب غير مصرح له بإدارة الموقع.');
        return;
      }

      await loadPlans();
      showDashboard();
    }
  } catch (error) {
    console.error(error);
    showLoginMessage('تعذر الاتصال بـ Supabase. أعد تحميل الصفحة.');
  }
}

init();
