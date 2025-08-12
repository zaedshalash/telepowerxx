# 🚀 دليل النشر على Netlify

## المتطلبات الأساسية

1. **حساب Netlify** - سجل في [netlify.com](https://netlify.com)
2. **مستودع Git** - ارفع الكود إلى GitHub أو GitLab
3. **مفاتيح API** - احصل على المفاتيح المطلوبة

## المتغيرات البيئية المطلوبة

أنشئ ملف `.env.local` في مجلد المشروع وأضف:

```env
# Google AI API Key for Genkit AI features
GOOGLE_AI_API_KEY=your_google_ai_api_key_here

# Google Maps API Key for map features
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# Firebase Configuration (if using Firebase)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## طريقة النشر

### الطريقة الأولى: عبر واجهة Netlify

1. **اذهب إلى Netlify**:
   - افتح [netlify.com](https://netlify.com)
   - سجل دخولك

2. **أنشئ موقع جديد**:
   - اضغط على "New site from Git"
   - اختر مزود Git (GitHub/GitLab)
   - اختر المستودع الخاص بك

3. **اضبط إعدادات البناء**:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Node version**: `18` (أو أحدث)

4. **أضف المتغيرات البيئية**:
   - اذهب إلى Site settings > Build & deploy > Environment
   - أضف جميع المتغيرات من ملف `.env.local`

5. **انشر الموقع**:
   - اضغط "Deploy site"
   - انتظر حتى يكتمل البناء

### الطريقة الثانية: عبر Netlify CLI

```bash
# ثبت Netlify CLI
npm install -g netlify-cli

# سجل دخولك
netlify login

# ابدأ المشروع
netlify init

# انشر للمنتج
netlify deploy --prod
```

## حل المشاكل الشائعة

### مشكلة: فشل في البناء
- تأكد من أن جميع المتغيرات البيئية محددة
- تحقق من أن Node.js version 18+ مثبت
- تأكد من أن جميع التبعيات مثبتة

### مشكلة: الأخطاء في Console
- تحقق من أن مفاتيح API صحيحة
- تأكد من أن CORS مضبوط بشكل صحيح

### مشكلة: الصفحات لا تعمل
- تحقق من إعدادات redirects في `netlify.toml`
- تأكد من أن جميع المسارات صحيحة

## اختبار الموقع

بعد النشر:
1. اختبر الصفحة الرئيسية
2. اختبر تسجيل الدخول
3. اختبر لوحة التحكم
4. اختبر الخرائط والرسوم البيانية
5. اختبر ميزات AI

## الدعم

إذا واجهت أي مشاكل:
1. تحقق من logs البناء في Netlify
2. راجع console المتصفح للأخطاء
3. تأكد من أن جميع التبعيات محدثة
