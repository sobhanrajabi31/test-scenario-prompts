(function () {
  'use strict';

  var PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  var THEME_KEY = 'tsp-ledger:theme';
  var LANG_KEY = 'tsp-ledger:lang';

  var isWin = false;
  try {
    isWin = /win/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '');
  } catch (_) {}

  var state = {
    lang: 'en',
    theme: 'light',
    spKey: 'auth',
    spMode: 'judgeable',
    verdicts: {},
    instTab: 'npx',
    os: isWin ? 'win' : 'unix',
    features: {
      source: true,
      priority: true,
      results: true,
      bugNotes: true,
      checklists: false
    }
  };

  try {
    var savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      state.theme = savedTheme;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      state.theme = 'dark';
    }
    var savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === 'en' || savedLang === 'fa') {
      state.lang = savedLang;
    }
  } catch (_) {}

  var I18N = {
    en: {
      skip: 'Skip to content',
      brand: 'Test Scenario Book',
      navSpecimen: 'Specimen',
      navLinter: 'Linter',
      navOptions: 'Options',
      navDemos: 'Demos',
      navInstall: 'Install',
      langSwitch: 'فارسی',
      themeToDark: 'Dark',
      themeToLight: 'Light',
      heroTitle: 'Manual QA scenarios read straight from your code.',
      heroLead: 'An Agent Skill with standalone prompts for chat tools. It reads your source files, writes a compact JSON data block into a fixed HTML template, and checks every expectation with Python.',
      ctaEn: 'Open English demo',
      ctaFa: 'Open Persian demo',
      ctaInstall: 'Jump to installation',
      spAuth: 'Auth guard',
      spRefresh: 'Silent refresh',
      spOffline: 'Offline state',
      spXss: 'XSS boundary',
      modeJudgeable: 'Judgeable',
      modeVague: 'Vague version',
      stPass: 'Pass',
      stFail: 'Fail',
      stNa: 'N/A',
      lblAction: 'Action',
      lblExpect: 'Expectation',
      stampedSuffix: 'stamped',
      lintTitle: 'Check an expectation before a tester sees it.',
      lintDesc: 'The Python validator rejects vague phrases in English and Persian so every row can be judged the same way by two different testers.',
      lintLabel: 'Expectation text',
      lintPlaceholder: 'Write a test expectation in English or Persian.',
      lintEmpty: 'Type an expectation above or pick one of the examples.',
      lintPass: 'Judgeable expectation (zero warnings).',
      lintWarn: 'Vague wording flagged:',
      lintSignals: 'Signals found:',
      lintTip: 'Add an exact message, HTTP status, count, or explicit non-event such as "no request is sent".',
      optTitle: 'The template stays untouched.',
      optDesc: 'The agent writes only JSON inside the data block. Toggle the five optional features to inspect the generated configuration.',
      optOutput: 'Generated configuration',
      optEnabled: 'enabled',
      optChecklistsOn: 'Stack-specific checklists enabled for API, Mobile, CLI, Library, Jobs, and Web SSR.',
      optChecklistsOff: 'Base web and security coverage only. Check checklists to add stack-specific items.',
      demoTitle: 'Two complete specimens, zero warnings.',
      demoDesc: 'Both files run on the same template with 11 sections, 113 checkable rows, and 64 reference rows, validated with strict mode.',
      demoEnName: 'English edition (left to right)',
      demoEnMeta: '113 scenarios, 64 reference rows',
      demoFaName: 'Persian edition (right to left)',
      demoFaMeta: 'Persian digits, ASCII IDs, normalized search',
      instTitle: 'Install the skill',
      instDesc: 'Works with the open Agent Skills specification. Pick your tool and copy the command.',
      tabPrompts: 'Prompts',
      tabValidate: 'Validate',
      copyCmd: 'Copy command',
      copy: 'Copy',
      copied: 'Copied'
    },
    fa: {
      skip: 'پرش به محتوا',
      brand: 'کتاب سناریوی تست',
      navSpecimen: 'نمونه',
      navLinter: 'بررسی‌گر',
      navOptions: 'گزینه‌ها',
      navDemos: 'دموها',
      navInstall: 'نصب',
      langSwitch: 'English',
      themeToDark: 'تیره',
      themeToLight: 'روشن',
      heroTitle: 'سناریوهای تست دستی، خوانده‌شده مستقیم از کد.',
      heroLead: 'یک Agent Skill همراه با پرامپت‌های مستقل برای ابزارهای چت. فایل‌های منبع را می‌خواند، بلوک JSON را داخل قالب ثابت HTML می‌نویسد و هر انتظار را با پایتون راستی‌آزمایی می‌کند.',
      ctaEn: 'باز کردن دموی انگلیسی',
      ctaFa: 'باز کردن دموی فارسی',
      ctaInstall: 'رفتن به بخش نصب',
      spAuth: 'گارد ورود',
      spRefresh: 'تازه‌سازی بی‌صدا',
      spOffline: 'حالت آفلاین',
      spXss: 'مرز XSS',
      modeJudgeable: 'قابل‌داوری',
      modeVague: 'نسخه‌ی مبهم',
      stPass: 'قبول',
      stFail: 'رد',
      stNa: 'نامربوط',
      lblAction: 'اقدام',
      lblExpect: 'انتظار',
      stampedSuffix: 'مهر شده',
      lintTitle: 'انتظار را پیش از رسیدن به دست تستر بررسی کنید.',
      lintDesc: 'اعتبارسنج پایتون عبارت‌های مبهم انگلیسی و فارسی را رد می‌کند تا دو تستر مختلف یک ردیف را دقیقاً یکسان قضاوت کنند.',
      lintLabel: 'متن انتظار',
      lintPlaceholder: 'یک متن انتظار به فارسی یا انگلیسی بنویسید.',
      lintEmpty: 'یک متن انتظار بنویسید یا یکی از نمونه‌های زیر را انتخاب کنید.',
      lintPass: 'انتظار قابل‌داوری است (بدون هشدار).',
      lintWarn: 'عبارت‌های مبهم شناسایی‌شده:',
      lintSignals: 'نشانه‌های دقیق پیدا‌شده:',
      lintTip: 'یک پیام دقیق، کد HTTP، عدد یا رویداد رخ‌ندادنی مثل «هیچ درخواستی ارسال نمی‌شود» اضافه کنید.',
      optTitle: 'قالب دست‌نخورده می‌ماند.',
      optDesc: 'ایجنت فقط JSON داخل بلوک داده را می‌نویسد. پنج گزینه‌ی اختیاری را تغییر دهید تا تنظیمات تولید‌شده را ببینید.',
      optOutput: 'تنظیمات تولید‌شده',
      optEnabled: 'فعال',
      optChecklistsOn: 'چک‌لیست‌های تخصصی برای API، موبایل، CLI، کتابخانه، صف‌ها و Web SSR فعال است.',
      optChecklistsOff: 'پوشش پایه‌ی وب و امنیت فعال است. برای موارد تخصصی، checklists را تیک بزنید.',
      demoTitle: 'دو کتاب کامل، صفر هشدار.',
      demoDesc: 'هر دو فایل روی یک قالب واحد با ۱۱ بخش، ۱۱۳ ردیف قابل‌بررسی و ۶۴ ردیف مرجع اجرا می‌شوند و با حالت سخت‌گیرانه تأیید شده‌اند.',
      demoEnName: 'نسخه‌ی انگلیسی (چپ‌به‌راست)',
      demoEnMeta: '۱۱۳ سناریو، ۶۴ ردیف مرجع',
      demoFaName: 'نسخه‌ی فارسی (راست‌به‌چپ)',
      demoFaMeta: 'ارقام فارسی، شناسه‌های ASCII و جست‌وجوی نرمال‌شده',
      instTitle: 'نصب اسکیل',
      instDesc: 'سازگار با استاندارد Agent Skills. ابزار خود را انتخاب کنید و دستور را کپی نمایید.',
      tabPrompts: 'پرامپت‌ها',
      tabValidate: 'اعتبارسنجی',
      copyCmd: 'کپی دستور',
      copy: 'کپی',
      copied: 'کپی شد'
    }
  };

  var SPECIMENS = {
    auth: {
      id: '1.2.7',
      file: 'src/Catalog.Api/Controllers/AuthController.cs:48-56',
      startLine: 48,
      code: [
        'var user = await _users.FindByEmailAsync(email);',
        'if (user is null || !_hasher.Verify(user, req.Password))',
        '    return Unauthorized(new { error = "Invalid email or password." });'
      ],
      noteKind: 'is-sec',
      en: {
        action: 'Submit a known email with a wrong password, then submit an unknown email with any 8-character password.',
        expect: 'Both return HTTP 401 with byte-identical text: "Invalid email or password.".',
        vague: 'Test login with wrong credentials and confirm it works correctly.',
        vagueWhy: 'Does not check whether wrong password and unknown email share identical wording, which hides a user-enumeration flaw.',
        note: 'Security: Any difference between wrong password and unknown account exposes which emails exist.'
      },
      fa: {
        action: 'یک‌بار ایمیل موجود با رمز اشتباه و یک‌بار ایمیل ناموجود با رمز ۸ کاراکتری ارسال کنید.',
        expect: 'هر دو HTTP 401 با متن بایت‌به‌بایت یکسان "Invalid email or password." برمی‌گردانند.',
        vague: 'لاگین را با رمز اشتباه تست کنید و مطمئن شوید درست کار می‌کند.',
        vagueWhy: 'یکسان بودن پیام رمز اشتباه و ایمیل ناموجود را نمی‌سنجد و آسیب‌پذیری شمارش کاربر پنهان می‌ماند.',
        note: 'امنیت: هر تفاوتی بین این دو پیام، وجود یا نبود حساب کاربری را لو می‌دهد.'
      }
    },
    refresh: {
      id: '2.4.3',
      file: 'src/web/js/api.js:40-53',
      startLine: 40,
      code: [
        'if (!inFlightRefresh) {',
        '  inFlightRefresh = fetch("/api/auth/refresh", { method: "POST" })',
        '    .finally(() => { inFlightRefresh = null; });',
        '}',
        'return inFlightRefresh;'
      ],
      noteKind: 'is-info',
      en: {
        action: 'After the access token expires, open three catalog items at the same time.',
        expect: 'Exactly 1 POST /api/auth/refresh request is sent, and all three item requests finish with HTTP 200.',
        vague: 'Wait for the token to expire and make sure refresh is handled properly.',
        vagueWhy: 'Three parallel refreshes can look fine in the UI while breaking token rotation in production.',
        note: 'Design rationale: Refresh calls share one in-flight promise. More than one refresh in the Network tab is the bug.'
      },
      fa: {
        action: 'پس از انقضای توکن دسترسی، سه آیتم کاتالوگ را هم‌زمان باز کنید.',
        expect: 'دقیقاً ۱ درخواست POST /api/auth/refresh ارسال می‌شود و هر سه درخواست با کد 200 موفق می‌شوند.',
        vague: 'صبر کنید توکن منقضی شود و بررسی کنید تازه‌سازی به‌درستی انجام می‌شود.',
        vagueWhy: 'ارسال سه درخواست refresh هم‌زمان در ظاهر صفحه دیده نمی‌شود اما چرخش توکن را خراب می‌کند.',
        note: 'منطق طراحی: درخواست‌های تازه‌سازی پشت یک promise مشترک یکتا می‌شوند؛ بیشتر از یک refresh باگ است.'
      }
    },
    offline: {
      id: '5.1.1',
      file: 'src/web/js/api.js:102-112',
      startLine: 102,
      code: [
        'if (!navigator.onLine) {',
        '  return {',
        '    kind: "offline",',
        '    message: "You appear to be offline. Check your connection."',
        '  }; // Do NOT clear auth tokens here',
        '}'
      ],
      noteKind: 'is-warn',
      en: {
        action: 'Set DevTools Network to Offline and submit the login form.',
        expect: 'Shows "You appear to be offline. Check your connection." and auth tokens remain in storage.',
        vague: 'Turn off the network and verify the app behaves as expected.',
        vagueWhy: 'Says nothing about token retention or distinct error wording, letting accidental logouts slip through.',
        note: 'Warning: Offline errors and invalid-credential errors must never share copy or clear stored tokens.'
      },
      fa: {
        action: 'شبکه را در DevTools روی Offline بگذارید و فرم ورود را ارسال کنید.',
        expect: 'پیام "You appear to be offline. Check your connection." نمایش داده می‌شود و توکن‌ها پاک نمی‌شوند.',
        vague: 'اینترنت را قطع کنید و ببینید رفتار برنامه مطابق انتظار است.',
        vagueWhy: 'نه درباره‌ی حفظ توکن چیزی می‌گوید و نه درباره‌ی تفاوت پیام خطا؛ خروج ناخواسته بی‌صدا رد می‌شود.',
        note: 'هشدار: خطای آفلاین و رمز اشتباه هرگز نباید متن مشترک داشته باشند یا توکن‌ها را پاک کنند.'
      }
    },
    xss: {
      id: '3.2.4',
      file: 'src/web/js/catalog.js:84',
      startLine: 84,
      code: [
        'const emptyMsg = document.createElement("p");',
        'emptyMsg.textContent = `No items match "${query}".`;',
        'container.appendChild(emptyMsg);'
      ],
      noteKind: 'is-sec',
      en: {
        action: 'Search for <img src=x onerror=alert(1)> in the catalog filter input.',
        expect: 'Literal text <img src=x onerror=alert(1)> appears; no alert opens and no image element is inserted.',
        vague: 'Test search with special characters and verify it should work safely.',
        vagueWhy: 'Special characters covers quotes and spaces, whereas an explicit payload verifies DOM escaping.',
        note: 'Security: Every echoed search query, name, and banner must render via textContent.'
      },
      fa: {
        action: 'عبارت <img src=x onerror=alert(1)> را در فیلد جست‌وجوی کاتالوگ وارد کنید.',
        expect: 'متن خام <img src=x onerror=alert(1)> نمایش داده می‌شود؛ هیچ alert باز نمی‌شود و تگ img ساخته نمی‌شود.',
        vague: 'جست‌وجو را با کاراکترهای خاص امتحان کنید تا به‌خوبی کار کند.',
        vagueWhy: 'کاراکتر خاص ممکن است فقط فاصله و ویرگول باشد؛ بررسی تزریق نیاز به payload دقیق دارد.',
        note: 'امنیت: هر عبارت جست‌وجو یا نام بازتاب‌یافته باید با textContent رندر شود.'
      }
    }
  };

  var VAGUE_EN = ['works correctly', 'work correctly', 'as expected', 'properly', 'should work', 'behaves correctly', 'is handled'];
  var VAGUE_FA = ['درست کار', 'به‌درستی', 'بدرستی', 'به درستی', 'مطابق انتظار', 'به‌خوبی'];

  var PRESETS = [
    { label: 'EN vague', text: 'Login works correctly and errors are handled properly as expected.' },
    { label: 'EN judgeable', text: 'Returns HTTP 401 with "Invalid email or password."; no tokens are written.' },
    { label: 'FA مبهم', text: 'فرم ورود درست کار می‌کند و خطاها به‌درستی و مطابق انتظار نمایش داده می‌شوند.' },
    { label: 'FA قابل‌داوری', text: 'کد 401 با پیام "Email is required." برمی‌گردد و هیچ درخواستی ارسال نمی‌شود.' },
    { label: 'XSS check', text: '<img src=x onerror=alert(1)> renders as literal text; no alert dialog opens.' }
  ];

  var OPTIONS = [
    {
      key: 'source',
      en: ['Source references', 'Show file:line citations under each checkable row.'],
      fa: ['ارجاع به منبع کد', 'نمایش مسیر و خط کد زیر هر ردیف قابل‌بررسی.']
    },
    {
      key: 'priority',
      en: ['Priority and preconditions', 'Add P0, P1, P2 filters and an optional starting state line.'],
      fa: ['اولویت و پیش‌شرط', 'افزودن فیلتر P0 تا P2 و خط پیش‌شرط اختیاری.']
    },
    {
      key: 'results',
      en: ['Run metadata and exports', 'Enable tester, build, environment fields plus JSON and CSV export.'],
      fa: ['اطلاعات اجرا و خروجی‌ها', 'فعال‌سازی فیلدهای تستر/بیلد/محیط به همراه خروجی JSON و CSV.']
    },
    {
      key: 'bugNotes',
      en: ['Failure notes and bug links', 'Reveal note and safe http/https link fields on failed rows.'],
      fa: ['یادداشت خطا و لینک باگ', 'نمایش کادر یادداشت و لینک امن روی ردیف‌های ردشده.']
    },
    {
      key: 'checklists',
      en: ['Stack checklists', 'Include API, Mobile, CLI, Library, Jobs, and Web SSR checks.'],
      fa: ['چک‌لیست‌های تخصصی', 'افزودن موارد API، موبایل، CLI، کتابخانه، صف‌ها و Web SSR.']
    }
  ];

  var REPO_URL = 'https://github.com/sobhanrajabi31/test-scenario-prompts.git';

  function makeToolCmd(unixDir, winDir) {
    return {
      unix: 'git clone --depth 1 ' + REPO_URL + ' /tmp/tsp-skill && mkdir -p ' + unixDir + ' && cp -r /tmp/tsp-skill/skills/test-scenario-book ' + unixDir + '/ && rm -rf /tmp/tsp-skill',
      win: 'git clone --depth 1 ' + REPO_URL + ' $env:TEMP\\tsp-skill; New-Item -ItemType Directory -Force ' + winDir + ' | Out-Null; Copy-Item -Recurse -Force $env:TEMP\\tsp-skill\\skills\\test-scenario-book ' + winDir + '\\; Remove-Item -Recurse -Force $env:TEMP\\tsp-skill'
    };
  }

  var INSTALL_TOOLS = {
    npx: {
      path: 'Agent Skills CLI (all supported tools)',
      crossPlatform: true,
      cmd: 'npx skills add sobhanrajabi31/test-scenario-prompts --skill test-scenario-book',
      en: 'Cross-platform command (macOS, Linux, Windows). Requires Node.js and installs test-scenario-book for your agent.',
      fa: 'دستور چندسکویی (macOS، Linux و Windows). نیازمند Node.js است و اسکیل test-scenario-book را برای ایجنت شما نصب می‌کند.'
    },
    antigravity: {
      path: '.agents/skills/test-scenario-book',
      cmds: makeToolCmd('.agents/skills', '.agents\\skills'),
      en: 'Workspace install path for Antigravity. Global path: ~/.gemini/config/skills/test-scenario-book',
      fa: 'مسیر نصب پروژه‌ای برای Antigravity. مسیر سراسری: ~/.gemini/config/skills/test-scenario-book'
    },
    claude: {
      path: '.claude/skills/test-scenario-book',
      cmds: makeToolCmd('.claude/skills', '.claude\\skills'),
      en: 'Workspace install path for Claude Code. Global path: ~/.claude/skills/test-scenario-book',
      fa: 'مسیر نصب پروژه‌ای برای Claude Code. مسیر سراسری: ~/.claude/skills/test-scenario-book'
    },
    cursor: {
      path: '.cursor/skills/test-scenario-book',
      cmds: makeToolCmd('.cursor/skills', '.cursor\\skills'),
      en: 'Workspace install path for Cursor. Global path: ~/.cursor/skills/test-scenario-book',
      fa: 'مسیر نصب پروژه‌ای برای Cursor. مسیر سراسری: ~/.cursor/skills/test-scenario-book'
    },
    codex: {
      path: '.agents/skills/test-scenario-book',
      cmds: makeToolCmd('.agents/skills', '.agents\\skills'),
      en: 'Workspace install path for Codex. Global path: ~/.codex/skills/test-scenario-book',
      fa: 'مسیر نصب پروژه‌ای برای Codex. مسیر سراسری: ~/.codex/skills/test-scenario-book'
    },
    copilot: {
      path: '.github/skills/test-scenario-book',
      cmds: makeToolCmd('.github/skills', '.github\\skills'),
      en: 'Workspace install path for GitHub Copilot.',
      fa: 'مسیر نصب پروژه‌ای برای GitHub Copilot.'
    }
  };

  var INSTALL_LISTS = {
    prompts: {
      en: {
        desc: 'Use these standalone prompts in chat interfaces that do not support Agent Skills.',
        rows: [
          ['Base prompt (English)', 'prompts/test-scenario-prompt.md'],
          ['Base prompt (Persian)', 'prompts/test-scenario-prompt-fa.md'],
          ['Advanced prompt (English)', 'prompts/test-scenario-prompt-advanced.md'],
          ['Advanced prompt (Persian)', 'prompts/test-scenario-prompt-advanced-fa.md']
        ]
      },
      fa: {
        desc: 'در محیط‌های چت بدون پشتیبانی از Agent Skill از این پرامپت‌های مستقل استفاده کنید.',
        rows: [
          ['پرامپت پایه (انگلیسی)', 'prompts/test-scenario-prompt.md'],
          ['پرامپت پایه (فارسی)', 'prompts/test-scenario-prompt-fa.md'],
          ['پرامپت پیشرفته (انگلیسی)', 'prompts/test-scenario-prompt-advanced.md'],
          ['پرامپت پیشرفته (فارسی)', 'prompts/test-scenario-prompt-advanced-fa.md']
        ]
      }
    },
    validate: {
      en: {
        desc: 'Requires Python 3.8+ standard library only. Checks template integrity, IDs, roles, and vague phrases.',
        rows: [
          ['Validate HTML output', 'python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.html'],
          ['Strict mode', 'python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.html --strict'],
          ['Validate Markdown output', 'python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.md']
        ]
      },
      fa: {
        desc: 'فقط نیازمند کتابخانه‌ی استاندارد پایتون است و سلامت قالب، شناسه‌ها، نقش‌ها و عبارت‌های مبهم را می‌سنجد.',
        rows: [
          ['اعتبارسنجی خروجی HTML', 'python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.html'],
          ['حالت سخت‌گیرانه', 'python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.html --strict'],
          ['اعتبارسنجی خروجی Markdown', 'python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.md']
        ]
      }
    }
  };

  function fmt(n) {
    var s = String(n);
    if (state.lang !== 'fa') return s;
    return s.replace(/[0-9]/g, function (d) { return PERSIAN_DIGITS[d.charCodeAt(0) - 48]; });
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    var dict = I18N[state.lang];
    var btn = document.getElementById('theme-toggle');
    btn.textContent = state.theme === 'dark' ? dict.themeToLight : dict.themeToDark;
  }

  function applyLang() {
    var dict = I18N[state.lang];
    document.documentElement.setAttribute('lang', state.lang);
    document.documentElement.setAttribute('dir', state.lang === 'fa' ? 'rtl' : 'ltr');

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i18n');
      if (dict[k]) nodes[i].textContent = dict[k];
    }
    document.getElementById('val-input').setAttribute('placeholder', dict.lintPlaceholder);
    applyTheme();
    renderSpecimen();
    runLinter();
    renderOptions();
    renderInstall();
  }

  function renderSpecimen() {
    var dict = I18N[state.lang];
    var sp = SPECIMENS[state.spKey];
    var copy = sp[state.lang];
    var verdict = state.verdicts[state.spKey] || '';

    document.getElementById('sp-file').textContent = sp.file;
    document.getElementById('sp-id').textContent = sp.id;

    var codeWrap = document.getElementById('sp-code');
    codeWrap.textContent = '';
    for (var i = 0; i < sp.code.length; i++) {
      var row = document.createElement('div');
      row.className = 'code-line';
      var ln = document.createElement('span');
      ln.className = 'line-no';
      ln.textContent = String(sp.startLine + i);
      var tx = document.createElement('span');
      tx.textContent = sp.code[i];
      row.appendChild(ln);
      row.appendChild(tx);
      codeWrap.appendChild(row);
    }

    var isVague = state.spMode === 'vague';
    document.getElementById('mode-judgeable').classList.toggle('is-active', !isVague);
    document.getElementById('mode-judgeable').setAttribute('aria-pressed', !isVague ? 'true' : 'false');
    document.getElementById('mode-vague').classList.toggle('is-active', isVague);
    document.getElementById('mode-vague').setAttribute('aria-pressed', isVague ? 'true' : 'false');

    document.getElementById('sp-judgeable-view').hidden = isVague;
    document.getElementById('sp-vague-view').hidden = !isVague;
    document.getElementById('sp-controls').hidden = isVague;

    document.getElementById('sp-action').textContent = copy.action;
    document.getElementById('sp-expect').textContent = copy.expect;
    document.getElementById('sp-vague-text').textContent = copy.vague;
    document.getElementById('sp-vague-why').textContent = copy.vagueWhy;

    var noteEl = document.getElementById('sp-note');
    noteEl.textContent = copy.note;
    noteEl.className = 'margin-note ' + sp.noteKind;

    var verdictCell = document.getElementById('sp-verdict');
    verdictCell.setAttribute('data-state', isVague ? '' : verdict);

    var stampSlot = document.getElementById('sp-stamp');
    stampSlot.textContent = '';
    if (!isVague && verdict) {
      var badge = document.createElement('span');
      badge.className = 'stamp-badge is-' + verdict;
      badge.textContent = verdict === 'pass' ? dict.stPass : (verdict === 'fail' ? dict.stFail : dict.stNa);
      stampSlot.appendChild(badge);
    }

    var btns = document.querySelectorAll('#sp-controls .stamp-btn');
    for (var b = 0; b < btns.length; b++) {
      btns[b].setAttribute('aria-pressed', btns[b].getAttribute('data-act') === verdict ? 'true' : 'false');
    }

    var count = 0;
    for (var k in state.verdicts) {
      if (state.verdicts[k]) count++;
    }
    document.getElementById('sp-tally').textContent = fmt(count) + ' / ' + fmt(4) + ' ' + dict.stampedSuffix;
    document.getElementById('sp-progress-fill').style.width = (count * 25) + '%';
  }

  function renderPresets() {
    var wrap = document.getElementById('val-presets');
    wrap.textContent = '';
    for (var i = 0; i < PRESETS.length; i++) {
      (function (preset) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'preset-chip';
        btn.textContent = preset.label;
        btn.addEventListener('click', function () {
          document.getElementById('val-input').value = preset.text;
          runLinter();
        });
        wrap.appendChild(btn);
      })(PRESETS[i]);
    }
  }

  function runLinter() {
    var dict = I18N[state.lang];
    var text = document.getElementById('val-input').value.trim();
    var out = document.getElementById('val-output');
    out.textContent = '';

    if (!text) {
      out.className = 'result-cell';
      var empty = document.createElement('p');
      empty.className = 'result-note';
      empty.textContent = dict.lintEmpty;
      out.appendChild(empty);
      return;
    }

    var lower = text.toLowerCase();
    var hits = [];
    for (var i = 0; i < VAGUE_EN.length; i++) {
      if (lower.indexOf(VAGUE_EN[i]) !== -1) hits.push(VAGUE_EN[i]);
    }
    for (var j = 0; j < VAGUE_FA.length; j++) {
      if (lower.indexOf(VAGUE_FA[j]) !== -1) hits.push(VAGUE_FA[j]);
    }

    var signals = [];
    if (/\b[1-5]\d{2}\b/.test(text)) signals.push('HTTP status');
    if (/"[^"]+"|'[^']+'|«[^»]+»/.test(text)) signals.push('exact string');
    if (/\b\d+\b|[۰-۹]+/.test(text)) signals.push('number');
    if (/no request|not cleared|does not reload|no alert|هیچ درخواستی|پاک نمی‌شوند|باز نمی‌شود/.test(lower)) {
      signals.push('explicit non-event');
    }

    var title = document.createElement('p');
    title.className = 'result-title';

    if (hits.length > 0) {
      out.className = 'result-cell is-warn';
      title.textContent = dict.lintWarn + ' ' + fmt(hits.length);
      out.appendChild(title);
      var ul = document.createElement('ul');
      ul.className = 'result-list';
      for (var k = 0; k < hits.length; k++) {
        var li = document.createElement('li');
        li.textContent = hits[k];
        ul.appendChild(li);
      }
      out.appendChild(ul);
    } else {
      out.className = 'result-cell is-pass';
      title.textContent = dict.lintPass;
      out.appendChild(title);
      var p = document.createElement('p');
      p.className = 'result-note';
      p.textContent = signals.length > 0 ? dict.lintSignals + ' ' + signals.join(', ') : dict.lintTip;
      out.appendChild(p);
    }
  }

  function renderOptions() {
    var dict = I18N[state.lang];
    var list = document.getElementById('cfg-list');
    list.textContent = '';

    var count = 0;
    for (var i = 0; i < OPTIONS.length; i++) {
      (function (opt) {
        var checked = !!state.features[opt.key];
        if (checked) count++;
        var label = document.createElement('label');
        label.className = 'opt-row';
        var input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = checked;
        input.addEventListener('change', function () {
          state.features[opt.key] = input.checked;
          renderOptions();
        });
        var box = document.createElement('div');
        var st = document.createElement('strong');
        st.textContent = opt[state.lang][0];
        var sp = document.createElement('span');
        sp.textContent = opt[state.lang][1];
        box.appendChild(st);
        box.appendChild(sp);
        label.appendChild(input);
        label.appendChild(box);
        list.appendChild(label);
      })(OPTIONS[i]);
    }

    document.getElementById('cfg-count').textContent = fmt(count) + ' / ' + fmt(5) + ' ' + dict.optEnabled;
    document.getElementById('cfg-json').textContent = JSON.stringify({
      features: {
        source: !!state.features.source,
        priority: !!state.features.priority,
        results: !!state.features.results,
        bugNotes: !!state.features.bugNotes
      }
    }, null, 2);
    document.getElementById('cfg-note').textContent = state.features.checklists ? dict.optChecklistsOn : dict.optChecklistsOff;
  }

  function makeCopyBtn(text, labelKey) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = I18N[state.lang][labelKey];
    btn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = I18N[state.lang].copied;
          btn.classList.add('is-copied');
          setTimeout(function () {
            btn.textContent = I18N[state.lang][labelKey];
            btn.classList.remove('is-copied');
          }, 1400);
        }).catch(function () {});
      }
    });
    return btn;
  }

  function renderInstall() {
    var body = document.getElementById('inst-body');
    body.textContent = '';

    var tool = INSTALL_TOOLS[state.instTab];
    if (tool) {
      var head = document.createElement('div');
      head.className = 'cmd-header';

      var pathEl = document.createElement('span');
      pathEl.className = 'cmd-path';
      pathEl.textContent = tool.path;
      head.appendChild(pathEl);

      var controls = document.createElement('div');
      controls.className = 'cmd-controls';

      if (!tool.crossPlatform) {
        var osSwitch = document.createElement('div');
        osSwitch.className = 'os-switch';
        osSwitch.setAttribute('role', 'group');
        osSwitch.setAttribute('aria-label', 'Operating system');

        var unixBtn = document.createElement('button');
        unixBtn.type = 'button';
        unixBtn.className = 'os-btn' + (state.os === 'unix' ? ' is-active' : '');
        unixBtn.textContent = 'macOS / Linux';
        unixBtn.setAttribute('aria-pressed', state.os === 'unix' ? 'true' : 'false');
        unixBtn.addEventListener('click', function () {
          state.os = 'unix';
          renderInstall();
        });

        var winBtn = document.createElement('button');
        winBtn.type = 'button';
        winBtn.className = 'os-btn' + (state.os === 'win' ? ' is-active' : '');
        winBtn.textContent = 'Windows';
        winBtn.setAttribute('aria-pressed', state.os === 'win' ? 'true' : 'false');
        winBtn.addEventListener('click', function () {
          state.os = 'win';
          renderInstall();
        });

        osSwitch.appendChild(unixBtn);
        osSwitch.appendChild(winBtn);
        controls.appendChild(osSwitch);
      }

      var cmdText = tool.crossPlatform ? tool.cmd : tool.cmds[state.os];
      var prefixText = (!tool.crossPlatform && state.os === 'win') ? 'PS>' : '$';
      controls.appendChild(makeCopyBtn(cmdText, 'copyCmd'));
      head.appendChild(controls);
      body.appendChild(head);

      var strip = document.createElement('div');
      strip.className = 'cmd-strip';
      var prefix = document.createElement('span');
      prefix.className = 'cmd-prefix';
      prefix.textContent = prefixText;
      var codeEl = document.createElement('span');
      codeEl.className = 'cmd-text';
      codeEl.textContent = cmdText;
      strip.appendChild(prefix);
      strip.appendChild(codeEl);
      body.appendChild(strip);

      var foot = document.createElement('p');
      foot.className = 'cmd-foot';
      foot.textContent = tool[state.lang];
      body.appendChild(foot);
      return;
    }

    var data = INSTALL_LISTS[state.instTab][state.lang];
    var wrap = document.createElement('div');
    wrap.className = 'inst-list-wrap';
    var desc = document.createElement('p');
    desc.className = 'inst-desc';
    desc.textContent = data.desc;
    wrap.appendChild(desc);

    for (var i = 0; i < data.rows.length; i++) {
      var item = data.rows[i];
      var row = document.createElement('div');
      row.className = 'inst-row';
      var info = document.createElement('div');
      info.className = 'inst-row-info';
      var st = document.createElement('strong');
      st.textContent = item[0];
      var cd = document.createElement('code');
      cd.textContent = item[1];
      info.appendChild(st);
      info.appendChild(cd);
      row.appendChild(info);
      row.appendChild(makeCopyBtn(item[1], 'copy'));
      wrap.appendChild(row);
    }
    body.appendChild(wrap);
  }

  /* Events */
  document.getElementById('theme-toggle').addEventListener('click', function () {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, state.theme); } catch (_) {}
    applyTheme();
  });

  document.getElementById('lang-toggle').addEventListener('click', function () {
    state.lang = state.lang === 'en' ? 'fa' : 'en';
    try { localStorage.setItem(LANG_KEY, state.lang); } catch (_) {}
    applyLang();
  });

  var spTabs = document.querySelectorAll('.sp-tab');
  for (var t = 0; t < spTabs.length; t++) {
    spTabs[t].addEventListener('click', function () {
      state.spKey = this.getAttribute('data-sp');
      for (var k = 0; k < spTabs.length; k++) {
        var on = spTabs[k] === this;
        spTabs[k].classList.toggle('is-active', on);
        spTabs[k].setAttribute('aria-selected', on ? 'true' : 'false');
      }
      renderSpecimen();
    });
  }

  document.getElementById('mode-judgeable').addEventListener('click', function () {
    state.spMode = 'judgeable';
    renderSpecimen();
  });
  document.getElementById('mode-vague').addEventListener('click', function () {
    state.spMode = 'vague';
    renderSpecimen();
  });

  var stampBtns = document.querySelectorAll('#sp-controls .stamp-btn');
  for (var s = 0; s < stampBtns.length; s++) {
    stampBtns[s].addEventListener('click', function () {
      var act = this.getAttribute('data-act');
      state.verdicts[state.spKey] = state.verdicts[state.spKey] === act ? '' : act;
      renderSpecimen();
    });
  }

  document.getElementById('val-input').addEventListener('input', runLinter);

  var instTabs = document.querySelectorAll('.inst-tab');
  for (var q = 0; q < instTabs.length; q++) {
    instTabs[q].addEventListener('click', function () {
      state.instTab = this.getAttribute('data-inst');
      for (var k = 0; k < instTabs.length; k++) {
        var on = instTabs[k] === this;
        instTabs[k].classList.toggle('is-active', on);
        instTabs[k].setAttribute('aria-selected', on ? 'true' : 'false');
      }
      renderInstall();
    });
  }

  /* Init */
  renderPresets();
  document.getElementById('val-input').value = PRESETS[0].text;
  applyLang();
})();
