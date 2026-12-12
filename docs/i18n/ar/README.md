<div dir="rtl">

<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock"></p>

# ماتلوك (Matlock) — أدوات الوكلاء والمطورين (العربية)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · **العربية** · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**وكيل الذكاء الاصطناعي يقول إن المشروع جاهز للإنتاج — هل هو كذلك فعلاً؟** · *كفاءة. دقة. وفق الأصول.*

[![ماتلوك (Matlock)](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/ar/#wasm-instant-audit)

**[الموقع الرسمي](https://matlock.dutchp2p.com/ar/)** · **[فحص مجاني في المتصفح (0 رفع)](https://matlock.dutchp2p.com/ar/#wasm-instant-audit)** · **[ابدأ الآن والتنزيلات](https://matlock.dutchp2p.com/ar/get-started)** · **[التوثيق واختبارات الأداء](https://matlock.dutchp2p.com/ar/docs#benchmarks)** · **[الأسعار الحالية](https://matlock.dutchp2p.com/ar/pricing)** · **[الدليل](https://matlock.dutchp2p.com/ar/manual)** · **[الدعم الفني](https://matlock.dutchp2p.com/ar/contact/)**

> **تنويه:** The English version of this document is legally binding ([English](../../../README.md)). تُقدَّم هذه الترجمة العربية للتيسير فقط.

**ماتلوك (Matlock) — أدوات الوكلاء والمطورين.** امنح أي وكيل برمجة `12` أداة محلية وفي الحاويات (`matlock_toc`..`matlock_help`) لبناء وصيانة البرمجيات الجديدة والقائمة بأمان ودون اتصال — مع خريطة شيفرة تتحدث تلقائياً، وتجارب ما قبل CI/CD قبل الدفع، وحماية الاختبارات Safeguard، ومنظومة امتثال مدمجة (خفض `89%–98%` من رموز السياق؛ `0` رفع سحابي، `0` حظر التزامات). شغّل فحصاً محلياً مجانياً في المتصفح للحصول على درجة أولية لـ **تقدم الحل** و**تقرير ملف الكود** القابل للطباعة على [matlock.dutchp2p.com](https://matlock.dutchp2p.com/ar/#wasm-instant-audit)، أو استعرض التفاصيل الكاملة في [القدرات](https://matlock.dutchp2p.com/ar/#capabilities) و[التوثيق](https://matlock.dutchp2p.com/ar/docs).

> **مرآة عامة (لماذا يعرض GitHub لغة JavaScript):** ينشر هذا المستودع التوثيق الموثّق وبيانات MCP/IDE واختبارات الأداء القابلة للتكرار و`22` قالب CI/CD (`docs/ci_templates/`) وإجراء GitHub Action ([action.yml](../../../action.yml)). تُشحن الملفات التنفيذية الأصلية (Windows وLinux وGoogleBook وmacOS `arm64`) ومحرك WASM للمتصفح مع تحقق `SHA256SUMS` عبر [ابدأ الآن والتنزيلات](https://matlock.dutchp2p.com/ar/get-started#download).

---

## 1. البدء السريع للمطورين وCI

> **الاختبار التجريبي قيد التنفيذ — الافتتاح وشيك:** تتوقف مؤقتاً مثبتات سطح المكتب وحزم CLI/MCP (`npx` و`uvx` و`ghcr.io` وMicrosoft Store) وتثبيتات الأدلة والفوترة المباشرة أثناء الاختبار التجريبي. أما [الفحص المجاني في المتصفح](https://matlock.dutchp2p.com/ar/#wasm-instant-audit) والتوثيق واختبارات الأداء ومواصفات اكتشاف الوكلاء فمتاحة الآن.

<div dir="ltr">

```bash
# Headless MCP over local stdio (0 open ports)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Common workstation CLI flows
matlock profile
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
```

</div>

- **التحقق من الإصدارات والتنزيلات (`SHA256SUMS`):** [ابدأ الآن والتنزيلات](https://matlock.dutchp2p.com/ar/get-started#download) — تطبيق سطح المكتب لـ Windows 10/11 (أيضاً على [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)) وLinux (`AppImage`/`.deb`) وGoogleBook (`.deb`)؛ و`matlock-mcp` بدون واجهة لـ Linux `x64`/`arm64` وWindows `x64` وmacOS `arm64`.
- **24 بيئة تطوير والحاويات وإجراء GitHub Action:** بطاقات إعداد بنقرة واحدة في [الربط](https://matlock.dutchp2p.com/ar/get-started#connect-dispatch)، وإعداد حاويات بسطرين متحقق بـ `SHA-256` في [البدء السريع لـ CLI والحاويات](https://matlock.dutchp2p.com/ar/get-started#cli-quickstart)، وCI عبر `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml))، ودليل الوكلاء في [agents.md](https://matlock.dutchp2p.com/agents.md) و[/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **اختبارات أداء قابلة للتكرار (خفض `89%–98%` من الرموز):** مقاسة محلياً على `6` مستودعات مفتوحة المصدر مثبّتة بوسم SHA (`39–76 ms` للخرائط الدافئة) — طالع النتائج الكاملة في [التوثيق واختبارات الأداء](https://matlock.dutchp2p.com/ar/docs#benchmarks) أو [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. البلاغات وطلبات الدمج

نرحب ببلاغات الأخطاء والإيجابيات الكاذبة والأسئلة والأفكار بجميع اللغات الـ `9` المدعومة عبر [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). كما نرحب بطلبات الدمج للتوثيق والترجمات وقوالب CI ونصوص الاختبارات (جاهز للعزل الشبكي عبر `MATLOCK_OFFLINE=1`). للدعم المباشر استخدم [الدعم الفني](https://matlock.dutchp2p.com/ar/contact/).

---

## 3. السياسات والاكتشاف والنطاق

- **السياسات واكتشاف الآلات:** [الأمان](https://matlock.dutchp2p.com/ar/security) · [الخصوصية](https://matlock.dutchp2p.com/ar/privacy) · [EULA](https://matlock.dutchp2p.com/ar/eula) · [شروط البيع](https://matlock.dutchp2p.com/ar/terms) · [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **يُعرف أيضاً باسم:** ماتلوك (العربية) · マトロック (اليابانية) · 매트록 (الكورية) · 马特洛克 (الصينية)

> **النطاق والتنويه القانوني:** تعيد الفحوصات المحلية المجانية أعداد المشكلات الحقيقية وإثبات SHA تشفيرياً (`0` إحداثيات، `0` رفع، `0` حظر التزامات)؛ وتُفتح الخرائط الكاملة وتتبعات LSP وتحقق Echo والإحداثيات الدقيقة وسياق الإصلاح عبر [ماتلوك Pro](https://matlock.dutchp2p.com/ar/pricing) أو [رصيد M2M](https://matlock.dutchp2p.com/.well-known/auth.md). يقيّم ماتلوك الضوابط التقنية للشيفرة وخطوط التنفيذ وفق MITRE CWE وIEEE Std 1003.1 POSIX وCISA SSDF (`NIST SP 800-218`) ومعايير AICPA SOC 2 Trust Services Criteria (`CC6`، `CC7`، `CC8`، `C1`، `PI1`) وNIST SP 800-171 / 800-53 وISO/IEC 27001 الملحق A وفحوصات المتاجر والتنظيمات التقنية المسبقة. لا يضمن ماتلوك خلو البرمجيات من العيوب، ولا يصدر تقارير إقرار رسمية من طرف ثالث، ولا يقدم شهادات من شركة محاسبة قانونية مستقلة مرخصة (CPA) أو C3PAO أو FedRAMP 3PAO أو جهة اعتماد.

</div>
