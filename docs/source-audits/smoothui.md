# SmoothUI — تحليل مكتبة الحركة والمكونات

## ما يستحق إعادة التنفيذ من الصفر

- تقسيم الكتالوج إلى primitives وcomponents وblocks وtemplates.
- مكونات دلالية مع keyboard navigation وfocus management وARIA عند الحاجة.
- نظام حركة صغير: transform/opacity، spring خفيف، stagger محدود، ونسخة reduced-motion.
- CLI/registry كمفهوم لتثبيت المصدر داخل مشروع المستخدم، مع tokens قابلة للتخصيص.
- فئات تفاعلية يمكن تنفيذها أصلًا: tabs، dialogs، accordion، card stack، tilt، parallax، scroll reveal، وshader تجريدي جديد.

## الحقوق

مستودع SmoothUI الرسمي يعلن MIT، لذلك يمكن استخدام كود ذلك المستودع المحدد مع إبقاء إشعار الحقوق ونص MIT. لا يعني ذلك أن صور الموقع أو شخصية Smoothy أو الشعارات أو النصوص أو الأصول الخارجية مشمولة تلقائيًا. افحص الملف والتبعية قبل نسخها.

## وصفة Kayan الأصلية

ابدأ بـHTML دلالي وCSS tokens، ثم أضف Motion عند الحاجة. اجعل كل مؤثر بصري منفصلًا عن الحالة الوظيفية، واختبر 100–400ms بحسب التعقيد، وأوقف المؤثرات عند `prefers-reduced-motion`.
