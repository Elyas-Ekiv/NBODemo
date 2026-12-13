/** Pitch-deck aligned demo content for AlSahm × NBO */

export const OFFERS = {
  mmf: {
    id: 'mmf',
    name: { en: 'Money Market Fund', ar: 'صندوق أسواق النقد' },
    blurb: {
      en: 'Park surplus cash with NBO while rates stay elevated.',
      ar: 'احتفظ بالسيولة الفائضة مع البنك الوطني العماني أثناء ارتفاع الفائدة.',
    },
    cta: { en: 'Explore MMF', ar: 'استكشف الصندوق' },
  },
  sukuk: {
    id: 'sukuk',
    name: { en: 'Sukuk & Fixed Income', ar: 'صكوك ودخل ثابت' },
    blurb: {
      en: 'Income-focused allocation aligned with dividend season.',
      ar: 'توزيع يركز على الدخل بما يتماشى مع موسم التوزيعات.',
    },
    cta: { en: 'View Sukuk options', ar: 'عرض خيارات الصكوك' },
  },
  cashback: {
    id: 'cashback',
    name: { en: 'Cashback Card', ar: 'بطاقة استرداد نقدي' },
    blurb: {
      en: 'Earn more on hospitality & retail corridors seeing spend lifts.',
      ar: 'احصل على استرداد أعلى في قطاعات الضيافة والتجزئة النشطة.',
    },
    cta: { en: 'Compare cards', ar: 'قارن البطاقات' },
  },
  savings: {
    id: 'savings',
    name: { en: 'Smart Savings', ar: 'ادخار ذكي' },
    blurb: {
      en: 'Automate buffers when rates and oil sentiment stay supportive.',
      ar: 'أتمتة المدخرات الاحتياطية مع استقرار الفائدة والنفط.',
    },
    cta: { en: 'Open savings plan', ar: 'افتح خطة ادخار' },
  },
}

export const WEALTH_FEED = [
  {
    id: 1,
    category: 'Oman MSX',
    source: 'msx',
    title: {
      en: 'Bank Muscat & Oman Cables Q3 Disclosures',
      ar: 'إفصاحات الربع الثالث لبنك مسقط وكابلات عمان',
    },
    meta: { en: 'Dividend watch · 12 min ago', ar: 'متابعة التوزيعات · قبل ١٢ دقيقة' },
    value: '+3.2% OMR',
    positive: true,
    insight: {
      en: 'Utilities & banks lead MSX on dividend forecasts — watch portfolio weight in financials.',
      ar: 'المرافق والبنوك تقود مؤشر مسقط بفضل توقعات التوزيعات — راقب وزن القطاع المالي في محفظتك.',
    },
    impact: {
      en: 'If you hold Omani bank or utility names, dividend season may lift income. Consider rebalancing surplus cash into NBO Money Market Fund or Sukuk rather than chasing short-term moves.',
      ar: 'إذا كنت تملك أسهماً بنكية أو مرافق عمانية، فقد يرفع موسم التوزيعات دخلك. فكّر في توجيه السيولة الفائضة إلى صندوق أسواق النقد أو الصكوك لدى البنك الوطني العماني.',
    },
    offers: ['mmf', 'sukuk'],
  },
  {
    id: 2,
    category: 'Global Macro',
    source: 'editorial',
    title: {
      en: 'Brent Crude & OPEC+ Updates',
      ar: 'تحديثات خام برنت وأوبك+',
    },
    meta: { en: 'Commodities · 28 min ago', ar: 'سلع · قبل ٢٨ دقيقة' },
    value: '$78.40',
    positive: true,
    insight: {
      en: 'Oil stability supports Oman fiscal outlook and regional banking liquidity.',
      ar: 'استقرار النفط يدعم النظرة المالية لعُمان والسيولة المصرفية الإقليمية.',
    },
    impact: {
      en: 'Stable oil often supports Omani equity sentiment and NBO wealth product demand. Keep an emergency buffer in Smart Savings while reviewing Sukuk for income.',
      ar: 'استقرار النفط غالباً ما يدعم معنويات الأسهم العمانية والطلب على منتجات الثروة. احتفظ باحتياطي في الادخار الذكي وراجع الصكوك للدخل.',
    },
    offers: ['savings', 'sukuk'],
  },
  {
    id: 3,
    category: 'GCC Markets',
    source: 'editorial',
    title: {
      en: 'Federal Reserve rate signals affecting GCC',
      ar: 'إشارات الفائدة الفيدرالية وتأثيرها على الخليج',
    },
    meta: { en: 'Macro · 1 hr ago', ar: 'كلي · قبل ساعة' },
    value: 'Watch',
    positive: null,
    insight: {
      en: 'USD rates shape OMR-linked funding costs for corporate and wealth clients.',
      ar: 'أسعار الفائدة بالدولار تؤثر على تكاليف التمويل المرتبطة بالريال للعملاء من الشركات والثروة.',
    },
    impact: {
      en: 'Higher-for-longer rates favor short-duration cash products. NBO Money Market Fund can be a parking spot until clarity improves.',
      ar: 'بقاء الفائدة مرتفعة يفضّل منتجات النقد قصيرة الأجل. يمكن لصندوق أسواق النقد أن يكون ملاذاً حتى تتضح الرؤية.',
    },
    offers: ['mmf'],
  },
  {
    id: 4,
    category: 'Dividends',
    source: 'msx',
    title: {
      en: 'Oman Utilities Surge on Dividend Forecasts',
      ar: 'ارتفاع أسهم المرافق العمانية مع توقعات التوزيعات',
    },
    meta: { en: 'Major event · 5 mins ago', ar: 'حدث رئيسي · قبل ٥ دقائق' },
    value: '+1.8%',
    positive: true,
    insight: {
      en: 'Why it matters to your portfolio: income names attracting retail inflows.',
      ar: 'أهميته لمحفظتك: أسهم الدخل تجذب تدفقات الأفراد.',
    },
    impact: {
      en: 'Income-seeking portfolios may overweight utilities. Pair equity exposure with NBO Sukuk for diversified yield — educational only, not advice.',
      ar: 'المحافظ الباحثة عن الدخل قد تزيد وزن المرافق. اربط التعرض للأسهم بصكوك البنك الوطني العماني لتنويع العائد — لأغراض تعليمية فقط.',
    },
    offers: ['sukuk', 'mmf'],
  },
]

export const NEWS_ARTICLES = [
  {
    id: 1,
    filter: 'Cards & Spending',
    source: 'editorial',
    tag: { en: 'Retail Trends · 2 min read', ar: 'اتجاهات التجزئة · دقيقتان' },
    title: {
      en: "Why Oman's Tourism Expansion Boosts Retail Spending",
      ar: 'لماذا يعزز توسّع السياحة في عُمان إنفاق التجزئة',
    },
    takeaway: {
      en: 'Tourism & infra spend lifts card volumes in hospitality and retail corridors.',
      ar: 'الإنفاق السياحي والبنية التحتية يرفع أحجام البطاقات في الضيافة والتجزئة.',
    },
    impact: {
      en: 'More trips and dining usually means higher card spend. An NBO cashback card can turn that lift into rewards — compare offers inside the app.',
      ar: 'المزيد من الرحلات والمطاعم يعني عادة إنفاقاً أعلى بالبطاقات. بطاقة الاسترداد النقدي من البنك الوطني العماني تحوّل ذلك إلى مكافآت.',
    },
    offers: ['cashback', 'savings'],
    image:
      'linear-gradient(135deg, #0b3d5c 0%, #1a6b8a 40%, #c9a22755 100%)',
  },
  {
    id: 2,
    filter: 'Oman MSX',
    source: 'editorial',
    tag: { en: 'Daily Wrap · 3 min read', ar: 'الملخص اليومي · ٣ دقائق' },
    title: {
      en: 'Daily Market Wrap: MSX, Brent Crude & Global Indices',
      ar: 'ملخص السوق اليومي: مسقط وبرنت والمؤشرات العالمية',
    },
    bullets: {
      en: ['MSX 30 +1.4%', 'Brent holds $78', 'GCC banks firm'],
      ar: ['مؤشر مسقط ٣٠ +١٫٤٪', 'برنت عند ٧٨ دولاراً', 'بنوك الخليج مستقرة'],
    },
    takeaway: {
      en: 'Local equities lead; oil stability underpins sentiment.',
      ar: 'الأسهم المحلية في الصدارة؛ استقرار النفط يدعم المعنويات.',
    },
    impact: {
      en: 'A constructive MSX session is a reminder to review SIP / wealth goals — not chase headlines. Explore NBO Money Market Fund for idle cash.',
      ar: 'جلسة إيجابية في مسقط تذكير بمراجعة أهداف الاستثمار الدوري — لا تطارد العناوين. استكشف صندوق أسواق النقد للسيولة الخاملة.',
    },
    offers: ['mmf', 'sukuk'],
  },
  {
    id: 3,
    filter: 'Global Markets',
    source: 'editorial',
    tag: { en: 'Macro · 4 min read', ar: 'كلي · ٤ دقائق' },
    title: {
      en: 'Global Federal Reserve Interest Rate Decisions',
      ar: 'قرارات الفائدة الفيدرالية العالمية',
    },
    takeaway: {
      en: 'Rate path influences GCC funding costs and savings product yields.',
      ar: 'مسار الفائدة يؤثر على تكاليف التمويل في الخليج وعوائد منتجات الادخار.',
    },
    impact: {
      en: 'Rate uncertainty is when plain-language guidance helps most. Park short-term cash in Smart Savings or MMF while you decide longer-term moves with your banker.',
      ar: 'عدم يقين الفائدة هو الوقت الأنسب للتوجيه البسيط. ضع النقد قصير الأجل في الادخار الذكي أو صندوق أسواق النقد حتى تقرر مع مصرفيك.',
    },
    offers: ['mmf', 'savings'],
  },
  {
    id: 4,
    filter: 'Regional',
    source: 'editorial',
    tag: { en: 'GCC · 2 min read', ar: 'خليجي · دقيقتان' },
    title: {
      en: 'Tourism & Infrastructure Expansion Affects Retail Cards',
      ar: 'توسّع السياحة والبنية التحتية يؤثر على بطاقات التجزئة',
    },
    takeaway: {
      en: 'Merchant acquiring volumes rise in Muscat leisure corridors.',
      ar: 'أحجام قبول التجار ترتفع في ممرات الترفيه بمسقط.',
    },
    impact: {
      en: 'If you spend more on travel and dining, switch to a cashback card that rewards those categories — a best-fit NBO offer beside the news.',
      ar: 'إذا زاد إنفاقك على السفر والمطاعم، انتقل لبطاقة استرداد تكافئ هذه الفئات — عرض مناسب بجانب الخبر.',
    },
    offers: ['cashback'],
  },
  {
    id: 5,
    filter: 'Personal Finance',
    source: 'editorial',
    tag: { en: 'Personal Finance · 2 min read', ar: 'تمويل شخصي · دقيقتان' },
    title: {
      en: 'Daily Market Bytes: 3 Things Omani Investors Need Today',
      ar: 'بايتات السوق اليومية: ٣ أمور يحتاجها المستثمر العماني اليوم',
    },
    takeaway: {
      en: 'Bite-sized Oman + GCC + global signals with clear next steps.',
      ar: 'إشارات موجزة من عُمان والخليج والعالم مع خطوات تالية واضحة.',
    },
    impact: {
      en: 'AlSahm turns jargon into “what this means to you” — then links to NBO products that fit the moment. Educational only; not investment advice.',
      ar: 'يحول السهم المصطلحات إلى «ماذا يعني لك» ثم يربطك بمنتجات البنك المناسبة. لأغراض تعليمية فقط وليست نصيحة استثمارية.',
    },
    offers: ['mmf', 'cashback', 'sukuk'],
  },
]

export const TEAMS_WORKSPACES = [
  {
    id: 'corporate',
    label: { en: 'Corporate Banking', ar: 'الخدمات المصرفية للشركات' },
    short: { en: 'Corporate', ar: 'شركات' },
    channel: {
      en: 'Morning brief · Corporate clients & credit signals',
      ar: 'موجز الصباح · عملاء الشركات وإشارات الائتمان',
    },
    alert: {
      title: {
        en: 'Omantel Q3 Disclosures & Client Impact',
        ar: 'إفصاحات الربع الثالث لعمانتل وأثر العميل',
      },
      subtitle: {
        en: 'NBO Teams Bot · High-priority corporate alert',
        ar: 'بوت فرق البنك الوطني · تنبيه شركات عالي الأولوية',
      },
      tags: {
        en: ['Corporate Clients', 'Telecom', 'Credit Review'],
        ar: ['عملاء الشركات', 'اتصالات', 'مراجعة ائتمان'],
      },
      bullets: {
        en: [
          'Client revenue +4.2% YoY — talking point ready',
          'SME spillover in telecom-adjacent services',
          'Action: prep relationship call before credit committee',
        ],
        ar: [
          'إيرادات العميل +٤٫٢٪ سنوياً — نقطة حوار جاهزة',
          'امتداد للشركات الصغيرة في خدمات مرتبطة بالاتصالات',
          'الإجراء: حضّر مكالمة العلاقة قبل لجنة الائتمان',
        ],
      },
      actions: {
        en: ['Share with Corporate Team', 'Generate RM Talking Points', 'Sector Brief'],
        ar: ['مشاركة مع فريق الشركات', 'توليد نقاط حوار المدير', 'موجز القطاع'],
      },
    },
    secondary: {
      title: {
        en: 'Regional ports & energy liquidity watch',
        ar: 'متابعة الموانئ والطاقة والسيولة الإقليمية',
      },
      body: {
        en: 'Gulf shipping lanes stable; flag inventory financing for import clients.',
        ar: 'ممرات الشحن الخليجية مستقرة؛ راقب تمويل المخزون لعملاء الاستيراد.',
      },
    },
  },
  {
    id: 'retail',
    label: { en: 'Retail Cards & Products', ar: 'بطاقات ومنتجات التجزئة' },
    short: { en: 'Retail Cards', ar: 'بطاقات' },
    channel: {
      en: 'Campaign pulse · Spending & product trends',
      ar: 'نبض الحملات · إنفاق واتجاهات المنتجات',
    },
    alert: {
      title: {
        en: 'Tourism Spend Lift — Card Metrics',
        ar: 'ارتفاع الإنفاق السياحي — مؤشرات البطاقات',
      },
      subtitle: {
        en: 'Retail Cards Bot · Daily campaign pulse',
        ar: 'بوت بطاقات التجزئة · نبض الحملات اليومي',
      },
      tags: {
        en: ['Cards', 'Spending', 'Campaign'],
        ar: ['بطاقات', 'إنفاق', 'حملة'],
      },
      bullets: {
        en: [
          'Hospitality TPV +6.1% WoW',
          'Merchant acquiring up in Muscat leisure corridors',
          'Action: push travel cashback campaign this week',
        ],
        ar: [
          'حجم مدفوعات الضيافة +٦٫١٪ أسبوعياً',
          'قبول التجار يرتفع في ممرات الترفيه بمسقط',
          'الإجراء: ادفع حملة الاسترداد للسفر هذا الأسبوع',
        ],
      },
      actions: {
        en: ['Share with Retail Team', 'Draft Campaign Brief', 'Offer Map'],
        ar: ['مشاركة مع التجزئة', 'مسودة موجز الحملة', 'خريطة العروض'],
      },
    },
    secondary: {
      title: {
        en: 'Cross-sell cue from Market Bytes',
        ar: 'إشارة بيع متقاطع من بايتات السوق',
      },
      body: {
        en: 'Retail investors seeking dividends → surface Sukuk & SIP next to Daily Bytes.',
        ar: 'مستثمرو الأفراد الباحثون عن التوزيعات → اعرض الصكوك والاستثمار الدوري بجانب البايتات.',
      },
    },
  },
  {
    id: 'strategy',
    label: { en: 'Strategy & Transformation', ar: 'الاستراتيجية والتحول' },
    short: { en: 'Strategy', ar: 'استراتيجية' },
    channel: {
      en: 'Macro & sector patterns · Transformation lens',
      ar: 'أنماط كلية وقطاعية · عدسة التحول',
    },
    alert: {
      title: {
        en: 'AlSahm Dual-Surface Adoption Brief',
        ar: 'موجز تبنّي السطح المزدوج من السهم',
      },
      subtitle: {
        en: 'Strategy Bot · Transformation weekly',
        ar: 'بوت الاستراتيجية · أسبوعي التحول',
      },
      tags: {
        en: ['Strategy', 'Digital', 'Stickiness'],
        ar: ['استراتيجية', 'رقمي', 'الالتصاق'],
      },
      bullets: {
        en: [
          'News tab lifts daily app opens beyond balances/transfers',
          'Teams bot cuts manual roundup hours for RMs',
          'Action: expand sector briefs for relationship managers',
        ],
        ar: [
          'تبويب الأخبار يرفع فتح التطبيق اليومي بما يتجاوز الأرصدة والتحويلات',
          'البوت يقلل ساعات التلخيص اليدوي لمديري العلاقات',
          'الإجراء: وسّع موجزات القطاعات لمديري العلاقات',
        ],
      },
      actions: {
        en: ['Share with Strategy', '90-Day KPI Snapshot', 'Roadmap Note'],
        ar: ['مشاركة مع الاستراتيجية', 'لقطة مؤشرات ٩٠ يوماً', 'ملاحظة خارطة الطريق'],
      },
    },
    secondary: {
      title: {
        en: 'Pilot path: 3-month dual-surface validation',
        ar: 'مسار التجريب: تحقق ٣ أشهر من السطح المزدوج',
      },
      body: {
        en: 'KPIs: stickiness lift, offer CTR, analyst hours saved — ready for Day-90 review.',
        ar: 'المؤشرات: رفع الالتصاق، نقرات العروض، ساعات المحلل الموفّرة — جاهز لمراجعة اليوم ٩٠.',
      },
    },
  },
]

export function t(value, lang) {
  if (value == null) return ''
  if (typeof value === 'string') return value
  return value[lang] ?? value.en ?? ''
}
