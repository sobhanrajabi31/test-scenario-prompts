<div align="center">

# 🧪 Test Scenario Book (Agent Skill & Prompts)

### اسکیل ایجنت (Agent Skill) و پرامپت‌های ساخت کتاب سناریوی تست دستی

**هر کدبیسی را با یک Agent Skill (یا پرامپت‌های جایگزین برای ابزارهای بدون Skill) به یک کتاب سناریوی تست دستی آفلاین و تعاملی تبدیل کنید.**

اسکیل را یک‌بار نصب کنید (یا در چت‌های ساده از پرامپت مستقل استفاده کنید)، کد پروژه را به ایجنت هوش مصنوعی بدهید (یا از حالت `demo` استفاده کنید). ایجنت فقط یک بلوک JSON اعتبارسنجی‌شده داخل یک قالب HTML آماده و تست‌شده می‌نویسد — با سناریوهای قابل‌داوری **اقدام / انتظار**، پیشرفت زنده، جست‌وجو، فیلتر و ذخیره‌سازی وضعیت، بدون هیچ وابستگی.

این مستندات و دموها با کمک هوش مصنوعی تولید شده‌اند.

[![Type](https://img.shields.io/badge/type-Agent%20Skill%20%2B%20Prompts-8957e5?style=flat-square)](#start)
[![Version](https://img.shields.io/badge/version-2.0.0-4c8dff?style=flat-square)](./CHANGELOG.md)
[![Output](https://img.shields.io/badge/output-standalone%20HTML%20%7C%20MD-2ea043?style=flat-square)](#what-is-in-the-kit)
[![Deps](https://img.shields.io/badge/dependencies-zero-8b949e?style=flat-square)](#what-is-in-the-kit)
[![Stack](https://img.shields.io/badge/stack-agnostic-d29922?style=flat-square)](#faq)
[![License](https://img.shields.io/badge/license-MIT-f85149?style=flat-square)](#license)

**[English](./README.md)** · **[فارسی](./README_FA.md)**

**وب‌سایت زنده:** [sobhanrajabi31.github.io/test-scenario-prompts](https://sobhanrajabi31.github.io/test-scenario-prompts/) ·
**دموهای زنده** (دانلود کنید یا از طریق Pages باز کنید):
[دموی انگلیسی تم تیره (`catalog-service-demo.en.html`)](./examples/catalog-service-demo.en.html) ·
[دموی فارسی راست‌به‌چپ (`catalog-service-demo.fa.html`)](./examples/catalog-service-demo.fa.html)

</div>

<hr>

<h2 dir="rtl" id="screenshots">📸 ScreenShots</h2>

<p align="center">
  <img src="./assets/screenshot-fa-dark.png" alt="دموی فارسی راست‌به‌چپ در حالت دارک مود (catalog-service)" width="100%" />
</p>

<hr>

<h2 dir="rtl" id="toc">📋 فهرست مطالب</h2>

<div dir="rtl">
<ul>
<li><a href="#v2">در نسخه‌ی ۲ چه چیزهایی عوض شده</a></li>
<li><a href="#why">چرا این کیت وجود دارد</a></li>
<li><a href="#what-is-in-the-kit">محتوای کیت</a></li>
<li><a href="#start">شروع سریع</a></li>
<li><a href="#validate">اعتبارسنجی خروجی</a></li>
<li><a href="#profile">فیلدهای پروفایل</a></li>
<li><a href="#anatomy">تشریح یک ردیف تست خوب</a></li>
<li><a href="#model">مدل داده‌ی JSON</a></li>
<li><a href="#features">قابلیت‌های قالب (پایه در برابر پیشرفته)</a></li>
<li><a href="#demos">دموها</a></li>
<li><a href="#tips">نکته‌هایی که واقعاً فرق ایجاد می‌کنند</a></li>
<li><a href="#faq">پرسش‌های پرتکرار</a></li>
<li><a href="#maintain">نگهداری مخزن</a></li>
<li><a href="#license">لایسنس</a></li>
</ul>
</div>

<hr>

<h2 dir="rtl" id="v2">✨ در نسخه‌ی ۲ چه چیزهایی عوض شده</h2>

<p dir="rtl">در نسخه‌ی ۱، مدل هوش مصنوعی باید هر بار کل رابط کاربری HTML/CSS/JS را از صفر بازنویسی می‌کرد. <b>نسخه‌ی ۲ رابط کاربری را از داده جدا می‌کند:</b></p>

<div dir="rtl">
<ul>
<li>بسته‌بندی به‌صورت <b>Agent Skill</b> اجازه می‌دهد کیت را یک‌بار نصب و به‌سادگی فراخوانی کنید (پرامپت‌های مستقل برای ابزارهای بدون Skill حفظ شده‌اند).</li>
<li>یک <b>قالب HTML آماده و واحد</b> مسئول رندر، مقابله با XSS، پشتیبانی RTL/LTR، ارقام فارسی، تم‌ها، جست‌وجو، فیلتر، ذخیره‌سازی و چاپ است.</li>
<li>مدل فقط یک شیء JSON با <code>schema: 2</code> داخل <code>&lt;script type="application/json" id="tsp-data"&gt;</code> می‌نویسد.</li>
<li>یک <b>اسکریپت اعتبارسنج پایتون</b> سلامت قالب، یکتا بودن شناسه‌ها، نقش‌های الزامی، عبارت‌های مبهم ممنوع و ارجاع‌های جدول خلاصه را بررسی می‌کند.</li>
<li><b>پرامپت پیشرفته</b> از کاربر می‌پرسد کدام‌یک از ۵ قابلیت اختیاری فعال شوند (<code>source</code>، <code>priority</code>، <code>results</code>، <code>bugnotes</code>، <code>checklists</code>).</li>
</ul>
</div>

<p dir="rtl">فهرست کامل تغییرات و نکات مهاجرت را در <a href="./CHANGELOG.md">CHANGELOG.md</a> ببینید.</p>

<hr>

<h2 dir="rtl" id="why">🎯 چرا این کیت وجود دارد</h2>

<p dir="rtl">سندهای تست دستی معمولاً به سه دلیل قابل‌پیش‌بینی فرسوده می‌شوند:</p>

<table dir="rtl">
<thead>
<tr><th align="right">مشکل</th><th align="right">در عمل چه شکلی است</th></tr>
</thead>
<tbody>
<tr>
<td align="right"><b>انتظار مبهم</b></td>
<td align="right">«لاگین درست کار می‌کند.» دو تستر دو برداشت متفاوت می‌کنند و هیچ‌کدام نمی‌تواند باگ دقیقی ثبت کند.</td>
</tr>
<tr>
<td align="right"><b>رفتار ساختگی</b></td>
<td align="right">سند از اندپوینت یا پیام یا فلگی حرف می‌زند که اصلاً در کد نیست. تستر دنبال چیزی می‌گردد که وجود ندارد.</td>
</tr>
<tr>
<td align="right"><b>اجرای بدون ردگیری</b></td>
<td align="right">دویست ردیف در یک صفحه‌گسترده؛ کسی نمی‌داند کدام‌ها اجرا شده‌اند و با بستن تب همه‌چیز از بین می‌رود.</td>
</tr>
</tbody>
</table>

<div dir="rtl">
<ul>
<li><b>هر انتظار باید قابل‌داوری باشد</b> — رشتهٔ دقیق، عدد، کد HTTP، تعداد درخواست، کلاس CSS یا کلید ذخیره‌سازی. عبارت‌های مبهم ممنوع‌اند و توسط <code>validate.py</code> گزارش می‌شوند.</li>
<li><b>هیچ‌چیز نباید از خودتان ساخته شود</b> — نام‌ها و پیام‌ها از کد واقعی برداشته می‌شوند. ابهام واقعی به ردیف <code>decision</code> تبدیل می‌شود.</li>
<li><b>ذخیره‌سازی ایمن</b> — وضعیت هر سند در <code>localStorage</code> زیر کلید <code>tsp:v2:&lt;project&gt;:&lt;version&gt;</code> ذخیره می‌شود تا چند فایل بازشده با <code>file://</code> نتایج یکدیگر را خراب نکنند.</li>
</ul>
</div>

<hr>

<h2 dir="rtl" id="what-is-in-the-kit">📦 محتوای کیت</h2>

```text
test-scenario-prompts/
├── .nojekyll                                # نشانگر استاتیک GitHub Pages
├── index.html                               # صفحه‌ی اصلی GitHub Pages (EN/FA، تیره/روشن)
├── site/
│   ├── styles.css                           # استایل Blueprint و چیدمان واکنش‌گرا
│   └── app.js                               # میز کار تعاملی، اعتبارسنج و تنظیم‌کننده
├── assets/
│   ├── screenshot-en-dark.png               # اسکرین‌شات دارک مود انگلیسی
│   └── screenshot-fa-dark.png               # اسکرین‌شات دارک مود فارسی (RTL)
├── skills/
│   └── test-scenario-book/
│       ├── SKILL.md                         # نقطه‌ی ورود Agent Skill (روش اصلی)
│       ├── assets/
│       │   └── scenarios.template.html      # تنها قالب HTML مستقل
│       ├── scripts/
│       │   └── validate.py                  # اعتبارسنج پایتون بدون وابستگی بیرونی
│       └── references/
│           ├── rules.md                     # قواعد تولید (A–E, G, H)
│           ├── data-format.md               # مشخصات schema: 2 و کلیدهای I18N.en
│           └── checklists.md                # چک‌لیست API / موبایل / CLI / کتابخانه / صف / SSR
├── prompts/                                 # پرامپت‌های جایگزین برای ابزارهای بدون Skill
│   ├── test-scenario-prompt.md              # پرامپت پایه‌ی انگلیسی
│   ├── test-scenario-prompt-fa.md           # پرامپت پایه‌ی فارسی
│   ├── test-scenario-prompt-advanced.md     # پرامپت پیشرفته‌ی انگلیسی
│   └── test-scenario-prompt-advanced-fa.md  # پرامپت پیشرفته‌ی فارسی
├── examples/
│   ├── catalog-service-demo.en.html         # دموی کامل انگلیسی تم تیره (۱۱۳ تست)
│   ├── catalog-service-demo.fa.html         # دموی کامل فارسی RTL تم روشن (۱۱۳ تست)
│   └── filled-profile.example.md            # نمونه‌ی پروفایل تکمیل‌شده
├── CHANGELOG.md
├── LICENSE
├── README.md                                # انگلیسی
└── README_FA.md                             # فارسی
```

<hr>

<h2 dir="rtl" id="start">🚀 شروع سریع</h2>

<div dir="rtl">
<h3>روش ۱ — Agent Skill (پیشنهادی)</h3>
<p>نصب با دستور چندسکویی Agent Skills CLI:</p>

```bash
npx skills add sobhanrajabi31/test-scenario-prompts --skill test-scenario-book
```

<p>یا پوشه‌ی <code>skills/test-scenario-book/</code> را دستی در مسیر مهارت‌های ایجنت خود کپی کنید:</p>
<ul>
<li><b>Antigravity:</b> <code>.agents/skills/test-scenario-book/</code> (سراسری: <code>~/.gemini/config/skills/test-scenario-book/</code>)</li>
<li><b>Claude Code:</b> <code>.claude/skills/test-scenario-book/</code> (سراسری: <code>~/.claude/skills/test-scenario-book/</code>)</li>
<li><b>Cursor:</b> <code>.cursor/skills/test-scenario-book/</code> (سراسری: <code>~/.cursor/skills/test-scenario-book/</code>)</li>
<li><b>Codex:</b> <code>.agents/skills/test-scenario-book/</code> (سراسری: <code>~/.codex/skills/test-scenario-book/</code>)</li>
<li><b>GitHub Copilot:</b> <code>.github/skills/test-scenario-book/</code></li>
</ul>
<p>سپس به ایجنت بگویید: «برای پوشه‌ی <code>src/auth/</code> کتاب سناریوی تست دستی بساز.» ایجنت پشته را تشخیص می‌دهد، گزینه‌های پیشرفته را می‌پرسد، JSON را داخل قالب قرار می‌دهد و <code>validate.py</code> را اجرا می‌کند.</p>

<h3>روش ۲ — پرامپت مستقل پایه (جایگزین بدون Skill)</h3>
<p>برای محیط‌های چت یا ویرایشگرهایی که از Agent Skill پشتیبانی نمی‌کنند، فایل <a href="./prompts/test-scenario-prompt-fa.md">prompts/test-scenario-prompt-fa.md</a> (یا <a href="./prompts/test-scenario-prompt.md">نسخه‌ی انگلیسی</a>) را باز کنید، هر <code>&lt;&lt;FILL: …&gt;&gt;</code> را در بخش <code>PROFILE</code> پر کنید، مسیر قالب را به <code>skills/test-scenario-book/assets/scenarios.template.html</code> بدهید و داخل ایجنت بفرستید.</p>

<h3>روش ۳ — پرامپت مستقل پیشرفته (جایگزین بدون Skill)</h3>
<p>در ابزارهای بدون پشتیبانی از Skill و وقتی ۵ قابلیت اختیاری را می‌خواهید، از <a href="./prompts/test-scenario-prompt-advanced-fa.md">prompts/test-scenario-prompt-advanced-fa.md</a> (یا <a href="./prompts/test-scenario-prompt-advanced.md">نسخه‌ی انگلیسی</a>) استفاده کنید. وقتی <code>Advanced options</code> روی <code>ask</code> باشد، ایجنت پیش از خواندن کد یک سؤال چندانتخابی درباره‌ی ۵ قابلیت پیشرفته می‌پرسد.</p>
<p>نمونه‌ی یک پروفایل تکمیل‌شده را در <a href="./examples/filled-profile.example.md">examples/filled-profile.example.md</a> ببینید.</p>
</div>

<hr>

<h2 dir="rtl" id="validate">✅ اعتبارسنجی خروجی</h2>

<p dir="rtl">نیازمند پایتون ۳.۸ یا بالاتر است (فقط کتابخانه‌ی استاندارد، بدون نیاز به نصب پکیج):</p>

```bash
python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.html
python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.html --strict
```

<div dir="rtl">
<ul>
<li>اعتبارسنجی JSON داخل <code>&lt;script type="application/json" id="tsp-data"&gt;</code> و نبودن <code>&lt;!--</code> یا <code>&lt;/script</code> خام.</li>
<li>بررسی دست‌نخوردگی قالب HTML بیرون از <code>#tsp-data</code> و نبودن ارجاع بیرونی <code>http</code>.</li>
<li>بررسی <code>schema == 2</code>، مقادیر مجاز <code>meta</code>، کلیدهای <code>features</code> و <code>palette</code>.</li>
<li>یکتا، ASCII و سلسله‌مراتبی بودن همه‌ی شناسه‌ها و وجود دقیقاً یک‌بار هر ۴ نقش الزامی.</li>
<li>شناسایی عبارت‌های مبهم ممنوع (انگلیسی و فارسی)، تگ‌های ناشناس و ارجاع به شناسه‌ی ناموجود در جدول‌های خلاصه.</li>
<li>بررسی فایل‌های Markdown (<code>.md</code>) از نظر یکتا بودن شناسه و وجود ستون چک‌باکس <code>[ ]</code>.</li>
</ul>
</div>

<hr>

<h2 dir="rtl" id="profile">🧩 فیلدهای پروفایل</h2>

<table dir="rtl">
<thead>
<tr><th align="right">فیلد</th><th align="right">الزامی</th><th align="right">کاربرد</th></tr>
</thead>
<tbody>
<tr><td align="right"><code>Mode</code></td><td align="right">بله</td><td align="right"><code>real</code> (خواندن کد واقعی) یا <code>demo</code> (بدون خواندن کد با بنر هشدار).</td></tr>
<tr><td align="right"><code>Target paths</code></td><td align="right">در real</td><td align="right">تنها فایل‌ها یا پوشه‌هایی که ایجنت حق خواندنشان را دارد.</td></tr>
<tr><td align="right"><code>Template file</code></td><td align="right">در html</td><td align="right">مسیر فایل <code>skills/test-scenario-book/assets/scenarios.template.html</code>.</td></tr>
<tr><td align="right"><code>Validator</code></td><td align="right">خیر</td><td align="right">مسیر <code>validate.py</code> برای خودبررسی خروجی.</td></tr>
<tr><td align="right"><code>Source documents</code></td><td align="right">خیر</td><td align="right">اسناد تست قدیمی که همه‌ی جدول‌ها و یادداشت‌هایش باید منتقل شوند.</td></tr>
<tr><td align="right"><code>Project name</code></td><td align="right">بله</td><td align="right">بخشی از کلید نسخه‌دار <code>localStorage</code>.</td></tr>
<tr><td align="right"><code>Project type</code></td><td align="right">بله</td><td align="right">نوع پروژه (<code>web-spa</code>، <code>web-ssr</code>، <code>api</code>، <code>mobile</code>، <code>desktop</code>، <code>cli</code>، <code>library</code>، <code>other</code>).</td></tr>
<tr><td align="right"><code>Backend / Frontend stack</code></td><td align="right">بله</td><td align="right">انتخاب ابزار، کلید ذخیره‌سازی، کلاینت HTTP و دستور ریست درست.</td></tr>
<tr><td align="right"><code>Other moving parts</code></td><td align="right">بله</td><td align="right">صف‌ها، cron، وبهوک‌ها و سرویس‌های بیرونی (یا <code>none</code>).</td></tr>
<tr><td align="right"><code>Document language / direction / numerals</code></td><td align="right">بله</td><td align="right">زبان، جهت (<code>ltr</code>/<code>rtl</code>) و سبک ارقام (<code>latn</code> یا <code>arabext</code>).</td></tr>
<tr><td align="right"><code>Theme / Palette source</code></td><td align="right">بله / خیر</td><td align="right"><code>dark</code>، <code>light</code> یا <code>auto</code> و فایل CSS اختیاری برای رنگ‌های تاکید و وضعیت.</td></tr>
<tr><td align="right"><code>Output format / Output file</code></td><td align="right">بله</td><td align="right"><code>html</code> یا <code>md</code> در یک فایل مستقل.</td></tr>
<tr><td align="right"><code>Advanced options</code></td><td align="right">پرامپت پیشرفته</td><td align="right"><code>ask</code>، <code>none</code> یا ترکیبی از <code>source</code>، <code>priority</code>، <code>results</code>، <code>bugnotes</code>، <code>checklists</code>.</td></tr>
</tbody>
</table>

<hr>

<h2 dir="rtl" id="anatomy">🔍 تشریح یک ردیف تست خوب</h2>

```diff
- Action:      Test the login form
- Expectation: Should work correctly
```

```diff
+ ID:          1.1.2
+ Action:      Email of three spaces "   ", then click Sign in.
+ Expectation: Inline message `Email is required.` under the field; the field gets
+              class `.field--error`; no request is sent (Network tab stays empty).
```

<blockquote dir="rtl">
<p><b>ℹ️ منطق طراحی — <code>1.2.4</code></b></p>
<p>رمز شامل ۸ فاصله همان‌طور که تایپ شده ارسال می‌شود و trim نمی‌شود تا اعتبارنامه‌ی انتخابی کاربر بی‌صدا تغییر نکند.</p>
</blockquote>

<blockquote dir="rtl">
<p><b>🔒 امنیت — <code>1.2.7</code></b></p>
<p>پیام رمز اشتباه و حساب ناموجود باید بایت‌به‌بایت یکسان باشند؛ هر تفاوتی آسیب‌پذیری شمارش کاربر است.</p>
</blockquote>

<hr>

<h2 dir="rtl" id="model">🗂 مدل داده‌ی JSON</h2>

<p dir="rtl">کل سند از یک شیء JSON داخل <code>&lt;script type="application/json" id="tsp-data"&gt;</code> ساخته می‌شود:</p>

```json
{
  "id": "2.4.3",
  "p": "P0",
  "src": "src/web/js/api.js:40-53",
  "pre": "Access token expired.",
  "a": "Trigger three expired requests at once (open three items quickly).",
  "e": "Exactly <b>one</b> <code>POST /api/auth/refresh</code>, not three; all three item requests then succeed with <code>200</code>.",
  "note": {
    "k": "info",
    "t": "Design rationale: the refresh call is de-duplicated behind a single in-flight promise. More than one refresh in the Network tab is the bug."
  }
}
```

<p dir="rtl">قالب به‌طور پیش‌فرض همه‌ی تگ‌های HTML را escape می‌کند و فقط لیست مجاز (<code>&lt;b&gt;</code>، <code>&lt;strong&gt;</code>، <code>&lt;i&gt;</code>، <code>&lt;em&gt;</code>، <code>&lt;code&gt;</code>، <code>&lt;kbd&gt;</code>، <code>&lt;br&gt;</code> بدون صفت) را بازیابی می‌کند. مستند کامل اسکیما و کلیدهای <code>I18N.en</code> در <a href="./skills/test-scenario-book/references/data-format.md">data-format.md</a> قرار دارد.</p>

<hr>

<h2 dir="rtl" id="features">🛠 قابلیت‌های قالب (پایه در برابر پیشرفته)</h2>

<table dir="rtl">
<thead>
<tr><th align="right">قابلیت</th><th align="right">پایه</th><th align="right">فلگ پیشرفته</th><th align="right">توضیح</th></tr>
</thead>
<tbody>
<tr><td align="right">دکمه‌های ✓ / ✕ / – و پاک کردن با کلیک دوباره</td><td align="right">بله</td><td align="right">—</td><td align="right">رنگ‌گیری ردیف، <code>aria-pressed</code> و نماد غیررنگی وضعیت</td></tr>
<tr><td align="right">ذخیره‌سازی نسخه‌دار به ازای هر پروژه</td><td align="right">بله</td><td align="right">—</td><td align="right">کلید <code>tsp:v2:&lt;project&gt;:&lt;version&gt;</code> و همگام‌سازی بین تب‌ها</td></tr>
<tr><td align="right">نوار پیشرفت چسبان و شمارنده‌ی هر بخش</td><td align="right">بله</td><td align="right">—</td><td align="right">قبول / رد / نامربوط / باقی‌مانده و درصد زنده</td></tr>
<tr><td align="right">جست‌وجو و فیلتر وضعیت</td><td align="right">بله</td><td align="right">—</td><td align="right">نرمال‌سازی <code>۰–۹</code>/<code>٠–٩</code>، <code>ي</code>/<code>ك</code>، نیم‌فاصله و اعراب</td></tr>
<tr><td align="right">بخش تاشو، سایدبار فهرست، بازگشت به بالا</td><td align="right">بله</td><td align="right">—</td><td align="right">هایلایت خودکار هنگام اسکرول و ریست با تأییدیه</td></tr>
<tr><td align="right">فونت آفلاین، تم، ۳۶۰ پیکسل و چاپ</td><td align="right">بله</td><td align="right">—</td><td align="right">تیره/روشن/خودکار با دکمه‌ی تغییر تم ماندگار، احترام به <code>prefers-reduced-motion</code></td></tr>
<tr><td align="right">ارجاع به منبع کد (<code>src</code>)</td><td align="right">—</td><td align="right"><code>source</code></td><td align="right">برچسب‌های LTR <code>path:line</code> زیر هر ردیف</td></tr>
<tr><td align="right">اولویت و پیش‌شرط (<code>p</code>، <code>pre</code>)</td><td align="right">—</td><td align="right"><code>priority</code></td><td align="right">برچسب و فیلتر <code>P0</code>/<code>P1</code>/<code>P2</code> با ترکیب AND</td></tr>
<tr><td align="right">اطلاعات اجرا و خروجی/ورودی</td><td align="right">—</td><td align="right"><code>results</code></td><td align="right">تستر/بیلد/محیط، JSON و CSV (با BOM و محافظ تزریق فرمول)</td></tr>
<tr><td align="right">یادداشت خطا و لینک باگ</td><td align="right">—</td><td align="right"><code>bugNotes</code></td><td align="right">لینک فقط برای <code>http</code>/<code>https</code> و شمارش ردیف‌های ردشده‌ی بدون یادداشت</td></tr>
<tr><td align="right">چک‌لیست‌های تخصصی پشته</td><td align="right">—</td><td align="right"><code>checklists</code></td><td align="right">API، موبایل، دسکتاپ/CLI، کتابخانه، صف‌ها و Web SSR</td></tr>
</tbody>
</table>

<hr>

<h2 dir="rtl" id="demos">🖼 دموها</h2>

<p dir="rtl">هر دو دمو از همان قالب اصلی ساخته شده‌اند و با <code>validate.py --strict</code> تأیید شده‌اند (<b>۰ خطا، ۰ هشدار</b>):</p>

<div dir="rtl">
<ul>
<li><a href="./examples/catalog-service-demo.en.html">examples/catalog-service-demo.en.html</a> — انگلیسی، LTR، تم تیره، ارقام لاتین.</li>
<li><a href="./examples/catalog-service-demo.fa.html">examples/catalog-service-demo.fa.html</a> — فارسی، RTL، تم روشن، ارقام فارسی (<code>۰–۹</code>).</li>
</ul>
</div>

<table dir="rtl">
<thead>
<tr><th align="right">بخش</th><th align="right">عنوان</th><th align="right">تعداد</th></tr>
</thead>
<tbody>
<tr><td align="right"><code>0</code></td><td align="right">آماده‌سازی محیط</td><td align="right">۲۴ ردیف مرجع</td></tr>
<tr><td align="right"><code>1</code></td><td align="right">فرم ورود — اعتبارسنجی ورودی</td><td align="right">۱۸ تست</td></tr>
<tr><td align="right"><code>2</code></td><td align="right">احراز هویت، طول عمر JWT و نشست</td><td align="right">۲۵ تست</td></tr>
<tr><td align="right"><code>3</code></td><td align="right">لیست کاتالوگ — جست‌وجو، فیلتر و صفحه‌بندی</td><td align="right">۱۴ تست</td></tr>
<tr><td align="right"><code>4</code></td><td align="right">فرم ساخت و ویرایش آیتم</td><td align="right">۱۹ تست</td></tr>
<tr><td align="right"><code>5</code></td><td align="right">آفلاین، سرور خاموش و پاسخ‌های بدشکل</td><td align="right">۱۰ تست</td></tr>
<tr><td align="right"><code>6</code></td><td align="right">هم‌زمانی، دابل‌کلیک و چند تب</td><td align="right">۸ تست</td></tr>
<tr><td align="right"><code>7</code></td><td align="right">دسترس‌پذیری، کیبورد، چیدمان و کاهش انیمیشن</td><td align="right">۱۰ تست</td></tr>
<tr><td align="right"><code>8</code></td><td align="right">جریان‌های سرتاسری (شامل ۲ مورد <code>decision</code>)</td><td align="right">۹ تست</td></tr>
<tr><td align="right"><code>9</code></td><td align="right">خلاصه — خطا حتماً باید ظاهر شود</td><td align="right">۱۹ ردیف مرجع</td></tr>
<tr><td align="right"><code>10</code></td><td align="right">خلاصه — هیچ خطایی نباید ظاهر شود</td><td align="right">۲۱ ردیف مرجع</td></tr>
</tbody>
</table>

<p dir="rtl">جمع کل هر دمو: <b>۱۱ بخش · ۱۱۳ تست قابل‌بررسی · ۶۴ ردیف مرجع · یادداشت‌ها (info=3, warn=3, sec=6) · تصمیم‌ها=۲ · اولویت (P0=19, P1=44, P2=50) · دارای منبع=۱۱۳</b>.</p>

<hr>

<h2 dir="rtl" id="tips">💡 نکته‌هایی که واقعاً فرق ایجاد می‌کنند</h2>

<div dir="rtl">
<ul>
<li><b>اول ساعت‌ها را کوتاه کنید.</b> توکن ۱۵ دقیقه‌ای تست انقضا را در عمل غیرممکن می‌کند؛ ۲ دقیقه واقعی‌اش می‌کند.</li>
<li><b>مقدار <code>ClockSkew</code> را صفر کنید.</b> مقدار پیش‌فرض ۵ دقیقه‌ای در ASP.NET Core باعث خطای کاذب در تست‌های انقضا می‌شود.</li>
<li><b>تب Network را همیشه باز نگه دارید.</b> انتظارهایی مثل «دقیقاً یک refresh، نه سه تا» (<code>2.4.3</code>) از ظاهر صفحه دیده نمی‌شوند.</li>
<li><b>یادداشت‌های قرمز را جدی بگیرید.</b> پاسخ <code>200</code> در بازپخش توکن پس از خروج (<code>2.3.4</code>) یعنی خروج اصلاً نشست را باطل نمی‌کند.</li>
<li><b>با تغییر ردیف‌ها <code>meta.version</code> را بالا ببرید</b> تا نتایج قدیمی روی شناسه‌های جدید ننشینند.</li>
<li><b>تست‌های رقابتی (<code>3.2.6</code> و <code>6.2.3</code>) را سه بار تکرار کنید.</b></li>
</ul>
</div>

<hr>

<h2 dir="rtl" id="faq">❓ پرسش‌های پرتکرار</h2>

<details>
<summary><b>بدون دادن کد هم کار می‌کند؟</b></summary>
<br>
<p dir="rtl">بله. <code>Mode</code> را روی <code>demo</code> بگذارید. هیچ کدی خوانده نمی‌شود، بنر هشدار دمو در بالای صفحه ظاهر می‌شود، <code>meta.sourcesRead</code> خالی می‌ماند و داده‌ی نمونه متناسب با پشته‌ی شما تولید می‌شود.</p>
</details>

<details>
<summary><b>از چه پشته‌هایی پشتیبانی می‌کند؟</b></summary>
<br>
<p dir="rtl">از هر پشته‌ای. پرامپت پیشرفته چک‌لیست‌های اختصاصی API، موبایل، دسکتاپ/CLI، کتابخانه، صف‌ها و Web SSR را هم دارد.</p>
</details>

<details>
<summary><b>چرا یک فایل HTML به‌جای ابزارهای ابری؟</b></summary>
<br>
<p dir="rtl">چون روی هر سیستمی بدون حساب کاربری، سرور و نصب آفلاین باز می‌شود، کنار کد کامیت می‌شود و در Pull Request قابل‌مقایسه است.</p>
</details>

<details>
<summary><b>آیا جایگزین تست خودکار است؟</b></summary>
<br>
<p dir="rtl">نه، مکمل آن است. روی چیزهایی تمرکز دارد که اتوماسیون آن‌ها پرهزینه است: انقضای واقعی، آفلاین، رقابت چند تب، عرض ۳۶۰ پیکسل، فوکوس کیبورد، کاهش حرکت و دقیق بودن متن پیام خطا برای انسان.</p>
</details>

<details>
<summary><b>نتایج کجا ذخیره می‌شوند و چطور به اشتراک گذاشته می‌شوند؟</b></summary>
<br>
<p dir="rtl">در <code>localStorage</code> زیر کلید <code>tsp:v2:&lt;project&gt;:&lt;version&gt;</code>. با فعال کردن قابلیت <code>results</code> می‌توانید خروجی و ورودی JSON بگیرید یا فایل CSV سازگار با اکسل (با UTF-8 BOM و محافظ تزریق فرمول) دانلود کنید.</p>
</details>

<details>
<summary><b>فونت‌ها در حالت آفلاین کار می‌کنند؟</b></summary>
<br>
<p dir="rtl">بله. قالب هیچ درخواست شبکه‌ی بیرونی نمی‌فرستد. اگر فونت‌هایی مثل <code>Vazirmatn</code> یا <code>JetBrains Mono</code> روی سیستم نصب باشند استفاده می‌شوند، وگرنه فونت‌های سیستمی جایگزین به کار می‌روند.</p>
</details>

<details>
<summary><b>می‌توان خروجی Markdown گرفت؟</b></summary>
<br>
<p dir="rtl">بله. <code>Output format</code> را روی <code>md</code> بگذارید. <code>validate.py</code> فایل‌های Markdown را هم بررسی می‌کند.</p>
</details>

<hr>

<h2 dir="rtl" id="maintain">🔧 نگهداری مخزن</h2>

<div dir="rtl">
<p>هنگام به‌روزرسانی قواعد، فیلدهای اسکیما یا برچسب‌ها، این فایل‌ها را هم‌گام نگه دارید:</p>
<ol>
<li><code>skills/test-scenario-book/assets/scenarios.template.html</code> (مرجع اصلی رندر و کلیدهای <code>I18N</code>)</li>
<li><code>skills/test-scenario-book/scripts/validate.py</code></li>
<li><code>skills/test-scenario-book/references/</code> (<code>rules.md</code>، <code>data-format.md</code>، <code>checklists.md</code>)</li>
<li>هر ۴ پرامپت داخل <code>prompts/</code> (پایه و پیشرفته، انگلیسی و فارسی)</li>
<li>هر دو دموی داخل <code>examples/</code> (اعتبارسنجی مجدد با <code>--strict</code>)</li>
</ol>
</div>

<hr>

<h2 dir="rtl" id="license">📄 لایسنس</h2>

<p dir="rtl">تحت لایسنس MIT — فایل <a href="./LICENSE">LICENSE</a> را ببینید.</p>
