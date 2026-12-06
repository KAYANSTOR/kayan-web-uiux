# reactjs18-3d-portfolio — تحليل UI/UX

## ما يستحق إعادة التنفيذ من الصفر

- قصة portfolio أحادية الصفحة: Hero ثم About ثم Experience ثم Tech ثم Works ثم Feedback ثم Contact.
- فصل المشاهد ثلاثية الأبعاد إلى وحدات مستقلة: desktop، planet، stars، مع حالة تحميل وفallback.
- timeline للخبرة وبطاقات أعمال ذات تفاعل خفيف، مع section wrapper موحد للتباعد.
- استخدام React + TypeScript + Vite + Three.js أو React Three Fiber + Tailwind كتركيبة عملية.
- تحسين 3D عبر lazy loading وتقليل `devicePixelRatio` وإيقاف الرسم خارج viewport وتوفير صورة ثابتة عند غياب WebGL.

## ما لا ينسخ

المستودع يعلن MIT، لكن نماذج `desktop_pc` و`planet` لها ملفات CC-BY-4.0 وإسناد مستقل. لا تُنسخ النماذج أو الصور أو الشعار أو النصوص أو بيانات المشاريع دون تدقيق منفصل. MIT للمستودع لا يغطي تلقائيًا EmailJS أو الخطوط أو الأصول الخارجية.

## وصفة Kayan الأصلية

استخدم مشهدًا تجريديًا جديدًا، ألوانًا وهوية مختلفة، بيانات أعمال من كتابة Kayan، وبديلًا ثابتًا للمشهد. أضف labels وfocus واضحًا وreduced-motion واختبر الهاتف قبل جعل 3D جزءًا من Hero.
