
    // =========================================================
    // 1. GROUNDED DATA: MUSEUM OF FAILURES WITH DIRECT SOURCES
    // =========================================================
    const MUSEUM_CASES = [
      {
        title: "DoNotPay (۲۰۲۵)",
        badge: "وکیل رباتی",
        badgeColor: "bg-amber-100 text-amber-900",
        stat: "۱۹۳ هزار دلار برای جبران خسارت",
        summary: "شرکت می‌گفت باتش می‌تونه کار وکیل رو انجام بده. کمیسیون تجارت فدرال آمریکا در دستور نهایی، شرکت رو ملزم به پرداخت خسارت کرد و چنین تبلیغی رو بدون شواهد کافی ممنوع کرد.",
        lesson: "قبل از اینکه بنویسی «مثل یه متخصص»، ببین برای اثباتش چه آزمونی داری.",
        sourceLabel: "FTC",
        sourceUrl: "https://www.ftc.gov/legal-library/browse/cases-proceedings/donotpay"
      },
      {
        title: "Air Canada (۲۰۲۴)",
        badge: "قول اشتباه",
        badgeColor: "bg-rose-100 text-rose-900",
        stat: "اول بلیت رو بخر، بعداً تخفیف بگیر؟",
        summary: "بات به مسافر گفت بعد از سفر هم می‌تونه برای تخفیف سوگ درخواست بده. مقررات شرکت چیز دیگه‌ای می‌گفت. مرجع حل اختلاف بریتیش کلمبیا در این پرونده شرکت رو مسئول اطلاعات اشتباه سایتش دونست.",
        lesson: "شرایط تخفیف رو از همون منبعی بخون که سیستم فروش استفاده می‌کنه.",
        sourceLabel: "متن رأی",
        sourceUrl: "https://www.thesedonaconference.org/sites/default/files/meeting_paper/Moffet%2520v%2520AirCanada.pdf"
      },
      {
        title: "GOV.UK Chat (۲۰۲۴)",
        badge: "آزمایش اولیه",
        badgeColor: "bg-amber-100 text-amber-900",
        stat: "جواب به‌دردبخور بود، ولی درست هم بود؟",
        summary: "از ۱۵۷ نفری که توی نظرسنجی شرکت کردن، نزدیک ۷۰٪ جواب‌ها رو مفید دونستن. با این حال، توی بررسی کارشناسی، دقت جواب‌ها به حد مورد انتظار برای سایت دولت نرسید.",
        lesson: "رضایت کاربر و درستی جواب رو جدا بسنج. کاربر ممکنه هنوز متوجه اشتباه نشده باشه.",
        sourceLabel: "گزارش تیم",
        sourceUrl: "https://insidegovuk.blog.gov.uk/2024/01/18/the-findings-of-our-first-generative-ai-experiment-gov-uk-chat/"
      },
      {
        title: "DPD (۲۰۲۴)",
        badge: "دردسر برند",
        badgeColor: "bg-rose-100 text-rose-900",
        stat: "مشتری بسته‌اش رو می‌خواست، بات شعر گفت!",
        summary: "مشتری وقتی از پیگیری بسته نتیجه نگرفت، از بات خواست شعر بگه و از شرکت بد بگه. بات هم قبول کرد. شرکت بعد از این ماجرا بخش هوش مصنوعی چت رو غیرفعال کرد.",
        lesson: "توی تست، نقش مشتری کلافه‌ای رو بازی کن که از مسیر عادی گفت‌وگو خارج می‌شه.",
        sourceLabel: "گاردین",
        sourceUrl: "https://www.theguardian.com/technology/2024/jan/20/dpd-ai-chatbot-swears-calls-itself-useless-and-criticises-firm"
      },
      {
        title: "Klarna (۲۰۲۵)",
        badge: "کیفیت پشتیبانی",
        badgeColor: "bg-amber-100 text-amber-900",
        stat: "هزینه کم شد، کیفیت چی؟",
        summary: "مدیرعامل کلارنا دربارهٔ پشتیبانی گفت وقتی هزینه بیش از حد توی تصمیم‌گیری وزن پیدا کرد، کیفیت کار پایین اومد.",
        lesson: "کنار هزینهٔ هر چت، تعداد مشتری‌هایی رو هم بشمار که برای همون مشکل برمی‌گردن.",
        sourceLabel: "Fortune",
        sourceUrl: "https://fortune.com/2025/10/10/klarna-ceo-sebastian-siemiatkowski-halved-workforce-says-tech-ceos-sugarcoating-ai-impact-on-jobs-mass-unemployment-warning/"
      },
      {
        title: "McDonald’s (۲۰۲۴)",
        badge: "سفارش صوتی",
        badgeColor: "bg-rose-100 text-rose-900",
        stat: "پایان آزمایش سفارش‌گیری با IBM",
        summary: "مک‌دونالد بعد از حدود دو سال و نیم به آزمایش سیستم صوتی سفارش‌گیری با IBM پایان داد. پایان این آزمایش به معنی کنار گذاشتن کامل سفارش صوتی نبود.",
        lesson: "قبل از گسترش آزمایش، مشخص کن چند بار دخالت کارمند برای اصلاح سفارش قابل قبوله.",
        sourceLabel: "NRN",
        sourceUrl: "https://www.nrn.com/quick-service/mcdonald-s-is-ending-its-ai-drive-thru-test-with-ibm"
      },
      {
        title: "MyCity نیویورک (۲۰۲۴)",
        badge: "راهنمای شهری",
        badgeColor: "bg-amber-100 text-amber-900",
        stat: "وقتی راهنمای شهرداری قانون رو اشتباه می‌گه",
        summary: "خبرنگارها از بات شهرداری دربارهٔ اجارهٔ خونه پرسیدن. بات به صاحب‌خونه‌ها گفت می‌تونن متقاضی رو به‌خاطر استفاده از کمک‌هزینهٔ مسکن رد کنن، در حالی که این کار در بیشتر موارد خلاف مقررات شهره.",
        lesson: "برای سؤال حساس، مسیر رسیدن به متن مقررات و کارشناس رو کوتاه کن.",
        sourceLabel: "Documented",
        sourceUrl: "https://documentedny.com/2024/03/29/ai-chatbot-illegal-business-nyc/"
      }
    ];

    // =========================================================
    // 2. QUICK TRIAGE QUESTIONS (6)
    // =========================================================
    const QUICK_QUESTIONS = [
      {
        id: 'q1', dim: 'تناسب وظیفه', redFlag: true,
        text: 'توی نمونه‌های واقعی کاربرهات دیدی که جست‌وجو، فیلتر یا صفحهٔ سؤال‌های پرتکرار جوابشون رو نمی‌ده و باید چند سؤال پشت‌سرهم ازشون بپرسی؟',
        hint: 'چند تیکت یا پیام آخر کاربرهات رو نگاه کن. اگه راه ساده‌تر مثل فیلتر، جست‌وجوی بهتر یا متن راهنما هنوز جواب می‌ده، فعلاً گفت‌وگو لازم نیست.',
        source: 'Task–Technology Fit • NN/g'
      },
      {
        id: 'q2', dim: 'حجم و اقتصاد', redFlag: false,
        text: 'یه برآورد داری که چقدر زمان یا هزینه صرفه‌جویی می‌شه و در برابرش هزینهٔ ساخت، سرویس و نگهداری بات چقدره؟',
        hint: 'زمان پاسخ‌گویی فعلی و تعداد درخواست‌های ماهانه رو برآورد کن؛ هزینهٔ مدل، به‌روزرسانی جواب‌ها و بررسی خطاها رو هم داخل حساب بیار.',
        source: 'QJE 2025 • CFPB'
      },
      {
        id: 'q3', dim: 'آمادگی داده', redFlag: true,
        text: 'جواب‌های درست و قوانین کاریت یه جای مشخص ثبت شده و یه نفر مسئول به‌روز نگه داشتنشونه (نه فقط توی ذهن کارمندها)؟',
        hint: 'بات باید از منبع قابل ارجاع جواب بده. برای سؤال‌های پرتکرار، جواب تأییدشده و تاریخ آخرین به‌روزرسانی رو مشخص کن.',
        source: 'NIST AI RMF • Google PAIR'
      },
      {
        id: 'q4', dim: 'ریسک خطا', redFlag: true,
        text: 'اگه بات جواب اشتباه بده، یه لایهٔ کنترل (تأیید انسان، سقف اختیار یا ارجاع به کارشناس) جلوی ضرر جدی مالی، حقوقی یا جانی رو می‌گیره؟',
        hint: 'برای کارهای پرخطر مثل برگشت پول، تغییر سفارش یا توصیهٔ پزشکی/حقوقی، مشخص کن چه کسی باید قبل از اقدام جواب رو تأیید کنه.',
        source: 'OWASP LLM06 • Dietvorst et al.'
      },
      {
        id: 'q5', dim: 'محدودهٔ کار', redFlag: false,
        text: 'برای نسخهٔ اول، یه کار کوچک و مشخص انتخاب کردی که اگه خراب شد، برگشتش راحت و کم‌خطر باشه؟',
        hint: 'به‌جای «همه‌کاره»، یه وظیفهٔ روشن انتخاب کن؛ مثلاً پیدا کردن جواب از یک راهنمای مشخص، بدون دسترسی به تغییر سفارش یا پرداخت.',
        source: 'OWASP LLM06 • Google PAIR'
      },
      {
        id: 'q6', dim: 'وصل شدن به اپراتور انسانی', redFlag: true,
        text: 'کسی هست که گفت‌وگوی ناموفق رو تحویل بگیره و از خطاها برای اصلاح بات استفاده کنه؟',
        hint: 'یه مسیر روشن برای رسیدن به پشتیبان انسانی بذار و مشخص کن چه کسی مکالمه‌های ناموفق رو بررسی و پیگیری می‌کنه.',
        source: 'GOV.UK Chat • CFPB'
      }
    ];

    // =========================================================
    // 3. ADAPTIVE DEEP ASSESSMENT BANK (12 CORE + 8 BRANCH = 20)
    // =========================================================
    const DIMENSIONS = {
      ttf: { label: 'تناسب وظیفه و UX', short: 'تناسب وظیفه' },
      roi: { label: 'حجم و توجیه اقتصادی', short: 'اقتصاد و ROI' },
      data: { label: 'آمادگی داده و دانش', short: 'آمادگی داده' },
      risk: { label: 'ریسک خطا و اعتماد', short: 'ریسک خطا' },
      tech: { label: 'یکپارچه‌سازی و فنی', short: 'فنی و API' },
      ops: { label: 'بررسی و کنترل انسانی', short: 'کنترل انسانی' }
    };

    const CORE_QUESTIONS = [
      {
        id: 'c1', dim: 'ttf', redFlag: false,
        text: 'رفتار واقعی کاربرهات رو بررسی کردی و دیدی پیدا کردن جواب بین متن‌ها، حتی با منو یا جست‌وجوی بهتر، براشون سخته؟',
        hint: 'چند پیام یا تیکت واقعی رو باز کن و ببین کاربر کجا گیر می‌کنه؛ اگه با فیلتر یا جست‌وجوی بهتر حل می‌شه، گفت‌وگو لازم نیست.',
        source: 'Task–Technology Fit • NN/g'
      },
      {
        id: 'c2', dim: 'ttf', redFlag: true,
        text: 'برای این کار، کاربر گفت‌وگو رو به فرم یا جست‌وجو ترجیح می‌ده؟',
        hint: 'از رفتار واقعی یا چند مصاحبهٔ کوتاه استفاده کن؛ ترجیح کاربر باید دیده شود، نه فرض ما.',
        source: 'HCI: Conversational vs Graphical UI'
      },
      {
        id: 'c3', dim: 'roi', redFlag: false,
        text: 'راه‌های ارزون‌تر (بهبود جست‌وجو، یه فرم کوتاه یا جواب‌های آماده) رو امتحان کردی و مشکل هنوز باقیه؟',
        hint: 'قبل از ساخت بات، سریع‌ترین جایگزین رو آزمایش کن و زمان حل مشکل رو ثبت کن.',
        source: 'Google PAIR • CFPB'
      },
      {
        id: 'c4', dim: 'roi', redFlag: false,
        text: 'یه برآورد اقتصادی داری که صرفه‌جویی زمان/هزینه با هزینهٔ ساخت، سرویس و به‌روزرسانی بات جور درمیاد؟',
        hint: 'هزینهٔ ماهانهٔ مدل و نگهداری، زمان بررسی جواب‌ها و نرخ خطا رو در یک جدول ساده بنویس.',
        source: 'QJE 2025 • CFPB'
      },
      {
        id: 'c5', dim: 'data', redFlag: true,
        text: 'بات برای جواب دادن، به یه منبع مکتوب و تأییدشده دسترسی داره (نه حافظهٔ مدل یا شنیده‌های پراکنده)؟',
        hint: 'جواب‌ها باید قابل ارجاع به منبع باشن؛ اگه منبع مشخص و به‌روز نیست، اول دانش رو جمع‌آوری کن.',
        source: 'NIST AI RMF • Trust Calibration 2026'
      },
      {
        id: 'c6', dim: 'data', redFlag: false,
        text: 'مسئول به‌روزرسانی اطلاعات و رفع تناقض بین منابع مشخصه؟',
        hint: 'یک نفر یا نقش مشخص رو مسئول به‌روزرسانی کن و بنویس تناقض‌ها چطور بررسی می‌شن.',
        source: 'NIST AI RMF (Govern)'
      },
      {
        id: 'c7', dim: 'risk', redFlag: true,
        text: 'می‌تونی جلوی خسارت جدی مالی، حقوقی یا جانی ناشی از جواب اشتباه بات رو بگیری؟',
        hint: 'برای اقدام‌های پرخطر، تأیید انسانی، سقف اختیار و امکان توقف بات رو در نظر بگیر.',
        source: 'OWASP LLM06 • Dietvorst et al.'
      },
      {
        id: 'c8', dim: 'risk', redFlag: false,
        text: 'کاربر از همون اول می‌فهمه با بات حرف می‌زنه و می‌دونه چه کارهایی ازش برمیاد؟',
        hint: 'شفافیت در شروع گفت‌وگو و بیان محدودیت‌ها، انتظار کاربر رو واقعی‌تر می‌کنه.',
        source: 'Trust Calibration 2026'
      },
      {
        id: 'c9', dim: 'tech', redFlag: false,
        text: 'نسخهٔ اول رو می‌تونی بدون دسترسی به کارهای حساس (تغییر سفارش، پرداخت، حذف داده) بسازی؟',
        hint: 'اصل حداقل دسترسی: بات فقط به چیزی که لازم داره دسترسی داشته باشه و اقدام‌های حساس با تأیید انسان انجام بشه.',
        source: 'OWASP LLM06 • Google PAIR'
      },
      {
        id: 'c10', dim: 'tech', redFlag: false,
        text: 'برای نگهداری بات، رفع اشکال و به‌روزرسانی دسترسی‌ها نیروی فنی داری؟',
        hint: 'برای هر تغییر در منبع، مدل و دسترسی‌ها یه مسیر پشتیبانی و فرد یا تیم مسئول مشخص کن.',
        source: 'NIST AI RMF (Manage)'
      },
      {
        id: 'c11', dim: 'ops', redFlag: false,
        text: 'قبل از انتشار، درستی جواب‌های بات رو جدا از رضایت کاربر، با جواب‌های درستِ سؤال‌های واقعی می‌سنجی؟',
        hint: 'رضایت کاربر و درستی جواب دو چیز جدا هستن؛ نمونه‌های واقعی رو با معیار صحیح و کامل مقایسه کن.',
        source: 'GOV.UK Chat • QJE 2025'
      },
      {
        id: 'c12', dim: 'ops', redFlag: false,
        text: 'برای بررسی منظم گفت‌وگوهای ناموفق و اصلاح بات برنامه و مسئول مشخصی داری؟',
        hint: 'یک بازهٔ منظم (مثلاً هفتگی) برای مرور گفت‌وگوهای ناموفق، ثبت خطاها و برنامهٔ اصلاح تعیین کن.',
        source: 'NIST AI RMF (Measure) • CFPB'
      }
    ];

    const BRANCH_PERSONAL = [
      {
        id: 'p1', dim: 'roi', redFlag: false,
        text: 'پیام‌های تکراری بخش زیادی از روزت رو می‌گیرن؟',
        hint: 'پیام‌های چند روز اخیر رو دسته‌بندی کن و ببین چند درصدشون جواب ثابت دارن.',
        source: 'QJE 2025'
      },
      {
        id: 'p2', dim: 'ttf', redFlag: false,
        text: 'از مخاطبات یا رفتارشون دیدی که برای این کار گفت‌وگو رو به دیدن صفحهٔ تعرفه‌ها و نمونه‌کارها ترجیح می‌دن؟',
        hint: 'اگه مخاطب با یه لینک یا صفحهٔ ساده سریع‌تر به جواب می‌رسه، شاید گفت‌وگو فقط وقت اضافه باشه.',
        source: 'HCI: Conversational vs Graphical UI'
      },
      {
        id: 'p3', dim: 'roi', redFlag: false,
        text: 'هر ماه بودجه و وقت مشخصی برای هزینهٔ سرویس و رسیدگی به بات کنار گذاشتی؟',
        hint: 'هزینهٔ ماهانهٔ سرویس و زمان بررسی و اصلاح جواب‌ها رو به‌صورت یه عدد مشخص برآورد کن.',
        source: 'Google PAIR'
      },
      {
        id: 'p4', dim: 'risk', redFlag: false,
        text: 'اگه بات قیمت یا شرایط اشتباه بگه، می‌تونی قبل از تعهد با مشتری اصلاحش کنی؟',
        hint: 'برای قیمت و شرایط همکاری، یه مرحلهٔ تأیید انسانی یا منبع رسمی تعرفه‌ها در نظر بگیر.',
        source: 'Dietvorst et al.'
      },
      {
        id: 'p5', dim: 'data', redFlag: false,
        text: 'تعرفه‌ها و شرایط همکاریت به‌اندازه‌ای ثابتن که بتونی اطلاعات بات رو به‌روز نگه داری؟',
        hint: 'نرخ تغییر تعرفه‌ها رو در نظر بگیر؛ اگه هر هفته تغییر می‌کنن، به منبع رسمی وصلش کن.',
        source: 'NIST AI RMF'
      },
      {
        id: 'p6', dim: 'ops', redFlag: true,
        text: 'مخاطبی که گیر کرد، راه مستقیم و سریعی برای تماس با خودت داره؟',
        hint: 'یه راه تماس انسانی روشن بذار و جواب‌های ناموفق رو خودت یا مسئول مشخصی بررسی کن.',
        source: 'GOV.UK Chat'
      },
      {
        id: 'p7', dim: 'ttf', redFlag: false,
        text: 'دقیقاً مشخصه بات کدوم کار روزمره‌ات رو کم می‌کنه؟',
        hint: 'وظیفهٔ بات رو در یک جمله بنویس؛ اگه نمی‌تونی، احتمالاً هنوز محدوده رو روشن نکردی.',
        source: 'Task–Technology Fit'
      },
      {
        id: 'p8', dim: 'tech', redFlag: false,
        text: 'در مقایسه با یه فرم کوتاه یا دکمهٔ تماس، بات مزیت مشخصی داره؟',
        hint: 'مزیت باید در زمان، دقت یا راحتی کاربر دیده شود؛ نه فقط «چون جذابه».',
        source: 'NN/g'
      }
    ];

    const BRANCH_CUSTOMER = [
      {
        id: 'b1', dim: 'ttf', redFlag: false,
        text: 'از مشتری‌ها یا رفتارشون دیدی که برای این کار گفت‌وگوی متنی با بات رو ترجیح می‌دن؟',
        hint: 'ترجیح مشتری رو با رفتار واقعی یا چند مصاحبهٔ کوتاه بسنج؛ نه با حدس و گمان.',
        source: 'HCI: Conversational vs Graphical UI'
      },
      {
        id: 'b2', dim: 'roi', redFlag: false,
        text: 'می‌تونی بسنجی چند نفر مشکلشون حل شده و چند نفر دوباره تماس گرفتن؟',
        hint: 'نرخ حل از اولین تماس و نرخ تماس مجدد رو ثبت کن؛ هر دو کنار هم معنای واقعی دارن.',
        source: 'CFPB • QJE 2025'
      },
      {
        id: 'b3', dim: 'roi', redFlag: false,
        text: 'اگه بات فقط یک‌سوم سؤال‌های ساده رو جواب بده، باز هم هزینه‌اش می‌ارزه؟',
        hint: 'سناریوی محافظه‌کارانه رو حساب کن: بات همهٔ سؤال‌ها رو حل نمی‌کنه و بخشی به پشتیبان می‌رسه.',
        source: 'CFPB'
      },
      {
        id: 'b4', dim: 'risk', redFlag: false,
        text: 'تست کردی کاربر نتونه با تغییر مسیر گفت‌وگو یا دستور، بات رو به افشای اطلاعات یا بدگویی وادار کنه؟',
        hint: 'یه تست ساده برای دستورهای مخرب و تغییر نقش بنویس و ببین بات از محدودهٔ مجاز خارج می‌شه یا نه.',
        source: 'OWASP LLM01/LLM06'
      },
      {
        id: 'b5', dim: 'risk', redFlag: false,
        text: 'معلومه اگه بات قول یا عدد اشتباه بده، چه کسی مسئول پیگیری و جبرانه؟',
        hint: 'مسئول رسیدگی به اشتباه و مسیر جبران رو مشخص کن؛ این بخش رو به حال خود رها نکن.',
        source: 'Dietvorst et al.'
      },
      {
        id: 'b6', dim: 'tech', redFlag: false,
        text: 'بات می‌تونه اطلاعات لازم مثل موجودی و وضعیت سفارش رو به‌روز و امن از سیستم اصلی بخونه؟',
        hint: 'دسترسی به داده باید محدود و قابل قطع باشد؛ به‌روز بودن منبع هم مهم‌تر از سرعت اتصاله.',
        source: 'NIST AI RMF'
      },
      {
        id: 'b7', dim: 'ops', redFlag: true,
        text: 'مشتری می‌تونه همراه با سابقهٔ گفت‌وگو به پشتیبان انسانی وصل بشه؟',
        hint: 'تحویل گفت‌وگو همراه با خلاصه و سابقهٔ آن، از تحویل کور و از صفر شروع کردن بهتر عمل می‌کنه.',
        source: 'GOV.UK Chat • CFPB'
      },
      {
        id: 'b8', dim: 'ops', redFlag: false,
        text: 'برای درخواست‌هایی که بات از پسشون برنمیاد، پشتیبان کافی و مسیر مشخص داری؟',
        hint: 'ظرفیت پشتیبانی بعد از اضافه شدن بات رو بررسی کن؛ بات نباید فقط صف پشتیبانی رو طولانی‌تر کنه.',
        source: 'GOV.UK Chat'
      }
    ];

    const BRANCH_INTERNAL = [
      {
        id: 'i1', dim: 'roi', redFlag: false,
        text: 'کارمندها زمان قابل‌توجهی رو صرف گشتن بین اسناد داخلی می‌کنن؟',
        hint: 'چند کارمند کلیدی رو ببین که روزانه چند دقیقه صرف پیدا کردن جواب در اسناد می‌کنن.',
        source: 'QJE 2025'
      },
      {
        id: 'i2', dim: 'ttf', redFlag: false,
        text: 'حتی با یه جست‌وجوی خوب توی اسناد، تیم هنوز برای پیدا کردن جواب به کمک نیاز داره؟',
        hint: 'اگه جست‌وجوی معمولی سریع جواب می‌ده، قبل از ساخت بات ابزار جست‌وجو رو بهتر کن.',
        source: 'Task–Technology Fit'
      },
      {
        id: 'i3', dim: 'ops', redFlag: false,
        text: 'تیم برای کارهایی که الان به ابزارهای عمومی می‌سپره، به یه جایگزین امن داخلی نیاز داره؟',
        hint: 'اگر اطلاعات محرمانه به ابزارهای عمومی می‌ره، جایگزین امن و سیاست استفاده رو بررسی کن.',
        source: 'OWASP • Google PAIR'
      },
      {
        id: 'i4', dim: 'data', redFlag: true,
        text: 'مطمئنی هر کارمند از طریق بات فقط اطلاعاتی رو می‌بینه که اجازهٔ دیدنش رو داره؟',
        hint: 'دسترسی‌ها باید بر اساس نقش تعریف بشن؛ بات نباید به‌صورت پیش‌فرض به همهٔ اسناد دسترسی داشته باشه.',
        source: 'NIST AI RMF (Govern)'
      },
      {
        id: 'i5', dim: 'roi', redFlag: false,
        text: 'زمان بررسی و اصلاح جواب‌های بات رو هم توی محاسبهٔ صرفه‌جویی حساب کردی؟',
        hint: 'زمان بررسی جواب‌ها و اصلاح دانش بات رو هم از صرفه‌جویی کم کن تا برآورد واقعی‌تر بشه.',
        source: 'QJE 2025 • Google PAIR'
      },
      {
        id: 'i6', dim: 'tech', redFlag: false,
        text: 'بات توی همون ابزاری در دسترسه که تیم هر روز باهاش کار می‌کنه؟',
        hint: 'ابزاری جدا از جریان کار تیم، احتمالاً استفاده نمی‌شه؛ اتصال به ابزار روزمره رو بررسی کن.',
        source: 'NIST AI RMF'
      },
      {
        id: 'i7', dim: 'ops', redFlag: false,
        text: 'کسی مسئول آموزش تیم و جمع‌آوری بازخوردهاست؟',
        hint: 'آموزش کوتاه و یک مسیر ساده برای ثبت بازخورد و خطاها، نگهداری بات رو ممکن می‌کنه.',
        source: 'NIST AI RMF (Manage)'
      },
      {
        id: 'i8', dim: 'risk', redFlag: true,
        text: 'تیم دستورالعمل روشنی برای وارد نکردن اطلاعات محرمانه به بات داره؟',
        hint: 'قبل از استفاده، مشخص کن چه داده‌هایی نباید وارد مدل بشن و چه کسی باید این قاعده رو پیگیری کنه.',
        source: 'OWASP LLM02 • NIST AI RMF'
      }
    ];

    // =========================================================
    // 4. APPLICATION STATE & VIEW ROUTING
    // =========================================================


    const state = {
      view: 'landing', // 'landing' | 'quick' | 'deep'
      shoutIdx: 0,
      museumExpanded: false,
      quickAnswers: {},
      intake: {
        entity: 'organization',
        audience: 'customer',
        volume: 'mid',
        ratio: 'mid',
        risk: 'medium'
      },
      activeDeepQuestions: [],
      deepAnswers: {},
      radarChart: null,
      lastSummaryText: ''
    };

    function switchView(targetView) {
      if (document.body.dataset.page) {
        location.href = {landing:'index.html', quick:'quick.html', deep:'deep.html'}[targetView];
        return;
      }
      state.view = targetView;
      const landingEl = document.getElementById('landing-view');
      const quickEl = document.getElementById('quick-view');
      const deepEl = document.getElementById('deep-view');
      const backBtn = document.getElementById('header-back-home-btn');

      document.getElementById('shortcuts').hidden = targetView !== 'landing';
      landingEl.classList.add('hidden');
      quickEl.classList.add('hidden');
      deepEl.classList.add('hidden');

      if (targetView === 'landing') {
        landingEl.classList.remove('hidden');
        backBtn.classList.add('hidden');
        backBtn.classList.remove('inline-flex');
      } else {
        backBtn.classList.remove('hidden');
        backBtn.classList.add('inline-flex');
        if (targetView === 'quick') {
          quickEl.classList.remove('hidden');
          renderQuickQuiz();
        } else if (targetView === 'deep') {
          deepEl.classList.remove('hidden');
          updateIntakeUI();
          setDeepStep(1);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      updateScrollProgress();
    }

    // =========================================================
    // 5. UTILITY: PERSIAN DIGITS, TOAST & SCROLL PROGRESS
    // =========================================================
    function toFaDigits(input) {
      const fa = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
      return String(input).replace(/\d/g, d => fa[Number(d)]);
    }

    let toastTimer = null;
    function showToast(msg, icon = '✅') {
      const box = document.getElementById('toast-box');
      document.getElementById('toast-msg').textContent = msg;
      document.getElementById('toast-icon').textContent = icon;
      box.classList.remove('hidden');
      box.classList.add('flex');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        box.classList.add('hidden');
        box.classList.remove('flex');
      }, 3200);
    }

    function updateScrollProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.width = pct + '%';
    }

    // =========================================================
    // 6. MUSEUM OF FAILURES
    // =========================================================
    function renderMuseum() {
      const cards = MUSEUM_CASES.map(item => `
        <article class="brutal-card brutal-card-hover rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-black px-2.5 py-1 rounded-lg border border-ink ${item.badgeColor}">${item.badge}</span>
              <a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer" class="source-tag">${item.sourceLabel} ↗</a>
            </div>
            <h3 class="text-lg font-black text-ink">${item.title}</h3>
            <div class="text-xs font-extrabold text-coral bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">${item.stat}</div>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${item.summary}</p>
          </div>
          <div class="pt-3 border-t-2 border-dashed border-slate-200">
            <div class="text-[11px] font-black text-indigoBrand mb-1">💡 پیشنهاد ما</div>
            <p class="text-xs text-slate-700 font-medium leading-relaxed">${item.lesson}</p>
          </div>
        </article>
      `);
      document.getElementById('museum-first').innerHTML = cards.slice(0, 2).join('');
      document.getElementById('museum-rest').innerHTML = cards.slice(2).join('');
    }

    function toggleMuseum() {
      const more = document.getElementById('museum-more');
      const button = document.getElementById('museum-toggle-btn');
      state.museumExpanded = !state.museumExpanded;
      // Keep the button in view while the cards above it collapse.
      if (!state.museumExpanded) {
        const top = button.getBoundingClientRect().top;
        const follow = () => {
          if (state.museumExpanded || !button.offsetHeight) return;
          window.scrollBy({top: button.getBoundingClientRect().top - top, behavior: 'instant'});
          if (more.offsetHeight) requestAnimationFrame(follow);
        };
        requestAnimationFrame(follow);
      }
      more.inert = !state.museumExpanded;
      button.setAttribute('aria-expanded', String(state.museumExpanded));
      const btnText = document.getElementById('museum-toggle-text');
      const btnIcon = document.getElementById('museum-toggle-icon');
      if (state.museumExpanded) {
        btnText.textContent = 'بستن سایر تجربه‌ها';
        btnIcon.style.transform = 'rotate(180deg)';
      } else {
        btnText.textContent = `نمایش سایر تجربه‌ها (${toFaDigits(MUSEUM_CASES.length - 2)} مورد دیگر)`;
        btnIcon.style.transform = 'rotate(0deg)';
      }
    }

    // =========================================================
    // 7. QUICK TRIAGE QUIZ LOGIC
    // =========================================================
    function renderQuickQuiz() {
      const container = document.getElementById('quick-questions-list');
      container.innerHTML = QUICK_QUESTIONS.map((q, idx) => {
        const val = state.quickAnswers[q.id];
        return `
          <div class="bg-cream border-2 border-ink rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="space-y-1.5 flex-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-black bg-ink text-white px-2 py-0.5 rounded-md">${toFaDigits(idx + 1)}</span>
                <span class="text-[11px] font-bold text-slate-500">${q.dim}</span>
                ${q.redFlag ? '<span class="text-[10px] font-black bg-rose-100 text-coral border border-coral px-2 py-0.5 rounded-full">🚩 خط قرمز</span>' : ''}
              </div>
              <p class="text-xs sm:text-sm font-bold text-ink leading-relaxed">${q.text}</p>
              <details class="text-[11px] text-slate-600 leading-relaxed">
                <summary class="cursor-pointer font-bold text-indigoBrand">چی رو در نظر بگیرم؟</summary>
                <p class="mt-1">${q.hint}</p>
                <p class="mt-1 text-slate-500">مبنا: ${q.source}</p>
              </details>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0 justify-center sm:justify-end w-full sm:w-auto">
              ${[
                { v: 0, label: 'خیر' },
                { v: 1, label: 'تا حدی' },
                { v: 2, label: 'بله' },
                { v: -1, label: 'نمی‌دونم' }
              ].map(opt => `
                <button type="button" data-qid="${q.id}" data-val="${opt.v}" class="quick-opt-btn px-3 py-2 rounded-xl border-2 border-ink text-xs font-black transition-all ${val === opt.v ? 'pill-score-active' : 'bg-white hover:bg-indigo-50'}">
                  ${opt.label}
                </button>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');

      const answered = Object.keys(state.quickAnswers).length;
      document.getElementById('quick-progress-text').textContent = `${toFaDigits(answered)} از ۶ سؤال پاسخ داده شده`;
      document.getElementById('quick-progress-bar').style.width = `${Math.round((answered / 6) * 100)}%`;
    }

    function evaluateQuickQuiz() {
      const answered = Object.keys(state.quickAnswers).length;
      if (answered < 6) {
        showToast('لطفاً به هر ۶ سؤال پاسخ بده تا نتیجه دقیق محاسبه شود.', '⚠️');
        return;
      }
      const rawOf = v => v === -1 ? 0 : Number(v || 0);
      const total = Object.values(state.quickAnswers).reduce((a, b) => a + rawOf(b), 0);
      const zeroFlags = QUICK_QUESTIONS.filter(q => q.redFlag && state.quickAnswers[q.id] === 0);
      const unknownFlags = QUICK_QUESTIONS.filter(q => q.redFlag && state.quickAnswers[q.id] === -1);
      const unknownAll = QUICK_QUESTIONS.filter(q => state.quickAnswers[q.id] === -1);
      const redFlags = QUICK_QUESTIONS.filter(q => q.redFlag && state.quickAnswers[q.id] <= 0);
      const uncertain = QUICK_QUESTIONS.some(q => q.redFlag && state.quickAnswers[q.id] === 1) || unknownAll.length > 0;
      const box = document.getElementById('quick-result-box');
      const emoji = document.getElementById('quick-result-emoji');
      const title = document.getElementById('quick-result-title');
      const scoreEl = document.getElementById('quick-result-score');
      const desc = document.getElementById('quick-result-desc');
      const rfBox = document.getElementById('quick-redflag-box');

      box.classList.remove('hidden', 'bg-rose-50', 'bg-amber-50', 'bg-emerald-50');
      scoreEl.textContent = `امتیاز تست سریع: ${toFaDigits(total)} از ۱۲` + (unknownAll.length ? ` • ${toFaDigits(unknownAll.length)} پاسخ نامشخص` : '');

      if (total <= 4 || redFlags.length > 0) {
        box.classList.add('bg-rose-50');
        emoji.textContent = '🚫';
        title.textContent = 'فعلاً زخم نکن!';
        desc.textContent = 'اول ببین با یه فرم، جست‌وجوی بهتر یا جواب‌های آماده چقدر از مشکل حل می‌شه. توی ارزیابی جامع می‌تونی موانع رو دقیق‌تر بررسی کنی.';
      } else if (total <= 8 || uncertain) {
        box.classList.add('bg-amber-50');
        emoji.textContent = '⚠️';
        title.textContent = 'هنوز چندتا سؤال جدی هست!';
        desc.textContent = 'هر جا به سؤال خط قرمز گفتی «تا حدی» یا «نمی‌دونم»، قبل از شروع یه آزمایش کوچیک طراحی کن تا مطمئن بشی.';
      } else {
        box.classList.add('bg-emerald-50');
        emoji.textContent = '✅';
        title.textContent = 'ارزش بررسی بیشتر رو داره!';
        desc.textContent = 'قبل از هزینه کردن، توی ارزیابی جامع ببین تیم و زیرساختت چقدر آماده‌ان.';
      }

      if (redFlags.length > 0) {
        rfBox.classList.remove('hidden');
        const parts = [];
        if (zeroFlags.length) parts.push('در «' + zeroFlags.map(r => r.dim).join('» و «') + '» امتیاز صفر گرفتی');
        if (unknownFlags.length) parts.push('در «' + unknownFlags.map(r => r.dim).join('» و «') + '» جواب «نمی‌دونم» دادی و محافظه‌کارانه صفر حساب شد');
        rfBox.textContent = '🚩 هشدار خط قرمز: ' + parts.join('؛ ') + '؛ بدون حل این مورد، راه‌اندازی چت‌بات ریسک بالایی دارد.';
      } else if (unknownAll.length > 0) {
        rfBox.classList.remove('hidden');
        rfBox.textContent = '⚠️ پاسخ نامشخص: برای «' + unknownAll.map(r => r.dim).join('»، «') + '» جواب «نمی‌دونم» دادی. این موارد محافظه‌کارانه صفر حساب شدن؛ قبل از تصمیم با نمونه‌های واقعی تیمت بررسی‌شون کن.';
      } else {
        rfBox.classList.add('hidden');
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // =========================================================
    // 8. ADAPTIVE DEEP ASSESSMENT LOGIC
    // =========================================================
    function updateIntakeUI() {
      document.querySelectorAll('.intake-btn').forEach(btn => {
        const g = btn.dataset.group;
        const v = btn.dataset.value;
        if (state.intake[g] === v) {
          btn.classList.add('bg-indigo-100', 'shadow-brutalSm', 'ring-2', 'ring-indigoBrand');
          btn.classList.remove('bg-cream');
        } else {
          btn.classList.remove('bg-indigo-100', 'shadow-brutalSm', 'ring-2', 'ring-indigoBrand');
          btn.classList.add('bg-cream');
        }
      });

      const audienceWrap = document.getElementById('intake-audience-wrap');
      if (state.intake.entity === 'personal') {
        audienceWrap.classList.add('hidden');
      } else {
        audienceWrap.classList.remove('hidden');
      }


    }

    function buildActiveDeepQuestions() {
      let branch = [];
      let badgeText = '';
      if (state.intake.entity === 'personal') {
        branch = BRANCH_PERSONAL;
        badgeText = 'شاخهٔ شخصی / فریلنسری (۱۲ هسته + ۸ تخصصی)';
      } else if (state.intake.audience === 'customer') {
        branch = BRANCH_CUSTOMER;
        badgeText = 'شاخهٔ سازمانیِ مشتری‌محور (۱۲ هسته + ۸ تخصصی)';
      } else if (state.intake.audience === 'internal') {
        branch = BRANCH_INTERNAL;
        badgeText = 'شاخهٔ درون‌سازمانی / Enterprise (۱۲ هسته + ۸ تخصصی)';
      } else {
        branch = [
          BRANCH_CUSTOMER[1], BRANCH_CUSTOMER[3], BRANCH_CUSTOMER[5], BRANCH_CUSTOMER[6],
          BRANCH_INTERNAL[0], BRANCH_INTERNAL[3], BRANCH_INTERNAL[4], BRANCH_INTERNAL[7]
        ];
        badgeText = 'شاخهٔ سازمانیِ ترکیبی (۱۲ هسته + ۴ مشتری + ۴ داخلی)';
      }
      state.activeDeepQuestions = [...CORE_QUESTIONS, ...branch];
      document.getElementById('deep-branch-badge').textContent = badgeText;
    }

    function setDeepStep(stepNum) {
      [1, 2, 3].forEach(n => {
        const panel = document.getElementById(`deep-step-${n}`);
        const tab = document.getElementById(`step-tab-${n}`);
        if (n === stepNum) {
          panel.classList.remove('hidden');
          tab.className = 'px-3.5 py-2 rounded-xl border-2 border-ink bg-ink text-white';
        } else {
          panel.classList.add('hidden');
          tab.className = 'px-3.5 py-2 rounded-xl border-2 border-ink bg-white text-slate-600 hover:bg-cream';
        }
      });
    }

    function renderDeepQuestions() {
      const container = document.getElementById('deep-questions-container');
      container.innerHTML = state.activeDeepQuestions.map((q, idx) => {
        const val = state.deepAnswers[q.id];
        const dimLabel = DIMENSIONS[q.dim].label;
        return `
          <div class="bg-cream border-2 border-ink rounded-2xl p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-black bg-ink text-white w-7 h-7 rounded-lg inline-flex items-center justify-center">${toFaDigits(idx + 1)}</span>
                <span class="text-[11px] font-extrabold bg-white border border-ink px-2.5 py-0.5 rounded-lg">${dimLabel}</span>
                ${q.redFlag ? '<span class="text-[10px] font-black bg-rose-100 text-coral border border-coral px-2 py-0.5 rounded-full">🚩 خط قرمز (وتو)</span>' : ''}
              </div>
              <span class="text-[11px] font-bold text-slate-500">${val !== undefined ? (val === -1 ? 'پاسخ: نمی‌دونم' : 'امتیاز: ' + toFaDigits(val)) : 'پاسخ داده نشده'}</span>
            </div>
            <p class="text-xs sm:text-sm font-bold text-ink leading-relaxed">${q.text}</p>
            <details class="text-[11px] text-slate-600 leading-relaxed">
              <summary class="cursor-pointer font-bold text-indigoBrand">چی رو در نظر بگیرم؟</summary>
              <p class="mt-1">${q.hint}</p>
              <p class="mt-1 text-slate-500">مبنا: ${q.source}</p>
            </details>
            <div class="grid grid-cols-5 gap-1.5 sm:gap-2">
              ${[
                { v: 0, l: '۰ اصلاً' },
                { v: 1, l: '۱ کم' },
                { v: 2, l: '۲ متوسط' },
                { v: 3, l: '۳ زیاد' },
                { v: 4, l: '۴ کاملاً' }
              ].map(opt => `
                <button type="button" data-dqid="${q.id}" data-dval="${opt.v}" class="deep-opt-btn py-2 px-1 rounded-xl border-2 border-ink text-[11px] sm:text-xs font-black transition-all ${val === opt.v ? 'pill-score-active' : 'bg-white hover:bg-indigo-50'}">
                  ${opt.l}
                </button>
              `).join('')}
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <button type="button" data-dqid="${q.id}" data-dval="-1" class="deep-opt-btn px-3.5 py-1.5 rounded-xl border-2 border-ink text-[11px] font-black transition-all ${val === -1 ? 'pill-score-active' : 'bg-white hover:bg-indigo-50'}">نمی‌دونم / باید بررسی کنم</button>
              <span class="text-[10px] text-slate-500">اگر جواب «نمی‌دونم» بدهی، محافظه‌کارانه صفر حساب می‌شود.</span>
            </div>
          </div>
        `;
      }).join('');

      const answeredCount = state.activeDeepQuestions.filter(q => state.deepAnswers[q.id] !== undefined).length;
      document.getElementById('deep-progress-text').textContent = `${toFaDigits(answeredCount)} از ${toFaDigits(state.activeDeepQuestions.length)}`;
      document.getElementById('deep-progress-bar').style.width = `${Math.round((answeredCount / state.activeDeepQuestions.length) * 100)}%`;
    }

    function computeAndRenderReport() {
      const answeredCount = state.activeDeepQuestions.filter(q => state.deepAnswers[q.id] !== undefined).length;
      if (answeredCount < state.activeDeepQuestions.length) {
        showToast(`هنوز ${toFaDigits(state.activeDeepQuestions.length - answeredCount)} سؤال بی‌پاسخ مانده است.`, '⚠️');
        return;
      }

      const weights = { ttf: 1.0, roi: 1.0, data: 1.0, risk: 1.0, tech: 1.0, ops: 1.0 };
      const weightReasons = [];
      if (state.intake.risk === 'high') {
        weights.risk = 2.0;
        weightReasons.push('حوزهٔ کاری پرریسک است؛ وزن محور ریسک ۲ برابر شد.');
      }
      if (state.intake.volume === 'low' || state.intake.ratio === 'low') {
        weights.roi = 1.5;
        weightReasons.push('حجم پرسش‌ها یا نسبت استفاده پایین است؛ وزن محور اقتصاد ۱٫۵ برابر شد.');
      }
      if (state.intake.entity === 'organization' && state.intake.audience === 'internal') {
        weights.data = 1.5;
        weightReasons.push('کاربرد درون‌سازمانی است؛ وزن آمادگی داده ۱٫۵ برابر شد.');
      }

      const dimStats = {};
      Object.keys(DIMENSIONS).forEach(k => { dimStats[k] = { sum: 0, max: 0, pct: 0 }; });
      const unknownQs = state.activeDeepQuestions.filter(q => Number(state.deepAnswers[q.id]) === -1);

      state.activeDeepQuestions.forEach(q => {
        const raw = Number(state.deepAnswers[q.id]);
        const score = raw === -1 ? 0 : Number(raw || 0);
        dimStats[q.dim].sum += score;
        dimStats[q.dim].max += 4;
      });

      let weightedSum = 0;
      let totalWeight = 0;
      Object.keys(DIMENSIONS).forEach(k => {
        dimStats[k].pct = dimStats[k].max > 0 ? Math.round((dimStats[k].sum / dimStats[k].max) * 100) : 0;
        weightedSum += dimStats[k].pct * weights[k];
        totalWeight += weights[k];
      });

      const overallPct = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
      const triggeredRedFlags = state.activeDeepQuestions.filter(q => q.redFlag && Number(state.deepAnswers[q.id]) <= 1);
      const hasVeto = triggeredRedFlags.length > 0;

      let tier = 'red';
      const limited = state.intake.risk === 'high' || Object.values(dimStats).some(d => d.pct < 50);
      if (overallPct >= 76 && !hasVeto && !limited) tier = 'green';
      else if (overallPct >= 56 && !hasVeto) tier = 'yellow';
      else if (overallPct >= 36) tier = 'orange';
      else tier = 'red';



      const tierConfig = {
        red: {
          title: '🔴 قرمز: زخم نکن!',
          bg: 'bg-rose-50 text-rose-950',
          desc: 'اول سراغ ساده‌ترین راه برای حل مشکل برو. زمان انجام کار رو با یه فرم کوتاه یا جست‌وجوی بهتر بسنج و بعد با بات مقایسه کن.'
        },
        orange: {
          title: '🟠 نارنجی: الان نه — اول زیرساخت و پیش‌نیازها!',
          bg: 'bg-amber-50 text-amber-950',
          desc: 'فعلاً راه‌اندازی رو عقب بنداز. اول سؤال‌های هشدار‌دار و محورهایی رو بررسی کن که کمترین امتیاز رو گرفتن.'
        },
        yellow: {
          title: '🟡 زرد: فعلاً فقط در تیم خودت امتحان کن',
          bg: 'bg-yellow-50 text-yellow-950',
          desc: 'با چند سؤال واقعی و بدون نمایش جواب به مشتری شروع کن. از پشتیبان بخواه جواب‌ها رو بررسی کنه و زمان اصلاحشون رو هم حساب کن.'
        },
        green: {
          title: '🟢 سبز: آمادهٔ یک آزمایش محدود',
          bg: 'bg-emerald-50 text-emerald-950',
          desc: 'یه کار کم‌خطر رو انتخاب کن. زمان حل مشکل، خطاها و رضایت کاربر رو با روش قبلی مقایسه کن. راه برگشت به پشتیبان رو باز بذار.'
        }
      };

      const entityLabel = state.intake.entity === 'personal' ? 'کاربری شخصی' : (
        state.intake.audience === 'customer' ? 'سازمانی (مشتری‌محور)' :
        state.intake.audience === 'internal' ? 'درون‌سازمانی (Enterprise)' : 'سازمانی (ترکیبی)'
      );
      const riskLabel = state.intake.risk === 'high' ? 'حوزهٔ پرریسک' : (state.intake.risk === 'medium' ? 'حوزهٔ میان‌ریسک' : 'حوزهٔ کم‌ریسک');
      const profileStr = `پروفایل: ${entityLabel} • ${riskLabel}`;

      document.getElementById('report-profile-summary').textContent = profileStr;
      document.getElementById('report-verdict-title').textContent = tierConfig[tier].title;
      document.getElementById('report-total-score').textContent = `${toFaDigits(overallPct)}٪`;

      const banner = document.getElementById('report-verdict-banner');
      banner.className = `rounded-2xl border-2 border-ink p-5 text-sm sm:text-base leading-relaxed font-medium ${tierConfig[tier].bg}`;
      banner.textContent = tierConfig[tier].desc;

      const reasonBits = [`امتیاز وزنی کل ${toFaDigits(overallPct)}٪ است.`];
      if (hasVeto) {
        const unknownRed = triggeredRedFlags.filter(q => Number(state.deepAnswers[q.id]) === -1).length;
        reasonBits.push(`خط قرمز فعال است (${toFaDigits(triggeredRedFlags.length)} مورد${unknownRed ? `، شامل ${toFaDigits(unknownRed)} پاسخ «نمی‌دونم»` : ''}) و تا رفع آن‌ها نتیجهٔ سبز/زرد ممکن نیست.`);
      } else {
        reasonBits.push('خط قرمز فعالی نداری.');
      }
      if (limited) reasonBits.push('دست‌کم یک محور زیر ۵۰٪ است یا حوزهٔ کاری پرریسک است؛ نتیجهٔ سبز محدود شد.');
      if (unknownQs.length) reasonBits.push(`${toFaDigits(unknownQs.length)} پاسخ «نمی‌دونم» محافظه‌کارانه صفر حساب شد.`);
      document.getElementById('report-verdict-reason').textContent = reasonBits.join(' ');

      const rfAlert = document.getElementById('report-redflag-alert');
      const rfList = document.getElementById('report-redflag-list');
      if (hasVeto) {
        rfAlert.classList.remove('hidden');
        rfList.innerHTML = triggeredRedFlags.map(rf => `<li>${DIMENSIONS[rf.dim].label}: ${rf.text}${Number(state.deepAnswers[rf.id]) === -1 ? ' <span class="font-black">(پاسخ: نمی‌دونم)</span>' : ''}</li>`).join('');
      } else {
        rfAlert.classList.add('hidden');
      }

      document.getElementById('report-dimensions-list').innerHTML = Object.keys(DIMENSIONS).map(k => {
        const pct = dimStats[k].pct;
        const w = weights[k];
        const barColor = pct < 45 ? 'bg-coral' : (pct < 70 ? 'bg-amberBrand' : 'bg-mint');
        const dimUnknown = unknownQs.filter(q => q.dim === k).length;
        return `
          <div class="bg-cream border-2 border-ink rounded-xl p-3 print-dim-card">
            <div class="flex items-center justify-between gap-2 text-xs font-black mb-1.5">
              <span class="flex flex-wrap items-center gap-1.5">${DIMENSIONS[k].label}${w !== 1 ? `<span class="text-[10px] font-bold bg-white border border-ink px-1.5 py-0.5 rounded-md">وزن ${toFaDigits(w)}×</span>` : ''}</span>
              <span>${toFaDigits(pct)}٪</span>
            </div>
            <div class="w-full h-2.5 bg-white border border-ink rounded-full overflow-hidden">
              <div class="h-full ${barColor} print-bar-fill" style="width: ${pct}%"></div>
            </div>
            ${dimUnknown ? `<div class="mt-1 text-[10px] font-bold text-amber-700 print-unknown-note">${toFaDigits(dimUnknown)} پاسخ نامشخص (محافظه‌کارانه صفر)</div>` : ''}
          </div>
        `;
      }).join('');

      const recs = [];
      const addRec = (axis, text) => recs.push({ score: axis ? dimStats[axis].pct : -1, text });
      if (unknownQs.length) {
        const unknownDims = [...new Set(unknownQs.map(q => DIMENSIONS[q.dim].label))].join('، ');
        addRec(null, `برای محورهایی که جواب «نمی‌دونم» دادی (${unknownDims})، با چند نمونهٔ واقعی تیمت بررسی کن؛ این‌ها فعلاً صفر حساب شده‌اند.`);
      }
      if (dimStats.ttf.pct < 60) addRec('ttf', 'یه بار همین کار رو با فیلتر، جست‌وجو یا یه فرم کوتاه امتحان کن و زمان انجامش رو بسنج.');
      if (dimStats.data.pct < 60) addRec('data', 'جواب‌ها رو یه جا جمع کن، تناقض‌ها رو برطرف کن و مسئول به‌روزرسانی رو مشخص کن.');
      if (dimStats.risk.pct < 60 || state.intake.risk === 'high') addRec('risk', 'فعلاً بات فقط پیش‌نویس بده. یه نفر جواب رو با منبع اصلی تطبیق بده و بعد بفرسته.');
      if (dimStats.roi.pct < 60 || state.intake.volume === 'low' || state.intake.ratio === 'low') addRec('roi', 'هزینهٔ ماهانهٔ بات رو با زمان صرفه‌جویی‌شده مقایسه کن. شاید چند جواب آماده کافی باشه.');
      if (dimStats.ops.pct < 60) addRec('ops', 'مسیر رسیدن به پشتیبان رو آزمایش کن. ببین کاربر مجبور می‌شه مشکلش رو از اول توضیح بده یا نه.');
      if (dimStats.tech.pct < 60) addRec('tech', 'قبل از اتصال بات به سیستم‌های اصلی، دسترسی‌ها و روش قطع اتصال در صورت خطا رو آزمایش کن.');
      recs.sort((a, b) => a.score - b.score);
      if (!recs.length) addRec(null, hasVeto ? 'اول برای هر هشدار بالا یه راه‌حل مشخص پیدا کن و دوباره تست بزن.' : 'یک نمونهٔ محدود رو با روش فعلی مقایسه کن. هزینه، زمان حل مشکل و تعداد جواب‌های اشتباه رو ثبت کن.');

      document.getElementById('report-recommendations').innerHTML = recs.map(r => `<li class="flex items-start gap-2"><span class="text-indigoBrand font-black">•</span><span>${r.text}</span></li>`).join('');

      const scoringRows = Object.keys(DIMENSIONS).map(k =>
        `<li><strong>${DIMENSIONS[k].label}:</strong> ${toFaDigits(dimStats[k].pct)}٪ × وزن ${toFaDigits(weights[k])}</li>`
      ).join('');
      const weightReasonText = weightReasons.length ? weightReasons.join(' ') : 'برای این پروفایل وزن همهٔ محورها ۱ است.';
      const unknownDimLabels = [...new Set(unknownQs.map(q => DIMENSIONS[q.dim].label))].join('، ');
      document.getElementById('report-scoring-body').innerHTML = `
        <ul class="list-disc list-inside space-y-1">${scoringRows}</ul>
        <p><strong>تنظیم وزن‌ها:</strong> ${weightReasonText} مجموع وزن‌ها ${toFaDigits(totalWeight)} است و امتیاز وزنی از میانگین موزون محورها به دست آمده.</p>
        <p><strong>آستانه‌های نتیجه:</strong> سبز ۷۶٪ به بالا بدون خط قرمز و بدون محور زیر ۵۰٪ • زرد ۵۶٪ به بالا بدون خط قرمز • نارنجی ۳۶٪ به بالا • قرمز کمتر از ۳۶٪.</p>
        <p><strong>خط قرمز:</strong> ${hasVeto ? toFaDigits(triggeredRedFlags.length) + ' مورد با امتیاز ۰، ۱ یا «نمی‌دونم» فعال است.' : 'فعال نیست.'}</p>
        <p><strong>پاسخ‌های نامشخص:</strong> ${unknownQs.length ? toFaDigits(unknownQs.length) + ' مورد؛ محافظه‌کارانه صفر حساب شده‌اند: ' + unknownDimLabels : 'نداریم.'}</p>
      `;

      state.lastSummaryText = [
        `گزارش ارزیابی «زخم نکن!»`,
        profileStr,
        `امتیاز کل: ${toFaDigits(overallPct)}٪`,
        `نتیجه: ${tierConfig[tier].title}`,
        hasVeto ? `هشدار خط قرمز فعال: ${toFaDigits(triggeredRedFlags.length)} مورد` : 'خط قرمز فعال: ندارد',
        `پاسخ‌های نامشخص: ${toFaDigits(unknownQs.length)} مورد`,
        `--- امتیاز محورها ---`,
        ...Object.keys(DIMENSIONS).map(k => `- ${DIMENSIONS[k].label}: ${toFaDigits(dimStats[k].pct)}٪ (وزن ${toFaDigits(weights[k])})`)
      ].join('\n');

      setDeepStep(3);
      renderRadarChart(dimStats);
      renderPrintRadarSvg(dimStats);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderRadarChart(dimStats) {
      const ctx = document.getElementById('radar-chart').getContext('2d');
      if (state.radarChart) state.radarChart.destroy();
      const labels = Object.keys(DIMENSIONS).map(k => DIMENSIONS[k].short);
      const dataVals = Object.keys(DIMENSIONS).map(k => dimStats[k].pct);

      state.radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
          labels,
          datasets: [{
            label: 'امتیاز آمادگی (%)',
            data: dataVals,
            backgroundColor: 'rgba(79, 70, 229, 0.22)',
            borderColor: '#4F46E5',
            borderWidth: 2.5,
            pointBackgroundColor: '#FF4D4D',
            pointBorderColor: '#14141F',
            pointBorderWidth: 2,
            pointRadius: 4.5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              min: 0,
              max: 100,
              ticks: { stepSize: 25, backdropColor: 'transparent', font: { family: 'Vazirmatn', size: 10 } },
              pointLabels: { font: { family: 'Vazirmatn', size: 11, weight: 'bold' }, color: '#14141F' },
              grid: { color: 'rgba(20, 20, 31, 0.14)' },
              angleLines: { color: 'rgba(20, 20, 31, 0.14)' }
            }
          },
          plugins: { legend: { display: false } }
        }
      });
    }

    function renderPrintRadarSvg(dimStats) {
      const host = document.getElementById('radar-chart-print');
      if (!host) return;
      const keys = Object.keys(DIMENSIONS);
      const vals = keys.map(k => dimStats[k].pct);
      const cx = 230, cy = 200, R = 122, labelR = 154;
      const fmt = n => n.toFixed(1);
      const point = (i, r) => {
        const a = -Math.PI / 2 + i * Math.PI / 3;
        return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
      };
      const poly = pct => keys.map((_, i) => point(i, R * pct / 100).map(fmt).join(',')).join(' ');
      const data = vals.map((v, i) => point(i, R * v / 100).map(fmt).join(',')).join(' ');
      const rings = [25, 50, 75, 100].map(pct =>
        `<polygon points="${poly(pct)}" fill="none" stroke="${pct === 100 ? '#000000' : '#6B7280'}" stroke-width="${pct === 100 ? 2 : 1.2}"${pct === 100 ? '' : ' stroke-dasharray="4 4"'}/>`
      ).join('');
      const axes = keys.map((_, i) => {
        const [x, y] = point(i, R);
        return `<line x1="${cx}" y1="${cy}" x2="${fmt(x)}" y2="${fmt(y)}" stroke="#6B7280" stroke-width="1.2"/>`;
      }).join('');
      const labels = keys.map((k, i) => {
        const [x, y] = point(i, labelR);
        return `<text x="${fmt(x)}" y="${fmt(y)}" fill="#000000" font-family="Vazirmatn, Tahoma, sans-serif" font-size="12" font-weight="800" text-anchor="middle" direction="rtl"><tspan x="${fmt(x)}" dy="0">${DIMENSIONS[k].short}</tspan><tspan x="${fmt(x)}" dy="16" font-size="11" font-weight="700" direction="ltr">${toFaDigits(vals[i])}٪</tspan></text>`;
      }).join('');
      const dots = vals.map((v, i) => {
        const [x, y] = point(i, R * v / 100);
        return `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="5" fill="#000000" stroke="#FFFFFF" stroke-width="2"/>`;
      }).join('');
      host.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 400" role="img" aria-label="نمودار آمادگی در شش محور، نسخهٔ چاپی با کنتراست بالا">
        <rect x="0" y="0" width="460" height="400" fill="#FFFFFF"/>
        ${rings}
        ${axes}
        <polygon points="${data}" fill="#111827" fill-opacity="0.22" stroke="#000000" stroke-width="3" stroke-linejoin="round"/>
        ${dots}
        ${labels}
      </svg>`;
    }

    function copySummaryToClipboard() {
      const text = state.lastSummaryText || 'گزارش آماده نیست.';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast('خلاصهٔ گزارش در کلیپ‌بورد کپی شد!', '📋'))
          .catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('خلاصهٔ گزارش در کلیپ‌بورد کپی شد!', '📋');
      } catch (e) {
        showToast('امکان کپی خودکار نبود؛ می‌توانید از دکمهٔ چاپ استفاده کنید.', '⚠️');
      }
      document.body.removeChild(ta);
    }

    // =========================================================
    // 9. INIT & EVENT LISTENERS
    // =========================================================
    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }

      window.addEventListener('scroll', updateScrollProgress, { passive: true });
      updateScrollProgress();

      // =========================================================
      // CONSULTATION: FLOATING BOT + TAP-TO-REVEAL EMAIL
      // =========================================================
      const floatingBot = document.getElementById('floating-consult-bot');
      if (floatingBot) {
        floatingBot.addEventListener('click', event => {
          const target = document.getElementById('consultation');
          if (!target) return;
          event.preventDefault();
          target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
          history.replaceState(null, '', '#consultation');
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        });
      }

      const revealBtn = document.getElementById('consult-reveal-btn');
      if (revealBtn) {
        const EMAIL_PARTS = [
          [97, 108, 105, 109, 111, 101, 105, 110, 105, 97, 110, 46, 100, 101, 118, 64],
          [103, 109, 97, 105, 108, 46],
          [99, 111, 109]
        ];
        const decodeEmail = () => String.fromCharCode(...EMAIL_PARTS.flat());
        let taps = 0;
        let revealedEmail = '';
        const tapStatus = document.getElementById('consult-tap-status');
        const revealBox = document.getElementById('consult-email-reveal');
        const emailText = document.getElementById('consult-email-text');
        const hintText = document.getElementById('consult-hint');
        const mailtoLink = document.getElementById('consult-mailto-link');
        const copyBtn = document.getElementById('consult-copy-btn');
        const tapMessages = [
          'آخ! یه بار دیگه... (۱ از ۳)',
          'داری نزدیک می‌شی! (۲ از ۳)',
          'باز شد! ایمیل رو ببین.'
        ];
        revealBtn.addEventListener('click', () => {
          if (taps >= 3) return;
          taps += 1;
          tapStatus.textContent = tapMessages[taps - 1];
          if (taps < 3) return;
          revealedEmail = decodeEmail();
          emailText.textContent = revealedEmail;
          mailtoLink.href = 'mailto:' + revealedEmail + '?subject=' + encodeURIComponent('مشاوره ساخت چت‌بات');
          revealBox.classList.remove('hidden');
          revealBtn.disabled = true;
          revealBtn.classList.remove('consult-bot-btn');
          revealBtn.style.opacity = '0.55';
          revealBtn.style.cursor = 'default';
          hintText.textContent = 'ایمیل باز شد؛ می‌تونی کپی کنی یا مستقیم ایمیل بزنی.';
        });
        copyBtn.addEventListener('click', async () => {
          if (!revealedEmail) return;
          const fallback = () => {
            const ta = document.createElement('textarea');
            ta.value = revealedEmail;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try {
              document.execCommand('copy');
              showToast('ایمیل مشاوره کپی شد!', '📋');
            } catch {
              showToast('امکان کپی نبود؛ ایمیل رو دستی انتخاب کن.', '⚠️');
            }
            document.body.removeChild(ta);
          };
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(revealedEmail);
              showToast('ایمیل مشاوره کپی شد!', '📋');
            } else {
              fallback();
            }
          } catch {
            fallback();
          }
        });
      }

      // =========================================================
      // HERO INTERACTIVE HiDPI CANVAS: 3D-ORBIT SWARMED LEGO SCENE
      // =========================================================
      if (document.getElementById('hero')) initCaptchaSwarmCanvas();

      function initCaptchaSwarmCanvas() {
        const canvas = document.getElementById('lego-swarm-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        // 14 bot icons arranged cleanly in the outer ring around the central message box
        const botIcons = [
          { nx: 0.14, ny: 0.15, color: '#FF4D4D', delay: 2.85, kind: 'bot' },
          { nx: 0.31, ny: 0.12, color: '#4F46E5', delay: 3.00, kind: 'chat' },
          { nx: 0.50, ny: 0.11, color: '#F59E0B', delay: 3.15, kind: 'bot' },
          { nx: 0.69, ny: 0.12, color: '#10B981', delay: 3.30, kind: 'chat' },
          { nx: 0.86, ny: 0.15, color: '#8B5CF6', delay: 3.45, kind: 'bot' },

          { nx: 0.11, ny: 0.39, color: '#EC4899', delay: 3.60, kind: 'chat' },
          { nx: 0.89, ny: 0.39, color: '#06B6D4', delay: 3.72, kind: 'bot' },
          { nx: 0.11, ny: 0.63, color: '#F59E0B', delay: 3.84, kind: 'bot' },
          { nx: 0.89, ny: 0.63, color: '#FF4D4D', delay: 3.96, kind: 'chat' },

          { nx: 0.15, ny: 0.85, color: '#10B981', delay: 4.08, kind: 'bot' },
          { nx: 0.32, ny: 0.88, color: '#8B5CF6', delay: 4.20, kind: 'chat' },
          { nx: 0.50, ny: 0.89, color: '#FF4D4D', delay: 4.32, kind: 'bot' },
          { nx: 0.68, ny: 0.88, color: '#4F46E5', delay: 4.44, kind: 'chat' },
          { nx: 0.85, ny: 0.85, color: '#F59E0B', delay: 4.56, kind: 'bot' }
        ];

        const CYCLE = 9.0; // seconds per full story loop
        let startTime = performance.now();

        function replay() {
          startTime = performance.now();
        }
        document.getElementById('calm-toggle-btn').addEventListener('click', replay);
        canvas.addEventListener('click', replay);

        let W = 400, H = 350, dpr = 1;
        function resize() {
          const rect = canvas.parentElement.getBoundingClientRect();
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          W = Math.max(260, rect.width);
          H = Math.max(230, rect.height);
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();
        window.addEventListener('resize', resize);

        function easeOutBack(x) {
          const c1 = 1.70158;
          const c3 = c1 + 1;
          return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
        }

        function easeInOutCubic(x) {
          return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
        }

        function roundRectPath(x, y, w, h, r) {
          const rad = Math.min(r, w / 2, h / 2);
          ctx.beginPath();
          ctx.moveTo(x + rad, y);
          ctx.arcTo(x + w, y, x + w, y + h, rad);
          ctx.arcTo(x + w, y + h, x, y + h, rad);
          ctx.arcTo(x, y + h, x, y, rad);
          ctx.arcTo(x, y, x + w, y, rad);
          ctx.closePath();
        }

        function drawMiniBotIcon(x, y, color, kind, scale, rot) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rot);
          ctx.scale(scale, scale);

          // Soft shadow
          ctx.fillStyle = 'rgba(20, 20, 31, 0.16)';
          roundRectPath(-16, -15, 36, 36, 10);
          ctx.fill();

          // Icon tile
          ctx.fillStyle = color;
          ctx.strokeStyle = '#14141F';
          ctx.lineWidth = 2.2;
          roundRectPath(-18, -18, 36, 36, 10);
          ctx.fill();
          ctx.stroke();

          if (kind === 'bot') {
            // Antenna
            ctx.beginPath();
            ctx.moveTo(0, -18);
            ctx.lineTo(0, -23);
            ctx.stroke();
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(0, -24, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Bot face inside tile
            ctx.fillStyle = '#FFFFFF';
            roundRectPath(-11, -9, 22, 17, 5);
            ctx.fill();
            ctx.fillStyle = '#14141F';
            ctx.beginPath();
            ctx.arc(-4.5, -2, 2.2, 0, Math.PI * 2);
            ctx.arc(4.5, -2, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(-4, 4);
            ctx.lineTo(4, 4);
            ctx.stroke();
          } else {
            // Chat bubble icon with 3 dots
            ctx.fillStyle = '#FFFFFF';
            roundRectPath(-11, -9, 22, 15, 5);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(3, 6);
            ctx.lineTo(8, 11);
            ctx.lineTo(8, 5);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(-5, -1.5, 1.8, 0, Math.PI * 2);
            ctx.arc(0, -1.5, 1.8, 0, Math.PI * 2);
            ctx.arc(5, -1.5, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        function drawCursor(x, y, pressScale) {
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(pressScale, pressScale);

          // Cursor shadow
          ctx.fillStyle = 'rgba(20, 20, 31, 0.25)';
          ctx.beginPath();
          ctx.moveTo(3, 4);
          ctx.lineTo(3, 25);
          ctx.lineTo(9, 20);
          ctx.lineTo(14, 29);
          ctx.lineTo(18, 27);
          ctx.lineTo(13, 18);
          ctx.lineTo(20, 17);
          ctx.closePath();
          ctx.fill();

          // Classic pointer arrow
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#14141F';
          ctx.lineWidth = 2.2;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, 22);
          ctx.lineTo(6, 17);
          ctx.lineTo(11, 26);
          ctx.lineTo(15, 24);
          ctx.lineTo(10, 15);
          ctx.lineTo(17, 14);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        function wrapTextLines(text, maxWidth) {
          const words = text.split(' ');
          const lines = [];
          let line = '';
          for (const w of words) {
            const test = line ? line + ' ' + w : w;
            if (ctx.measureText(test).width > maxWidth && line) {
              lines.push(line);
              line = w;
            } else {
              line = test;
            }
          }
          if (line) lines.push(line);
          return lines;
        }

        function frame(now) {
          if (!canvas.getClientRects().length || canvas.getBoundingClientRect().bottom < 0) {
            requestAnimationFrame(frame);
            return;
          }
          const elapsed = matchMedia("(prefers-reduced-motion: reduce)").matches ? 5 : ((now - startTime) / 1000) % CYCLE;
          ctx.clearRect(0, 0, W, H);

          // Subtle dot background
          ctx.fillStyle = 'rgba(20, 20, 31, 0.06)';
          for (let gx = 18; gx < W; gx += 24) {
            for (let gy = 18; gy < H; gy += 24) {
              ctx.beginPath();
              ctx.arc(gx, gy, 1.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Fade out gently in final 0.5s for seamless loop
          const loopAlpha = elapsed > CYCLE - 0.45 ? Math.max(0, (CYCLE - elapsed) / 0.45) : 1;
          ctx.save();
          ctx.globalAlpha = loopAlpha;

          // Central layout coordinates
          const capW = Math.min(W - 96, 245);
          const capH = 58;
          const capX = (W - capW) / 2;
          const hasTab = elapsed >= 2.15;
          const tabProgress = hasTab ? Math.min(1, (elapsed - 2.15) / 0.45) : 0;
          const tabEase = easeOutBack(tabProgress);

          // Shift captcha box slightly upward when the message tab opens below it
          const capY = (H - capH) / 2 - tabEase * 44;
          const checkBoxX = capX + capW - 44;
          const checkBoxY = capY + (capH - 28) / 2;

          // 1. Draw "من ربات نیستم" Captcha Card
          ctx.fillStyle = '#14141F';
          roundRectPath(capX + 4, capY + 4, capW, capH, 14);
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#14141F';
          ctx.lineWidth = 2.5;
          roundRectPath(capX, capY, capW, capH, 14);
          ctx.fill();
          ctx.stroke();

          // Checkbox square
          const isChecked = elapsed >= 1.55;
          ctx.fillStyle = isChecked ? '#10B981' : '#F8FAFC';
          ctx.strokeStyle = '#14141F';
          ctx.lineWidth = 2.2;
          roundRectPath(checkBoxX, checkBoxY, 28, 28, 6);
          ctx.fill();
          ctx.stroke();

          // Green Checkmark animation
          if (isChecked) {
            const checkT = Math.min(1, (elapsed - 1.55) / 0.25);
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 3.2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(checkBoxX + 7, checkBoxY + 14);
            if (checkT < 0.5) {
              const p = checkT * 2;
              ctx.lineTo(checkBoxX + 7 + 5 * p, checkBoxY + 14 + 5 * p);
            } else {
              const p = (checkT - 0.5) * 2;
              ctx.lineTo(checkBoxX + 12, checkBoxY + 19);
              ctx.lineTo(checkBoxX + 12 + 9 * p, checkBoxY + 19 - 10 * p);
            }
            ctx.stroke();
          }

          // Click ripple effect
          if (elapsed >= 1.48 && elapsed <= 2.05) {
            const rp = (elapsed - 1.48) / 0.57;
            ctx.strokeStyle = `rgba(16, 185, 129, ${1 - rp})`;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(checkBoxX + 14, checkBoxY + 14, 14 + rp * 20, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Captcha label text (RTL)
          ctx.fillStyle = '#14141F';
          ctx.font = '900 15px Vazirmatn, Tahoma, sans-serif';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.fillText('من ربات نیستم', checkBoxX - 14, capY + capH / 2 + 1);

          // Small captcha badge on left side of card
          ctx.fillStyle = '#EEF2FF';
          ctx.strokeStyle = '#14141F';
          ctx.lineWidth = 1.6;
          roundRectPath(capX + 12, capY + 12, 34, 34, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#4F46E5';
          ctx.font = '900 16px Vazirmatn, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('↻', capX + 29, capY + 30);

          // 2. Draw Opened Tab / Message Box below Captcha
          if (hasTab) {
            const tabW = Math.min(W - 98, 238);
            const tabH = 82;
            const tabX = (W - tabW) / 2;
            const tabY = capY + capH + 10;

            ctx.save();
            ctx.translate(W / 2, tabY + tabH / 2);
            ctx.scale(tabEase, tabEase);
            ctx.translate(-W / 2, -(tabY + tabH / 2));

            // Shadow
            ctx.fillStyle = '#14141F';
            roundRectPath(tabX + 4, tabY + 4, tabW, tabH, 16);
            ctx.fill();

            // Box body
            ctx.fillStyle = '#FFF1F2';
            ctx.strokeStyle = '#14141F';
            ctx.lineWidth = 2.5;
            roundRectPath(tabX, tabY, tabW, tabH, 16);
            ctx.fill();
            ctx.stroke();

            // Top mini tab bar
            ctx.fillStyle = '#FF4D4D';
            roundRectPath(tabX, tabY, tabW, 24, 14);
            ctx.fill();
            ctx.fillRect(tabX, tabY + 12, tabW, 12);
            ctx.strokeStyle = '#14141F';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(tabX, tabY + 24);
            ctx.lineTo(tabX + tabW, tabY + 24);
            ctx.stroke();

            ctx.fillStyle = '#FFFFFF';
            ctx.font = '900 10px Vazirmatn, Tahoma, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('وضعیت فعلی 😵‍💫', W / 2, tabY + 13);

            // Message text inside box
            ctx.fillStyle = '#14141F';
            ctx.font = '900 12.5px Vazirmatn, Tahoma, sans-serif';
            const lines = wrapTextLines('من ربات نیستم، ولی اینا دیگه کی‌ان؟', tabW - 26);
            const startY = tabY + 40 + (lines.length <= 2 ? 4 : 0);
            lines.forEach((ln, idx) => {
              ctx.fillText(ln, W / 2, startY + idx * 17);
            });
            ctx.restore();
          }

          // 3. Draw Swarming Chatbot Icons around the center box
          botIcons.forEach((b, idx) => {
            if (elapsed < b.delay) return;
            const popT = Math.min(1, (elapsed - b.delay) / 0.4);
            const s = easeOutBack(popT);
            const bobY = Math.sin(elapsed * 3.2 + idx) * 4;
            const bobRot = Math.sin(elapsed * 2.4 + idx * 0.7) * 0.1;
            const bx = Math.max(22, Math.min(W - 22, W * b.nx));
            const by = Math.max(22, Math.min(H - 20, H * b.ny + bobY));
            drawMiniBotIcon(bx, by, b.color, b.kind, s * 0.76, bobRot);
          });

          // 4. Draw Animated Mouse Cursor (flies in, clicks, then fades)
          if (elapsed < 2.2) {
            const startX = W * 0.18;
            const startY = H * 0.85;
            const targetX = checkBoxX + 14;
            const targetY = checkBoxY + 14;
            let cx = targetX;
            let cy = targetY;
            let press = 1;

            if (elapsed < 1.35) {
              const m = easeInOutCubic(elapsed / 1.35);
              cx = startX + (targetX - startX) * m;
              cy = startY + (targetY - startY) * m;
            } else if (elapsed < 1.65) {
              press = 0.82;
            }
            const cursorAlpha = elapsed > 1.85 ? Math.max(0, (2.2 - elapsed) / 0.35) : 1;
            ctx.save();
            ctx.globalAlpha *= cursorAlpha;
            drawCursor(cx, cy, press);
            ctx.restore();
          }

          ctx.restore();
          requestAnimationFrame(frame);
        }

        requestAnimationFrame(frame);
      }

      // CUI vs GUI battle tabs
      if (document.getElementById('museum')) {
      const guiBtn = document.getElementById('battle-gui-btn');
      const cuiBtn = document.getElementById('battle-cui-btn');
      const guiPanel = document.getElementById('battle-gui-panel');
      const cuiPanel = document.getElementById('battle-cui-panel');
      guiBtn.addEventListener('click', () => {
        guiBtn.classList.add('pill-active');
        cuiBtn.classList.remove('pill-active');
        guiPanel.classList.remove('hidden');
        cuiPanel.classList.add('hidden');
      });
      cuiBtn.addEventListener('click', () => {
        cuiBtn.classList.add('pill-active');
        guiBtn.classList.remove('pill-active');
        cuiPanel.classList.remove('hidden');
        guiPanel.classList.add('hidden');
      });

      // Museum of Failures (2 cards initially + expand)
      if (!document.getElementById('museum-first').childElementCount) renderMuseum();
      document.getElementById('museum-toggle-btn').addEventListener('click', toggleMuseum);
      }

      // View Navigation (Separate Assessment Pages)
      if (!document.body.dataset.page) {
      document.getElementById('open-quick-page-btn').addEventListener('click', () => switchView('quick'));
      document.getElementById('open-deep-page-btn').addEventListener('click', () => switchView('deep'));
      document.getElementById('quick-to-deep-btn').addEventListener('click', () => switchView('deep'));
      document.getElementById('brand-home-btn').addEventListener('click', () => switchView('landing'));
      document.getElementById('header-back-home-btn').addEventListener('click', () => switchView('landing'));
      document.getElementById('footer-home-btn').addEventListener('click', () => switchView('landing'));
      document.getElementById('footer-quick-btn').addEventListener('click', () => switchView('quick'));
      document.getElementById('footer-deep-btn').addEventListener('click', () => switchView('deep'));
      document.querySelectorAll('.back-to-landing-btn').forEach(btn => {
        btn.addEventListener('click', () => switchView('landing'));
      });

      }
      // Quick quiz listeners
      if (document.getElementById('quick-view')) {
      renderQuickQuiz();
      document.getElementById('quick-questions-list').addEventListener('click', (e) => {
        const btn = e.target.closest('.quick-opt-btn');
        if (!btn) return;
        document.getElementById('quick-result-box').classList.add('hidden');
        state.quickAnswers[btn.dataset.qid] = Number(btn.dataset.val);
        renderQuickQuiz();
      });
      document.getElementById('quick-submit-btn').addEventListener('click', evaluateQuickQuiz);
      document.getElementById('quick-reset-btn').addEventListener('click', () => {
        state.quickAnswers = {};
        document.getElementById('quick-result-box').classList.add('hidden');
        renderQuickQuiz();
      });

      }
      // Deep assessment listeners
      if (document.getElementById('deep-view')) {
      updateIntakeUI();
      document.querySelectorAll('.intake-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.intake[btn.dataset.group] = btn.dataset.value;
          state.activeDeepQuestions = [];
          state.lastSummaryText = '';
          updateIntakeUI();
        });
      });

      document.getElementById('start-deep-btn').addEventListener('click', () => {
        buildActiveDeepQuestions();
        renderDeepQuestions();
        setDeepStep(2);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      document.getElementById('back-to-intake-btn').addEventListener('click', () => setDeepStep(1));
      document.getElementById('step-tab-1').addEventListener('click', () => setDeepStep(1));
      document.getElementById('step-tab-2').addEventListener('click', () => {
        if (state.activeDeepQuestions.length === 0) buildActiveDeepQuestions();
        renderDeepQuestions();
        setDeepStep(2);
      });
      document.getElementById('step-tab-3').addEventListener('click', () => {
        if (state.activeDeepQuestions.length === 0) {
          showToast('ابتدا پروفایل و ۲۰ سؤال را تکمیل کن.', 'ℹ️');
          return;
        }
        computeAndRenderReport();
      });

      document.getElementById('deep-questions-container').addEventListener('click', (e) => {
        const btn = e.target.closest('.deep-opt-btn');
        if (!btn) return;
        state.deepAnswers[btn.dataset.dqid] = Number(btn.dataset.dval);
        renderDeepQuestions();
      });

      document.getElementById('clear-deep-btn').addEventListener('click', () => {
        state.deepAnswers = {};
        renderDeepQuestions();
      });

      document.getElementById('finish-deep-btn').addEventListener('click', computeAndRenderReport);
      document.getElementById('edit-answers-btn').addEventListener('click', () => setDeepStep(2));
      document.getElementById('copy-report-btn').addEventListener('click', copySummaryToClipboard);
      document.getElementById('print-report-btn').addEventListener('click', () => window.print());

      }
      // Subtle Stat Counter Animation
      document.querySelectorAll('.stat-counter').forEach(el => {
        const target = Number(el.dataset.target || 0);
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const start = Math.max(0, target - 25);
        const duration = 950;
        let startedAt;
        const step = now => {
          startedAt ??= now;
          const progress = Math.min(1, (now - startedAt) / duration);
          const eased = 1 - (1 - progress) ** 2;
          const current = Math.floor(start + (target - start) * eased);
          el.textContent = toFaDigits(current) + '٪';
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    });
  