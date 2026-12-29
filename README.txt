مشروع متجر مجموعة سنجو
index.html: المتجر | syngo.html: لوحة التحكم | shared.js: إعدادات Firebase والبيانات الافتراضية | style.css: التصميم | sanju-logo.png: الشعار
التشغيل: ارفع كل الملفات معاً إلى مجلد واحد في الاستضافة، واحذف admin.html القديم من الاستضافة.
الدخول: حساب المشرف في Firebase Authentication (مشروع wallet-dcd19).
المتبقي: ضبط قواعد Firestore و Storage (القراءة للجميع، الكتابة لحساب المشرف فقط)، ثم تجربة المتجر واللوحة.
ملاحظة: الدفع بـ QR يدوي، ولا يتحقق الموقع من استلام المبلغ.

خطوات الحماية بالترتيب:
1) انسخ القواعد الحالية في Firebase واحفظها. إذا كان المشروع يخدم تطبيقاً آخر فلا تنشر الملف كما هو، لأنه يمنع كل ما لم يُذكر فيه.
2) Authentication > Users: انسخ UID حساب المشرف.
3) Firestore > Data: أنشئ مجموعة admins ومستنداً اسمه هو الـ UID (أي حقل، مثل role = admin).
4) Firestore > Rules: الصق firestore.rules ثم Publish.
5) إن كنت تستخدم Storage: الصق storage.rules في Storage > Rules.
