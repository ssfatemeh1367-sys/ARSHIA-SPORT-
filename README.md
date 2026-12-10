# ARSHIA SPORT

اپ فارسی پیش‌بینی و تحلیل مسابقات فوتبال؛ نسخه وب/PWA و پوسته اندروید.

## اجرا
1. Node.js 20+
2. `npm install`
3. `cp .env.example .env` و مقدار `FOOTBALL_API_KEY` را در سرور تنظیم کنید.
4. `npm start`
5. مرورگر: `http://localhost:3000`

## ساخت APK
در GitHub به Actions بروید و workflow با نام **Build Android APK** را اجرا کنید. فایل APK در بخش Artifacts همان اجرا قرار می‌گیرد.

## نکته مهم داده‌ها
برای مسابقات واقعی، سرور باید روی یک هاست عمومی deploy شود و متغیر `FOOTBALL_API_KEY` فقط در Environment Variables/Secrets همان هاست قرار بگیرد. کلید را در فایل‌های فرانت‌اند یا GitHub commit نکنید. اگر آدرس API تنظیم نشود، برنامه حالت نمایشی را نشان می‌دهد و داده‌ها واقعی نیستند.

## تنظیم آدرس سرور در APK
در GitHub Actions متغیر Repository Variable با نام `VITE_API_BASE` را برابر آدرس عمومی سرور (بدون اسلش انتهایی) قرار دهید. اگر خالی باشد، APK در حالت نمایشی اجرا می‌شود.
