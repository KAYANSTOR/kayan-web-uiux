# دليل مكتبات الأيقونات والحزم الموصى بها

مرجع اختيار عملي بجانب [دليل Animations & Micro-interactions](../motion-interactions/README.md). الهدف هو اختيار مجموعة أيقونات متسقة ومناسبة للأداء والوصولية، لا جمع عشرات المجموعات داخل المنتج نفسه.

## القاعدة الذهبية

اختر مكتبة أساسية واحدة لكل منتج، وأضف مكتبة ثانية فقط عند وجود حاجة واضحة مثل brand logos أو أوزان بصرية مختلفة. استخدم الحزمة الرسمية، ثبّت الإصدار في lockfile، ولا تخلط أيقونات outline وsolid وduotone بلا نظام واضح.

## مصفوفة الاختيار السريع

| المكتبة | الحزمة الأساسية | أفضل استخدام | النمط | الترخيص |
|---|---|---|---|---|
| Lucide | `lucide-react` | واجهات SaaS وواجهات عامة | خطي خفيف ومتسق | ISC |
| Heroicons | `@heroicons/react` | مشاريع Tailwind | outline وsolid | MIT |
| Tabler | `@tabler/icons-react` | كتالوج كبير وdashboard | outline وfilled | MIT |
| Phosphor | `@phosphor-icons/react` | أوزان متعددة وحالات بصرية | 6 weights تقريبًا | MIT |
| Material Symbols | `material-symbols` أو الأصول الرسمية | رموز نظامية وvariable font | outlined وrounded وsharp | Apache-2.0 |
| Iconoir | `iconoir-react` | مجموعة خفيفة ومحايدة | line-first | MIT |
| Ionicons | `ionicons` | Web وiOS وAndroid | filled وoutline وsharp | MIT |
| Phosphor Core | `@phosphor-icons/core` | SVG الخام وتوليد catalog | أصول SVG متعددة | MIT |

## توصية Kayan الافتراضية

- **تطبيقات الويب العامة:** Lucide.
- **Tailwind وواجهات المنتجات:** Heroicons أو Lucide.
- **لوحات التحكم الكثيفة:** Tabler.
- **نظام تصميم يحتاج حالات متعددة:** Phosphor.
- **رموز نظامية أو variable font:** Material Symbols.
- **SVG ثابت أو build pipeline:** Phosphor Core أو Lucide static.
- **مشروع React ثلاثي الأبعاد:** Lucide للواجهة وPhosphor أو Tabler عند الحاجة إلى حالات إضافية.

## أوامر التثبيت

```bash
# React
npm install lucide-react
npm install @heroicons/react
npm install @tabler/icons-react
npm install @phosphor-icons/react
npm install iconoir-react
npm install ionicons

# Vue / Web Components / أصول SVG
npm install lucide
npm install @phosphor-icons/core
npm install material-symbols
```

لا تثبّت كل الحزم في تطبيق واحد. الحزم أعلاه مسجلة أيضًا في `package.json` كمرجع عام؛ التطبيق الفعلي يختار ما يحتاجه فقط.

## أمثلة React

### Lucide

```tsx
import { Search, ArrowRight } from "lucide-react";

<button type="button" aria-label="بحث">
  <Search aria-hidden="true" size={18} strokeWidth={2} />
  <span>بحث</span>
</button>
```

### Heroicons

```tsx
import { ArrowRightIcon } from "@heroicons/react/24/outline";

<a href="/next" className="group inline-flex items-center gap-2">
  <span>التالي</span>
  <ArrowRightIcon aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
</a>
```

### Tabler

```tsx
import { IconBell } from "@tabler/icons-react";

<button type="button" aria-label="الإشعارات">
  <IconBell aria-hidden="true" size={20} stroke={1.8} />
</button>
```

### Phosphor

```tsx
import { Heart } from "@phosphor-icons/react";

<Heart aria-hidden="true" weight="regular" size={22} />
```

## الأيقونة كحالة تفاعلية

الأيقونة لا تستبدل النص أو الحالة. عند استخدامها داخل زر:

```tsx
<button
  type="button"
  aria-pressed={saved}
  aria-label={saved ? "إزالة من المحفوظات" : "حفظ العنصر"}
>
  {saved ? <BookmarkSimpleFill aria-hidden="true" /> : <BookmarkSimple aria-hidden="true" />}
  <span className="sr-only">{saved ? "محفوظ" : "حفظ"}</span>
</button>
```

## قواعد الوصولية

- استخدم `aria-hidden="true"` للأيقونة التي بجانب نص مرئي.
- استخدم `aria-label` أو نصًا مرئيًا للزر الذي يحتوي على أيقونة فقط.
- لا تستخدم اللون أو شكل الأيقونة وحده للدلالة على النجاح أو الخطر.
- لا تجعل SVG التفاعلي `div` قابلًا للنقر؛ استخدم `button` أو `a`.
- راقب `viewBox` و`stroke` و`fill` كي لا تختفي الأيقونة في dark mode أو RTL.
- وفّر حجم hit area لا يقل عن 44px للزر على touch.
- لا تحرك الأيقونة عند hover فقط؛ اجعل focus-visible يوضح الحالة نفسها.
- للشعارات التجارية، افصل بين ترخيص SVG وحق استخدام العلامة التجارية أو الإيحاء بالتأييد.

## قواعد الحركة مع الأيقونات

الأيقونة يمكن أن تستخدم micro-interaction صغيرة، مثل:

- `translateX(2–4px)` لسهم CTA.
- rotate بزاوية `90deg` لمؤشر accordion.
- scale خفيف `1 → 1.05` لحالة press.
- morph بين menu وclose مع `aria-expanded`.

تجنب spin المستمر إلا في loader، وأوقف كل حركة عند `prefers-reduced-motion`.

```css
.icon-action svg { transition: transform 180ms var(--k-ease-standard); }
.icon-action:hover svg, .icon-action:focus-visible svg { transform: translateX(-3px); }
@media (prefers-reduced-motion: reduce) {
  .icon-action svg { transition: none; }
}
```

## إدارة الحجم والأداء

- استورد الأيقونة المطلوبة مباشرة بدل استيراد catalog كامل.
- استخدم tree-shaking وتحقق من bundle size بعد build.
- لا تحول كل SVG إلى webfont؛ SVG component أفضل للوصولية والتحكم غالبًا.
- استخدم sprite أو SVG ثابت عندما تكون الصفحة تحتوي عددًا كبيرًا من الأيقونات المتكررة.
- حدّد `width` و`height` أو class ثابتًا لمنع layout shift.
- لا تستخدم base64 للأيقونات الصغيرة دون قياس؛ قد يزيد حجم CSS ويضعف caching.
- في SSR، تأكد من أن `id` وgradient داخل SVG لا تسبب تصادمًا بين نسخ متعددة.

## قرار استخدام الألوان والأوزان

- **Outline:** إجراءات ثانوية، تنقل، أدوات.
- **Solid/Filled:** الحالة النشطة، المفضلة، التنبيه، أو الإجراء الأساسي.
- **Duotone:** illustration أو empty state، وليس لكل زر.
- **Variable font:** عندما تحتاج كثافة كبيرة من الرموز أو تغيير الوزن بصريًا.
- **Brand icons:** مجموعة مستقلة مع مراجعة العلامة التجارية.

## التراخيص والإسناد

- Lucide: ISC.
- Heroicons وTabler وPhosphor وIconoir وIonicons: MIT.
- Material Symbols: Apache-2.0.
- لا يعني ترخيص الحزمة أن الشعارات أو العلامات التجارية أو الخطوط أو الصور المرافقة متاحة بنفس الشروط.
- عند نسخ SVG خام إلى مشروع موزع، احتفظ بإشعار الترخيص وسجّل الأصل والإصدار في `licenses/ATTRIBUTIONS.md`.
- عند استخدام الحزمة عبر npm دون نسخ ملفاتها، يجب أن يضم التوزيع النهائي ملفات تراخيص الاعتماديات وفق مدير الحزم وسياسة المشروع.

## نمط فهرسة داخلي للوكلاء

```json
{
  "icon_library": "lucide-react",
  "use_for": ["navigation", "actions", "search"],
  "style": "outline",
  "license": "ISC",
  "tree_shakeable": true,
  "accessibility": "label icon-only buttons; hide decorative icons",
  "motion": "transform only; disable on reduced motion"
}
```

## قائمة فحص قبل الدمج

- [ ] اخترت مكتبة أساسية واحدة ولم أخلط styles عشوائيًا.
- [ ] كل icon-only button له label أو نص مخفي.
- [ ] الأيقونات الزخرفية تحمل `aria-hidden`.
- [ ] الأيقونة لا تعتمد على اللون وحده.
- [ ] حجم touch target مناسب.
- [ ] focus-visible واضح.
- [ ] الحركة محدودة وموقوفة في reduced motion.
- [ ] لا توجد شعارات تجارية بلا مراجعة.
- [ ] الحزمة والإصدار والتراخيص مسجلة.
- [ ] تم فحص حجم bundle بعد build.

## ارتباطه بدليل الحركة

لأن الأيقونات جزء متكرر من micro-interactions، راجع أيضًا:

- [دليل الحركة والتفاعلات](../motion-interactions/README.md).
- [قائمة فحص الحركة](../motion-interactions/CHECKLIST.md).
- [كتالوج الحزم العام](../../CATALOG.md).
