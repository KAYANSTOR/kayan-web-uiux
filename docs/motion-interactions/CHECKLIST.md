# Motion & Interaction Review Checklist

## قبل التنفيذ

- [ ] ما الحالة التي تشرحها الحركة؟
- [ ] هل يمكن فهم المحتوى بدونها؟
- [ ] هل الحركة مطلوبة لكل المستخدمين أم للـpointer فقط؟
- [ ] هل توجد نسخة ثابتة للأصل أو المشهد الثقيل؟

## أثناء التنفيذ

- [ ] استخدام عنصر HTML دلالي (`button`, `a`, `dialog`, `nav`).
- [ ] `useReducedMotion` أو media query مع حالة نهائية فورية.
- [ ] الحركة على `transform` و`opacity` قدر الإمكان.
- [ ] لا يوجد `will-change` دائم بلا قياس.
- [ ] كل listener أو observer يُزال عند unmount.
- [ ] hover ليس قناة الوصول الوحيدة.
- [ ] keyboard وfocus وEscape وArrow keys تعمل حسب نوع المكوّن.
- [ ] autoplay يتوقف عند focus/hover ويملك pause.

## قبل الدمج

- [ ] تحقق من 320px و768px و1280px.
- [ ] جرّب keyboard-only وVoiceOver/NVDA إن أمكن.
- [ ] جرّب `prefers-reduced-motion: reduce`.
- [ ] افحص LCP وCLS وINP وFPS إن وجدت Canvas/WebGL.
- [ ] لا توجد حركة تسبب scroll hijacking أو دوارًا أو ومضات.
- [ ] الأصول الخارجية والتبعيات موثقة في `licenses/`.
