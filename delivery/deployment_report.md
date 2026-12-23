# تقرير نشر الموقع

**تاريخ النشر:** 23 ديسمبر 2026  
**الرابط العام:** https://mohabbahaa11-star.github.io/agricultural-biotechnology-career-academy/  
**منصة الاستضافة:** GitHub Pages  
**نوع الموقع:** Static HTML/CSS/JavaScript  
**المستودع:** https://github.com/mohabbahaa11-star/agricultural-biotechnology-career-academy

## التأكيد

- الرابط HTTPS عام ويعمل خارج الشبكة المحلية.
- حالة GitHub Pages: `built`.
- HTTPS مفعل.
- المستودع عام.
- الصفحة الرئيسية رجعت HTTP 200.
- ملف JavaScript وCSS والصورة الرجعت HTTP 200.
- PDF رجع HTTP 200 بنوع application/pdf.
- DOCX رجع HTTP 200 بنوع Microsoft Word 2007.

## اختبار الرابط المنشور

تم اختبار أقسام:

- الصفحة الرئيسية
- Export Workflow
- Microbiology Lab
- Chemistry Lab
- Laboratory Equipment
- Practical Training
- Export Requirements
- Crop and Market Table
- Job Interviews
- Mock Interviews
- Resources
- المستندات
- الاختبارات والقياس

نتائج الاختبار:

- جميع المسارات أعطت عنوانًا ومحتوى قابلًا للعرض.
- بحث MSA في الميكروبيولوجي أعاد اختبار Salmonella.
- بحث الكيمياء أعاد اختبارات مرتبطة بـ LC-MS/MS.
- محاكاة المعمل Virtual Laboratory أعطت نتيجة 2/2.
- لا توجد صور معطلة في المسارات المختبرة.
- لم تسجل أخطاء JavaScript في Chrome Console خلال الاختبار.
- عرض 390×844: لا تجاوز أفقي، عنوان الموبايل ظاهر، والقائمة المنسدلة تفتح وتغلق.
- عرض 430 بكسل: القائمة المنسدلة أظهرت الحالة المفتوحة وحماية العرض من التجاوز.
- الاختبار التعليمي قفل الخيارات بعد الإجابة وأظهر التصحيح الفوري.
- خطة السبعة أيام حفظت اختيار اليوم في localStorage.
- PDF وDOCX وMarkdown للمرجع ظهرت كروابط موارد.

## Android وiPhone

تمت محاكاة عرض شاشة موبايل وشروط اللمس في Chrome Headless بعرضي 390 و430 بكسل. لم يتم اختبار Safari iPhone الحقيقي، لكن التصميم RTL والـCSS غير معتمد على خصائص خاصة بـSafari، ويستخدم عناصر HTML وCSS القياسية.

## تحديث الموقع مستقبلًا

من مجلد المشروع:

```bash
git add -A
git commit -m "Update academy"
git push origin main
```

GitHub Pages يعيد البناء تلقائيًا من الفرع main بعد الدفع. يمكن الاستعلام عن حالة الموقع من المستودع ثم انتظار اكتمال البناء.

## مشاكل متبقية

- لا يمكن هذا التقرير إثبات أن الإعلانات الوظيفية أو الاشتراطات الحالية محدثة لحظة التصفح؛ تحتاج مراجعة المصادر الرسمية دورية.
- حدود الملوثات ومتبقيات المبيدات لا تظهر كحدود رقمية مخترعة؛ يجب إدخال الرقم بمرجع رسمي وحالة تحقق.
- لم يتم اختبار Safari iPhone عبر جهاز/محاكاة WebKit حقيقي، فقط محاكاة حجم شاشة وChrome.
- تحديثات الكود يتم نشرها في GitHub Pages فقط بعد اكتمال بناء المصدر.
