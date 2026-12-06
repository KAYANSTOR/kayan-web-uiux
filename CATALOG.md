# Kayan UI/UX Catalog

فهرس سريع للاختيار. الأوامر أدناه للاستهلاك من npm، وليست دعوة لنسخ المصدر. الإصدارات الدقيقة تُثبت في lockfile عند إنشاء تطبيق.

## مكونات الواجهات

| الاستخدام | الخيار الافتراضي | بدائل | الترخيص |
|---|---|---|---|
| نظام React كامل | `@mui/material` | `@chakra-ui/react`, `@radix-ui/themes` | MIT |
| مكونات سلوكية بلا مظهر | `@radix-ui/react-dialog` | `@headlessui/react`, `react-aria-components` | MIT / Apache-2.0 |
| Web Components | `lit` | Shoelace للاستخدام التاريخي فقط | BSD-3-Clause / MIT |
| كود قابل للنسخ والتخصيص | `shadcn/ui` CLI | Radix + Tailwind | MIT |

## الأيقونات

`lucide-react` للخطوط الخفيفة، `@heroicons/react` لتكامل Tailwind، `@tabler/icons-react` للكتالوج الكبير، `@phosphor-icons/react` للأوزان المتعددة، `material-symbols` لرموز Google، و`iconoir-react` لخيار خفيف. راجع العلامات التجارية قبل استخدام شعارات الشركات.

## الحركة والتفاعلات

- React وواجهة timeline: `motion`.
- JavaScript وSVG وCanvas: `animejs`.
- رسوم After Effects المرخصة: `lottie-web`.
- spring physics: `@react-spring/web`.
- انتقالات DOM بسيطة: `@formkit/auto-animate`.
- تمرير سلس اختياري: `lenis`، مع احترام الحركة المخفّضة.

## CSS والتصميم

`tailwindcss` كأساس utility، `daisyui` لمكونات CSS الجاهزة، `stylelint` للضبط، و`@radix-ui/react-*` أو `@headlessui/react` للسلوك. لا تستخدم قوالب Tailwind التجارية أو أصولها هنا.

## البيانات

`echarts` للرسوم الغنية، `chart.js` للرسوم المعتادة، `d3` للتحكم المنخفض المستوى، `plotly.js-dist-min` للتحليل العلمي، `vega-lite` للمواصفات الوصفية، `recharts` و`@nivo/*` لواجهات React.

## الوصولية والنماذج

`react-aria-components` للمكونات الموجهة للوصولية، Radix وHeadless للمكونات السلوكية، `react-hook-form` لإدارة النماذج، وWAI-ARIA APG كمرجع للنمط والسلوك لا كبديل عن الاختبار الحقيقي.

## SVG و3D والوسائط

`@phosphor-icons/core` للأصول الخام، `ionicons` للأيقونات، `three` و`@react-three/fiber` للمشاهد ثلاثية الأبعاد، و`sharp` لمعالجة الصور في البناء. الترخيص الفني للأصل مستقل عن ترخيص الكود.

## القوالب والاختبار

`vite` لبداية سريعة، `vitest` لاختبارات الوحدات، `@testing-library/react` لاختبار سلوك المستخدم، `playwright` لاختبارات المتصفح، و`storybook` لتوثيق المكونات.

## وصفة اختيار سريعة

1. صفحة تسويقية: Tailwind + Lucide + Motion + HTML دلالي.
2. لوحة تحكم: Radix أو MUI + ECharts أو Recharts + React Hook Form.
3. نظام تصميم: tokens أصلية + Radix primitives + Storybook + Vitest + Playwright.
4. تجربة ثلاثية الأبعاد: Three.js + React Three Fiber، مع fallback ثابت وإتاحة بديلة.
