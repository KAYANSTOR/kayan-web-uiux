# الحركة والتفاعل

ابدأ بـ CSS transition ثم Web Animations API. استخدم Motion أو React Spring عندما تحتاج spring physics أو gesture أو layout transitions. استخدم Lottie فقط عندما يكون الأصل الفني مرخصًا وقابلًا لإعادة التوزيع.

## قواعد

- الحركة لا تخفي المعلومات ولا تمنع الإلغاء.
- لا تستخدم scroll hijacking افتراضيًا.
- استمع إلى `prefers-reduced-motion` أو عطّل الحركة بالكامل.
- حرّك `transform` و`opacity` غالبًا لتقليل إعادة التخطيط.
- احفظ التركيز عند فتح وإغلاق Dialog وPopover.

## مثال CSS

```css
.card { transition: transform 240ms cubic-bezier(.2,.8,.2,1); }
.card:hover { transform: translateY(-4px); }
@media (prefers-reduced-motion: reduce) { .card { transition: none; } }
```
