# أنماط Kayan المستخلصة من المصادر

هذه أنماط أصلية مكتوبة لهذا المستودع، وليست نسخًا من أي مصدر.

## 1. Browse-to-build

يبدأ المستخدم بفئة أو بحث، يرى بطاقة، يفتح تفاصيل، ثم ينسخ أمر تثبيت أو يحفظ الأصل. يجب أن تعرض البطاقة `license` و`redistributable` بدل رقم غامض.

## 2. Motion contract

كل مكوّن متحرك يعرّف: الحالة الأساسية، trigger، مدة، easing، reduced-motion، وإيقاف الحركة. الحركة لا تغيّر قابلية الوصول ولا تخفي المحتوى.

## 3. 3D budget

كل مشهد 3D يملك poster ثابتًا، حجمًا أقصى للأصل، lazy load، حدودًا لـpixel ratio، إيقافًا عند الخروج من viewport، وبديلًا نصيًا أو ثابتًا.

## 4. Project overlay

بطاقة المشروع رابط دلالي. التفاصيل صفحة أو dialog مع عنوان واضح، زر إغلاق، استعادة التركيز، ودعم زر Escape. لا تستخدم overlay لإخفاء التنقل أو القراءة.

## 5. Reference metadata

```json
{
  "name": "Original Kayan pattern",
  "category": "motion",
  "license": "MIT",
  "source_type": "original-reimplementation",
  "reduced_motion": true,
  "keyboard": true
}
```
