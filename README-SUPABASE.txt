
# Tito Sploit — Supabase Auth patch

هذه حزمة تعديل لربط لوحة الإدارة بـ Supabase Auth وحفظ الأسعار في قاعدة البيانات.
ليست نسخة كاملة من الموقع؛ احتفظ بملف styles.css وبقية ملفات الموقع الأصلية.

## 1) إعداد supabase-config.js
افتح الملف وضع:
- Project URL
- Publishable key (أو anon key القديم)
- UUID الخاص بحساب المدير من Authentication > Users

المفتاح Publishable/anon عام ومخصص للمتصفح. لا تضع Secret key أو service_role أو كلمة المرور في هذا الملف.

## 2) إعداد قاعدة البيانات
افتح Supabase > SQL Editor، والصق محتوى `supabase-setup.sql`.
استبدل `PASTE_ADMIN_USER_UUID_HERE` بمعرّف UID لحساب المدير قبل التنفيذ.

## 3) إعداد تسجيل الدخول
في Supabase > Authentication > Settings، عطّل التسجيل العام (Allow new users to sign up) إذا لم تكن تحتاجه.
احتفظ بحساب المدير الذي أنشأته.

## 4) رفع الملفات
استبدل ملفات `admin.html`, `admin.js`, `index.html`, `app.js` بنسخ هذه الحزمة.
ضع `supabase-config.js` بجانبها، ثم ارفع الملفات إلى الاستضافة.
لا ترفع أي ملف يحتوي Secret key أو service_role.

## 5) اختبار
- افتح admin.html وسجّل الدخول ببريد وكلمة مرور مستخدم Supabase.
- يجب أن يطابق UID المستخدم قيمة SUPABASE_ADMIN_USER_ID.
- غيّر سعر خطة واحفظ.
- افتح الموقع العام وتحقق من ظهور السعر بعد التحديث.

ملاحظة: سياسة RLS تسمح للزوار بقراءة الأسعار فقط، وتسمح بالتعديل لمعرّف المدير المحدد في SQL.
