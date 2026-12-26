<div dir="rtl">

<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="ماتلوك (Matlock DevTools)"></p>

# ماتلوك (Matlock DevTools)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · **العربية** · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**وكيل الذكاء الاصطناعي يقول إن المشروع جاهز للإنتاج. هل هو كذلك فعلاً؟**

[![ماتلوك (Matlock DevTools)](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/ar/#wasm-instant-audit)

**[الموقع الرسمي](https://matlock.dutchp2p.com/ar/)** · **[فحص محلي مجاني (٠ رفع)](https://matlock.dutchp2p.com/ar/#wasm-instant-audit)** · **[ابدأ الآن والتنزيلات](https://matlock.dutchp2p.com/ar/get-started)** · **[التوثيق واختبارات الأداء](https://matlock.dutchp2p.com/ar/docs#benchmarks)** · **[الأسعار الحالية](https://matlock.dutchp2p.com/ar/pricing)** · **[دليل المالك](https://matlock.dutchp2p.com/ar/manual)** · **[الدعم الفني](https://matlock.dutchp2p.com/ar/contact/)**

> **تنويه:** The English version of this document is legally binding ([English](../../../README.md)). تُقدَّم هذه الترجمة العربية للتيسير فقط.

**ماتلوك (Matlock DevTools)** (`matlock.dutchp2p.com`، من Dutch P2P) · **ماتلوك — أدوات الوكلاء والمطورين.** يوفّر ماتلوك أدوات محلية ١٠٠٪ لتطوير الشيفرة والتطبيقات لبناء البرمجيات الجديدة والقائمة وصيانتها بأمان ودون اتصال، مما يسرّع وقت التطوير، ويتحقق من صحة مخرجات وكلاء الذكاء الاصطناعي، ويقفل الملفات والاختبارات الحساسة ضد التعديل الصامت، ويوفر حتى ٩٦٪ من رموز المراجعة (٨٩٪–٩٨٫٦٪ موثّقة عبر ٩ مستودعات CI أساسية / ٢١ مستودعاً مفتوح المصدر مثبّتاً، بوسيط ٥٠٫٥ مللي ثانية للخريطة الدافئة). اكتشف الأخطاء والأسرار المكشوفة وجاهزية التشفير ما بعد الكم (PQC) (`--format=cbom`) وأسباب رفض متاجر التطبيقات والامتثال عبر Windows وLinux وGoogleBook وmacOS وأكثر من ١٥ لغة برمجة (تشمل TypeScript/JS وPython وGo وRust وDart/Flutter وJava/Kotlin وC/C++ وC#/.NET وRuby/Rails وPHP/Laravel وSwift/SwiftUI) بصفر رفع سحابي ودون حظر للالتزامات. شغّل [فحصاً محلياً مجانياً](https://matlock.dutchp2p.com/ar/#wasm-instant-audit) داخل ذاكرة المتصفح للحصول على درجة أولية لـ **تقدم الحل** و**تقرير ملف الكود** القابل للطباعة، أو استعرض القدرات الكاملة واختبارات الأداء في [التوثيق واختبارات الأداء](https://matlock.dutchp2p.com/ar/docs#benchmarks).

> **مرآة عامة (لماذا يعرض GitHub لغة JavaScript):** يعكس هذا المستودع التوثيق الموثّق وبيانات MCP وبيئات التطوير واختبارات الأداء القابلة للتكرار و١٦ ملف قالب CI/CD أولي تغطي ٢٢ مزود CI/CD عالمياً (`docs/ci_templates/`) وإجراء GitHub Action ([action.yml](../../../action.yml)). تُشحن الملفات التنفيذية الأصلية المجمّعة (Windows وLinux وGoogleBook وmacOS `arm64`) ومحرك الفحص داخل المتصفح مع تحقق `SHA256SUMS` عبر [ابدأ الآن والتنزيلات](https://matlock.dutchp2p.com/ar/get-started#download).

---

## 1. البدء السريع للمطورين وCI

> **الاختبار التجريبي قيد التنفيذ (تعليق ما قبل الإطلاق):** تتوقف مؤقتاً مثبتات سطح المكتب وحزم CLI/MCP (`npx` و`uvx` و`ghcr.io` وMicrosoft Store) وتثبيتات الأدلة والفوترة المباشرة أثناء الاختبار التجريبي. أما [الفحص المحلي المجاني](https://matlock.dutchp2p.com/ar/#wasm-instant-audit) والتوثيق واختبارات الأداء ومواصفات اكتشاف الوكلاء فمتاحة الآن.

<div dir="ltr">

```bash
# Headless MCP over local stdio (zero global install, 0 open ports)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Common workstation CLI flows
matlock profile
matlock scan . --format=cbom
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
matlock precommit
matlock ui
matlock review
matlock connect
matlock doctor --repair
```

</div>

- **التحقق من الإصدارات والتنزيلات (`SHA256SUMS`):** [ابدأ الآن والتنزيلات](https://matlock.dutchp2p.com/ar/get-started#download) — تطبيق سطح المكتب لـ Windows 10/11 (متاح أيضاً على [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)) وLinux (`AppImage`/`.deb`) وGoogleBook (`.deb`)؛ وواجهة المتصفح المحلية الاختيارية (`matlock ui`) ومحرك `matlock-mcp` بلا واجهة عبر Linux `x64`/`arm64` وWindows `x64` وmacOS `arm64`.
- **٢٤ بيئة تطوير والحاويات وإجراء GitHub Action:** بطاقات إعداد بنقرة واحدة في [الربط](https://matlock.dutchp2p.com/ar/get-started#connect-dispatch)، وإعداد حاويات بسطرين متحقق بـ `SHA-256` في [البدء السريع لـ CLI والحاويات](https://matlock.dutchp2p.com/ar/get-started#cli-quickstart)، وCI عبر `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml))، ووثائق الوكلاء المستقلين في [agents.md](https://matlock.dutchp2p.com/agents.md) و[/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **اختبارات أداء قابلة للتكرار (خفض ٨٩٪–٩٨٫٦٪ من الرموز):** مقاسة محلياً على ٩ مستودعات CI أساسية / ٢١ مستودعاً مفتوح المصدر مثبّتاً (وسيط الخرائط الدافئة ٥٠٫٥ مللي ثانية عبر ٢١ مستودعاً تشمل Ruby/Rails وPHP/Laravel وSwift/SwiftUI). طالع النتائج الكاملة في [التوثيق واختبارات الأداء](https://matlock.dutchp2p.com/ar/docs#benchmarks) أو [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. البلاغات وطلبات الدمج

نرحب ببلاغات الأخطاء والإيجابيات الكاذبة والأسئلة والأفكار بجميع اللغات الـ ٩ المدعومة عبر [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). كما نرحب بطلبات الدمج للتوثيق والترجمات وقوالب CI ونصوص الاختبارات (جاهز للعزل الشبكي عبر `MATLOCK_OFFLINE=1`) — راجع [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) و[`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md). للدعم المباشر استخدم [الدعم الفني](https://matlock.dutchp2p.com/ar/contact/).

---

## 3. السياسات والاكتشاف والنطاق

- **السياسات والمجتمع:** [سياسة الأمان](https://matlock.dutchp2p.com/ar/security) · [سياسة الخصوصية](https://matlock.dutchp2p.com/ar/privacy) · [اتفاقية ترخيص المستخدم النهائي (EULA)](https://matlock.dutchp2p.com/ar/eula) · [شروط البيع](https://matlock.dutchp2p.com/ar/terms) · [`LICENSE`](../../../LICENSE) · [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md) · [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) · [`ACCESSIBILITY.md`](../../../ACCESSIBILITY.md)
- **الاكتشاف والحزم:** [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **يُعرف أيضاً باسم:** ماتلوك (العربية) · マトロック (اليابانية) · 매트록 (الكورية) · 马特洛克 (الصينية)

> **النطاق والتنويه القانوني:** تعيد الفحوصات المحلية المجانية أعداد المشكلات والمخاطر الحقيقية وإثبات التزام SHA تشفيرياً (٠ إحداثيات، ٠ رفع، ٠ حظر التزامات)؛ وتُفتح الخرائط الكاملة للشيفرة وتتبعات LSP والتحقق المباشر والإحداثيات الدقيقة وسياق الإصلاح عبر [ماتلوك Pro](https://matlock.dutchp2p.com/ar/pricing) أو [رصيد M2M](https://matlock.dutchp2p.com/.well-known/auth.md). يقيّم ماتلوك الضوابط التقنية للشيفرة وخطوط التنفيذ وفق MITRE CWE وIEEE Std 1003.1 POSIX وCISA SSDF (`NIST SP 800-218`) ومعايير AICPA SOC 2 Trust Services Criteria (`CC6`، `CC7`، `CC8`، `C1`، `PI1`) وNIST SP 800-171 / 800-53 وISO/IEC 27001 الملحق A وجاهزية التشفير ما بعد الكم غير المحتسبة (NIST FIPS 203, FIPS 204, FIPS 205) وفحوصات المتاجر والتنظيمات التقنية المسبقة. لا يضمن ماتلوك خلو البرمجيات من العيوب، ولا يصدر تقارير إقرار رسمية من طرف ثالث، ولا يقدم شهادات من شركة محاسبة قانونية مستقلة مرخصة (CPA) أو C3PAO أو FedRAMP 3PAO أو جهة اعتماد ISO مرخصة.

</div>
