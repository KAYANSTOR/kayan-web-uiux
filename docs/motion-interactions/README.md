# دليل Animations & Micro-interactions

مرجع عملي مستخلص من المكونات المضافة إلى `vendor/smoothui` و`vendor/reactjs18-3d-portfolio`. هذا الدليل لا يطلب تفعيل كل المؤثرات في كل صفحة؛ اختَر الحركة التي توضح الحالة أو تحسّن الإحساس بالاستجابة، ثم اختبرها بدون حركة.

## قاعدة الاختيار

1. هل الحركة توضّح تغيير حالة أو علاقة بين عنصرين؟ استخدمها.
2. هل المحتوى مفهوم بدونها؟ يجب أن يكون كذلك.
3. هل تعمل بالكيبورد، اللمس، وقارئ الشاشة؟ إن لم تعمل فهي زخرفة غير جاهزة.
4. هل تحرّك `transform` و`opacity` بدل خصائص تسبب layout؟ إن لم تكن، قِس الأداء.
5. هل لديها نسخة `prefers-reduced-motion`؟ لا تُدمج بدونها.

## دليل الأيقونات المرتبط

لأسماء الحزم، اختيار المكتبة، أمثلة React، الوصولية، والحركة الخاصة بالأيقونات، راجع [دليل مكتبات الأيقونات والحزم](../icons-libraries/README.md).

## فهرس الأنماط

| النمط | الاستخدام | المصدر المرجعي داخل المستودع | المخاطر |
|---|---|---|---|
| Fade/slide reveal | ظهور sections والبطاقات | `reveal-text`, `scroll-reveal-paragraph`, `fadeIn` | لا تجعل الظهور شرطًا للقراءة |
| Stagger | قوائم وبطاقات متتابعة | `Works.tsx`, `motion-loader` | تأخير طويل أو إزعاج بصري |
| Spring response | فتح/إغلاق، drag، press | `motion`, `morph-surface`, `expandable-cards` | bounce مبالغ فيه |
| Hover lift/tilt | بطاقات سطح المكتب | `hover-expand`, `glow-hover-card`, `react-parallax-tilt` | لا تعتمد على hover في الهاتف |
| Magnetic pointer | أزرار CTA مميزة | `magnetic-button`, `magnetic-field` | قد يسبب دوارًا أو مشاكل touch |
| Parallax/depth | hero أو layers | `parallax-layers`, `depth-parallax-words` | scroll jank وmotion sickness |
| Scroll progress | قراءة طويلة أو معرض | `scroll-progress`, `scrollable-card-stack` | اعتراض التمرير |
| Text reveal/scramble | عنوان قصير أو كلمة حالة | `reveal-text`, `scramble-hover`, `rolling-text` | ضعف القراءة والـreduced motion |
| Morph | toggle وicon وsurface | `morph-icon`, `morph-toggle`, `morph-surface` | غموض الحالة |
| Carousel/swipe | مراجعات ووسائط | `reviews-carousel`, `card-swipe-deck` | keyboard/focus وARIA |
| Loading states | انتظار الشبكة أو 3D | `motion-loader`, `page-preloader`, `grid-loader` | لا تجعل loader بلا نص |
| Shader/creative transition | انتقالات تجريبية | `shader-reveal-*`, `sdf-*-transition` | GPU/حرارة/عدم دعم |
| 3D interactive scene | portfolio hero أو عرض منتج | `Ball`, `Earth`, `Stars`, `Computers` | حجم الأصول وWebGL |

## 1. Reveals وظهور المحتوى

استخدم `opacity + translateY` أو `opacity + translateX` عند دخول section. اجعل المسافة صغيرة، وابدأ بالعنصر الأب ثم الأبناء بتتابع محدود. لا تُخفِ عنوان الصفحة أو نصًا يحتاجه قارئ الشاشة.

**إعداد Kayan المقترح:** `160–280ms` للحركة الصغيرة، `easeOut` مخصص، وdelay لا يتجاوز `40–80ms` بين العناصر. في reduced motion: الحالة النهائية فورًا.

```tsx
const reduced = useReducedMotion();
<motion.article
  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={reduced ? { duration: 0 } : { type: "spring", duration: 0.25, bounce: 0.1 }}
/>
```

## 2. Stagger للقوائم والبطاقات

طبّق التتابع على عناصر قليلة فقط، مثل 4–8 بطاقات أولى. لا تجعل شبكة طويلة تنتظر ثواني قبل أن تصبح قابلة للاستخدام. استعمل `index * 0.04` أو قيمة صغيرة ثابتة، وأوقف التتابع في reduced motion.

**مناسب لـ:** أعمال portfolio، نتائج البحث، خطوات onboarding، قائمة features.

**غير مناسب لـ:** جدول كثيف، رسائل خطأ، محتوى عاجل، أو قائمة طويلة جدًا.

## 3. Spring وpress feedback

الـspring مناسب لإحساس الاستجابة في زر أو بطاقة قابلة للفتح. استخدم bounce منخفضًا في UI الإنتاجي. التغيير يجب أن يحدث أيضًا عند `:focus-visible` وkeyboard، لا عند pointer فقط.

- micro press: `100–160ms`.
- open/close: `200–300ms`.
- انتقال مركب: `300–400ms`.
- spring آمن للواجهة: `duration: 0.25`, `bounce: 0.1`.

لا تستخدم spring لحالة خطأ أو تنبيه عاجل إذا كان الارتداد قد يربك المستخدم.

## 4. Hover lift وtilt

`translateY(-2px)` أو shadow أخف غالبًا كافيان. Tilt ثلاثي الأبعاد يستخدم فقط للبطاقات البصرية على أجهزة pointer الدقيقة، ويجب تعطيله للمس والـreduced motion. لا تجعل عنوان البطاقة أو زرها لا يظهر إلا عند hover.

```css
.card { transition: transform 180ms var(--k-ease-standard), border-color 180ms var(--k-ease-standard); }
.card:hover { transform: translateY(-4px); }
@media (prefers-reduced-motion: reduce) { .card { transition: none; } }
```

## 5. Magnetic buttons وcursor effects

المغناطيسية تنقل الزر بقدر صغير نحو المؤشر. استخدمها لـCTA واحد وليس لكل أزرار الصفحة. افحص:

- `matchMedia('(hover: hover) and (pointer: fine)')` قبل تفعيلها.
- لا تعتمد على pointer position للوصول إلى الزر.
- أبقِ مساحة hit target لا تقل عن 44px.
- في touch والكيبورد: زر ثابت بلا cursor effect.
- أوقف listener عند unmount، وخفّض تحديثاته عبر `requestAnimationFrame`.

## 6. Parallax وscroll-linked motion

اجعل العمق خفيفًا، واربطه بالـscroll عبر `requestAnimationFrame` أو Motion value. لا تستخدم scroll hijacking. أوقف المؤثر عندما لا يكون العنصر في viewport عبر IntersectionObserver، واستخدم `contain` و`will-change` بوعي.

**قاعدة:** إذا كان الهدف فهم المحتوى، لا تستخدم parallax. إذا كان الهدف جوًا بصريًا، أعطِ نسخة ثابتة مجانية من الحركة.

## 7. Scroll progress وcard stacks

شريط التقدم مناسب لمقال أو wizard، وليس للصفحة كلها بلا سبب. عند stack متحرك:

- وفّر عنوانًا وتسلسلًا نصيًا يمكن قراءته دون الحركة.
- أضف أزرار السابق/التالي عندما تكون البطاقات محتوى أساسيًا.
- احفظ التركيز ولا تنقل المستخدم تلقائيًا.
- لا تمنع wheel أو keyboard scroll.

## 8. Text reveal وscramble وrolling text

هذه حركات زخرفية لعناوين قصيرة. احتفظ بنسخة نصية حقيقية في DOM، واجعل النص المتغير `aria-hidden` إذا كان نسخة بصرية. عند reduced motion اعرض النص النهائي فورًا. لا تستخدم scramble في paragraph أو رسالة خطأ أو label.

## 9. Morph transitions

تُستخدم عند انتقال icon أو surface بين حالتين، مثل menu ↔ close أو compact ↔ expanded. يجب أن تكون الحالة مفهومة من `aria-expanded`, `aria-pressed`, label والنص، لا من شكل الأيقونة وحده.

## 10. Carousel وswipe

إذا كان carousel يعرض محتوى مهمًا، فهو مكوّن تفاعلي لا زخرفة. أضف:

- أزرار Previous/Next حقيقية.
- `aria-roledescription="carousel"` عند الحاجة وبحذر.
- مؤشر الصفحة واسم الشريحة.
- دعم Arrow keys وHome/End وfocus.
- إيقاف autoplay عند focus وhover، وزر Pause إن كان autoplay.

## 11. Loading وpreloader

استخدم Skeleton عندما تعرف شكل المحتوى، وspinner عندما لا تعرف المدة، وprogress عندما تستطيع قياسها. أضف نصًا مثل `جارٍ تحميل المشهد`، ولا تحبس المستخدم في preloader طويل. لا تُحمّل WebGL أو الصور الكبيرة قبل الحاجة.

## 12. Shader وcreative transitions

استخدمها فقط في hero أو انتقال بصري غير أساسي. حدّد ميزانية GPU، اختبر الأجهزة الضعيفة، أوقف canvas خارج viewport، واستخدم صورة ثابتة. في reduced motion: لا shader animation؛ يمكن الاحتفاظ بلون أو gradient ثابت.

## 13. 3D scenes

مشاهد `Ball`, `Earth`, `Stars`, `Computers` من مشروع portfolio تُظهر فصل Canvas إلى مكونات. عند بناء نسخة Kayan:

- lazy-load للمشهد.
- `devicePixelRatio` محدود.
- textures مضغوطة وpolycount منخفض.
- fallback صورة أو CSS.
- إيقاف الرسم عند hidden/offscreen.
- alt/وصف نصي أو محتوى بديل.
- عدم جعل 3D شرطًا للتنقل أو فهم الصفحة.

## نظام القيم الموحد

```css
:root {
  --motion-fast: 140ms;
  --motion-ui: 240ms;
  --motion-complex: 360ms;
  --ease-enter: cubic-bezier(.23, 1, .32, 1);
  --ease-move: cubic-bezier(.645, .045, .355, 1);
}
@media (prefers-reduced-motion: reduce) {
  :root { --motion-fast: 1ms; --motion-ui: 1ms; --motion-complex: 1ms; }
}
```

## مصفوفة اختيار سريعة

- زر أساسي: press + focus ring، بلا magnetic افتراضي.
- بطاقة: hover lift، وtilt اختياري للصور فقط.
- Modal: fade/scale صغير مع focus trap وEscape.
- Tabs: indicator transform، Arrow keys، `aria-selected`.
- Accordion: height/opacity بحذر، `aria-expanded`، ومحتوى قابل للقراءة فورًا.
- Hero: reveal خفيف، لا preloader طويل.
- Dashboard: transitions قصيرة للبيانات، لا stagger لكل صف.
- Portfolio: 3D اختياري، بطاقة ثابتة وfallback.

## مراجع الكود المضاف

- SmoothUI: `vendor/smoothui/packages/smoothui/components/`.
- قواعد إنشاء المكون: `vendor/smoothui/.claude/skills/smoothui-component-craft/SKILL.md`.
- قالب reduced motion: `vendor/smoothui/.claude/skills/smoothui-component-craft/references/scaffolding.md`.
- Variants في portfolio: `vendor/reactjs18-3d-portfolio/src/utils/motion.ts`.
- تطبيق tilt وstagger: `vendor/reactjs18-3d-portfolio/src/components/sections/Works.tsx`.
- scroll-aware navbar: `vendor/reactjs18-3d-portfolio/src/components/layout/Navbar.tsx`.
