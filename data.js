/* Site Update Logs / Changelog (Latest First) */
const siteUpdates = [
  {
    version: "v3.1",
    timestamp: "2026-12-10T13:55:00+06:00",
    changes: [
      { uni: "DU", text: "ঢাকা বিশ্ববিদ্যালয়ের খ, ক, গ, চ এবং আইবিএ (IBA) ইউনিটের পূর্ণাঙ্গ তথ্য যুক্ত করা হয়েছে।" },
      { uni: "CoU", text: "কুমিল্লা বিশ্ববিদ্যালয়ের ২০২৬-২৭ শিক্ষাবর্ষের আবেদন এখনো শুরু হয়নি; চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে স্ট্যাটাস 'আবেদন আসন্ন' হিসেবে হালনাগাদ করা হয়েছে।" },
      { uni: "KU", text: "খুলনা বিশ্ববিদ্যালয়ের ১০ নভেম্বর ২০২৬-এর সর্বশেষ বিজ্ঞপ্তি অনুযায়ী পুনর্নির্ধারিত পরীক্ষার তারিখ (৪ ফেব্রুয়ারি: A ও B ইউনিট; ৫ ফেব্রুয়ারি: C ও D ইউনিট), অফিশিয়াল ওয়েবসাইট ও যোগাযোগ তথ্য আপডেট করা হয়েছে।" },
      { uni: "CU", text: "চট্টগ্রাম বিশ্ববিদ্যালয়ের ২০২৬-২৭ সেশনের আবেদন সময়সূচি (১০ ডিসেম্বর শুরু – ১০ জানুয়ারি শেষ), আবেদন ফি (১,০০০ টাকা), ইউনিটভিত্তিক পরীক্ষার তারিখ (২৯ জানুয়ারি – ৮ ফেব্রুয়ারি), জিপিএ যোগ্যতা, হেল্পলাইন এবং অফিশিয়াল সার্কুলার ও প্রসপেক্টাস লিংক আপডেট করা হয়েছে।" }
    ]
  },
  {
    version: "v2.8",
    timestamp: "2026-12-03T12:25:00+06:00",
    changes: [
      { uni: "BUP", text: "বিইউপি-এর FASS, FSSS, FBS ও FST অনুষদের ২০২৬-২৭ সেশনের আবেদন সময়সূচি, ইউনিটভিত্তিক পরীক্ষার তারিখ (৮ ও ৯ জানুয়ারি ২০২৭), জিপিএ যোগ্যতা, আসন সংখ্যা ও অফিশিয়াল সার্কুলার লিংক আপডেট করা হয়েছে।" },
      { uni: "DU", text: "ঢাকা বিশ্ববিদ্যালয়ের ২০২৬-২৭ সেশনের বিভাগভিত্তিক আসন সংখ্যা, জিপিএ যোগ্যতা, ১০০ নম্বরের পরীক্ষার মান বণ্টন ও হেল্পলাইন নম্বর যুক্ত করা হয়েছে।" }
    ]
  },
  {
    version: "v2.7",
    timestamp: "2026-11-29T18:45:00+06:00",
    changes: [
      { uni: "RU", text: "রাজশাহী বিশ্ববিদ্যালয়ের A, B ও C ইউনিটের ২০২৬-২৭ সেশনের চূড়ান্ত আবেদন সময়সূচি, পরীক্ষার তারিখ ও বিভাগভিত্তিক আসন সংখ্যা যুক্ত করা হয়েছে।" },
      { uni: "JnU", text: "জগন্নাথ বিশ্ববিদ্যালয়ের B, D ও E ইউনিটের পরীক্ষার তারিখ, মোট আসন (২,৮১৫টি) এবং ২৮ নম্বরের জিপিএ হিসাব যুক্ত করা হয়েছে।" }
    ]
  },
  {
    version: "v2.6",
    timestamp: "2026-11-26T15:30:00+06:00",
    changes: [
      { uni: "JU", text: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয়ের B, C, C1 ও E ইউনিটের আবেদন তারিখ, বিভাগভিত্তিক আসন সংখ্যা ও শিফটভিত্তিক পরীক্ষার নিয়মাবলি হালনাগাদ করা হয়েছে।" },
      { uni: "GST", text: "গুচ্ছভুক্ত ২০টি সাধারণ ও বিজ্ঞান প্রযুক্তি বিশ্ববিদ্যালয়ের B ও C ইউনিটের যোগ্যতা, পরীক্ষার সময়সূচি ও কোটা তথ্য যুক্ত করা হয়েছে।" }
    ]
  }
];

/* Promotional Showcase Buttons */
const promoButtonsData = [
  {
    id: "focus-online-course",
    showOnHome: true,
    showOnAllDetails: true,
    excludeUnis: [],
    icon: "🎓",
    subText: "ঢাবি, রাবি, জাবি, চবি ও গুচ্ছ—ঘরে বসেই সেরা প্রস্তুতি!",
    title: "ফোকাস অনলাইন এডমিশন কোর্সে ভর্তি চলছে",
    ctaText: "বিস্তারিত দেখো",
    url: "https://focusadmission.com/",
    themeClass: "promo-theme-teal"
  },
  {
    id: "next-choice-qbank",
    showOnHome: true,
    showOnAllDetails: true,
    excludeUnis: [],
    icon: "📚",
    subText: "এক বইয়ে সব বিশ্ববিদ্যালয়ের প্রশ্ন, বিশ্লেষণ ও নির্ভুল সমাধান।",
    title: "সংগ্রহ করো 'Next Choice প্রশ্নব্যাংক'",
    ctaText: "বইটি দেখো",
    url: "https://www.panaceapubs.com/product_details/nextchoice-qbank",
    themeClass: "promo-theme-amber"
  }
];

/* Focus Online Preparation Video Courses */
const prepCourseData = [
  {
    id: "ru",
    shortName: "RU",
    fullName: "রাজশাহী বিশ্ববিদ্যালয় (RU)",
    summaryText: "বাংলা, ইংরেজি ও সাধারণ জ্ঞান বিষয়ভিত্তিক মডেল ক্লাস",
    subjects: [
      {
        subjectName: "বাংলা",
        classes: [
          { title: "রাবি বাংলা স্পেশাল ক্লাস - ০১ (ব্যাকরণ ও বিরচন)", year: "২০২৫", videoId: "dQw4w9WgXcQ" },
          { title: "রাবি বাংলা স্পেশাল ক্লাস - ০২ (সাহিত্য পাঠ ও প্রশ্ন বিশ্লেষণ)", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      },
      {
        subjectName: "ইংরেজি",
        classes: [
          { title: "রাবি ইংরেজি স্পেশাল ক্লাস - ০১ (Grammar & Vocabulary)", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      },
      {
        subjectName: "সাধারণ জ্ঞান",
        classes: [
          { title: "রাবি সাধারণ জ্ঞান ও সাম্প্রতিক প্রশ্ন সমাধান", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      }
    ]
  },
  {
    id: "jnu",
    shortName: "JnU",
    fullName: "জগন্নাথ বিশ্ববিদ্যালয় (JnU)",
    summaryText: "লিখিত ও MCQ সমন্বিত প্রস্তুতির বিষয়ভিত্তিক ক্লাস",
    subjects: [
      {
        subjectName: "বাংলা ও ইংরেজি লিখিত",
        classes: [
          { title: "জবি লিখিত পরীক্ষার কৌশল ও অনুচ্ছেদ লিখন", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      },
      {
        subjectName: "সাধারণ জ্ঞান",
        classes: [
          { title: "জবি বি ও ডি ইউনিট সাধারণ জ্ঞান সাজেশন", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      }
    ]
  },
  {
    id: "cu",
    shortName: "CU",
    fullName: "চট্টগ্রাম বিশ্ববিদ্যালয় (CU)",
    summaryText: "বি ও ডি ইউনিট ইংরেজি, বাংলা ও বিশ্লেষণ দক্ষতা ক্লাস",
    subjects: [
      {
        subjectName: "ইংরেজি",
        classes: [
          { title: "চবি ইংরেজি প্রশ্নব্যাংক বিশ্লেষণ ও ভোকাবুলারি", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      },
      {
        subjectName: "বাংলা ও সাধারণ জ্ঞান",
        classes: [
          { title: "চবি বি ও ডি ইউনিট বাংলা ও জিকে মাস্টারক্লাস", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      }
    ]
  },
  {
    id: "ju",
    shortName: "JU",
    fullName: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU)",
    summaryText: "B, C ও C1 ইউনিট বিষয়ভিত্তিক ও আইকিউ প্রস্তুতি",
    subjects: [
      {
        subjectName: "বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলি",
        classes: [
          { title: "জাবি বি ও সি ইউনিট বিষয়ভিত্তিক জিকে ক্লাস", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      },
      {
        subjectName: "আইকিউ (IQ)",
        classes: [
          { title: "জাবি আইকিউ (IQ) শর্টকাট টেকনিক ও প্রশ্ন সমাধান", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      }
    ]
  },
  {
    id: "gst",
    shortName: "GST",
    fullName: "জিএসটি গুচ্ছ (GST)",
    summaryText: "গুচ্ছ মানবিক (B) ইউনিট পূর্ণাঙ্গ রিভিশন ক্লাস",
    subjects: [
      {
        subjectName: "বাংলা",
        classes: [
          { title: "গুচ্ছ বাংলা ১ম ও ২য় পত্র চূড়ান্ত সাজেশন", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      },
      {
        subjectName: "ইংরেজি ও সাধারণ জ্ঞান",
        classes: [
          { title: "গুচ্ছ ইংরেজি ও সাধারণ জ্ঞান মডেল প্রশ্ন সমাধান", year: "২০২৫", videoId: "dQw4w9WgXcQ" }
        ]
      }
    ]
  }
];

/* Same-Day Exam Clash Alerts */
const sameDayClashes = [
  {
    date: "৯ জানুয়ারি ২০২৭ (শনিবার)",
    title: "BUP (FBS ও FST) বনাম জাবি (JU) সম্ভাব্য তারিখ",
    desc: "৯ জানুয়ারি ২০২৭ শনিবার বিইউপি-এর FBS ও FST ইউনিটের পরীক্ষা নির্ধারিত রয়েছে। একই দিনে অন্য কোনো বিশ্ববিদ্যালয়ের পরীক্ষার তারিখ পড়লে কেন্দ্র ও সময়সূচি আগে থেকেই যাচাই করে নিও।"
  },
  {
    date: "৫ ফেব্রুয়ারি ২০২৭ (শুক্রবার)",
    title: "চট্টগ্রাম বিশ্ববিদ্যালয় (CU - B ইউনিট) বনাম খুলনা বিশ্ববিদ্যালয় (KU - C ও D ইউনিট)",
    desc: "৫ ফেব্রুয়ারি ২০২৭ শুক্রবার চট্টগ্রাম বিশ্ববিদ্যালয়ের B ইউনিট এবং খুলনা বিশ্ববিদ্যালয়ের C ও D ইউনিটের পুনর্নির্ধারিত ভর্তি পরীক্ষা একই দিনে পড়েছে। আবেদন ও কেন্দ্র নির্বাচনের ক্ষেত্রে দূরত্ব বিবেচনা করে সিদ্ধান্ত নাও।"
  }
];

/* Main University Admission Data (Session 2026-27) */
const admissionData = [
  {
    id: "du",
    shortName: "DU",
    fullName: "ঢাকা বিশ্ববিদ্যালয় (DU)",
    summaryText: "ক, খ, গ, চ এবং আইবিএ (IBA) ইউনিট",
    secondTime: false,
    applyOrder: 1,
    applyStartISO: "2026-11-04",
    applyEndISO: "2026-11-25",
    applyTimeline: "৪ নভেম্বর – ২৫ নভেম্বর ২০২৬ (সম্ভাব্য)",
    generalCircularUrl: "https://admission.eis.du.ac.bd/",
    applicationInstructionUrl: "https://admission.eis.du.ac.bd/",
    website: "https://admission.eis.du.ac.bd/",
    centralOffice: {
      title: "কেন্দ্রীয় ভর্তি অফিস (ঢাবি)",
      phones: [
        { label: "হেল্পলাইন ১", number: "09666911463" },
        { label: "হেল্পলাইন ২", number: "01715350690" }
      ],
      email: "admission@du.ac.bd",
      address: "প্রশাসনিক ভবন (কক্ষ নং ২১৪), ঢাকা বিশ্ববিদ্যালয়"
    },
    quotas: [
      { name: "মুক্তিযোদ্ধা কোটা (সন্তান)", value: "৫%" },
      { name: "ক্ষুদ্র নৃ-গোষ্ঠী কোটা", value: "১%" },
      { name: "প্রতিবন্ধী কোটা", value: "১%" },
      { name: "খেলোয়াড় কোটা (বিকেএসপি)", value: "নির্ধারিত আসন" },
      { name: "ওয়ার্ড কোটা", value: "নির্ধারিত শর্তসাপেক্ষে" }
    ],
    lastUpdated: "১০ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "খ ইউনিট (কলা ও সামাজিক বিজ্ঞান)",
        slug: "kha",
        unitName: "কলা, আইন ও সামাজিক বিজ্ঞান ইউনিট (খ ইউনিট)",
        examOrder: 1,
        examStartISO: "2027-01-25",
        totalSeats: "২,৯৩৪টি",
        examDate: "২৫ জানুয়ারি ২০২৭ (সকাল ১১:০০ – ১২:৩০)",
        examCenter: "ঢাকাসহ ৮টি বিভাগীয় শহরের পাবলিক বিশ্ববিদ্যালয়",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০৫০ টাকা",
        mandatorySubject: "মানবিক, বিজ্ঞান ও বাণিজ্য—সব বিভাগের শিক্ষার্থী আবেদন করতে পারবে",
        pdfUrl: "https://admission.eis.du.ac.bd/",
        seats: {
          humanities: "১,৭০৭টি (মানবিক শাখা)",
          science: "৯৪৪টি (বিজ্ঞান শাখা)",
          commerce: "২৮৩টি (ব্যবসায় শিক্ষা শাখা)"
        },
        seatRatios: { humanities: 58, science: 32, commerce: 10 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৮.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১২০ (MCQ ৬০ + লিখিত ৪০ + GPA ২০)",
          mcq: "৬০ নম্বর (৪৫ মিনিট)",
          written: "৪০ নম্বর (৪৫ মিনিট)",
          secType: "written",
          mcqRatio: 60,
          secRatio: 40,
          duration: "১ ঘণ্টা ৩০ মিনিট",
          mcqSubjects: [
            { name: "বাংলা", dist: "১৫টি প্রশ্ন × ১ = ১৫ নম্বর" },
            { name: "ইংরেজি", dist: "১৫টি প্রশ্ন × ১ = ১৫ নম্বর" },
            { name: "সাধারণ জ্ঞান (বাংলাদেশ ও আন্তর্জাতিক)", dist: "৩০টি প্রশ্ন × ১ = ৩০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "বাংলা লিখিত অংশ", dist: "২০ নম্বর" },
            { name: "ইংরেজি লিখিত অংশ", dist: "২০ নম্বর" }
          ],
          pass: "MCQ-তে ন্যূনতম ২৪ (বাংলা ৫, ইংরেজি ৫, জিকে ১০) এবং লিখিত অংশে ন্যূনতম ১১ নম্বর (মোট ৪০)"
        },
        subjectSyllabus: [
          { subject: "বাংলা", details: "উচ্চমাধ্যমিক বাংলা ১ম পত্র (গদ্য, পদ্য ও সহপাঠ) এবং বাংলা ২য় পত্রের ব্যাকরণ ও নির্মিতি।" },
          { subject: "ইংরেজি", details: "HSC English For Today, Reading Comprehension, Grammar, Vocabulary, Sentence Making ও Translation।" },
          { subject: "সাধারণ জ্ঞান", details: "বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলি, মুক্তিযুদ্ধ, সংবিধান, মৌলিক অর্থনীতি, পৌরনীতি, ইতিহাস ও সাম্প্রতিক ঘটনাবলি।" }
        ],
        specialCondition: "শুধুমাত্র ২০২৬ সালের HSC ও ২০২৪ সালের SSC উত্তীর্ণ শিক্ষার্থীরা আবেদন করতে পারবে (সেকেন্ড টাইম নেই)। MCQ উত্তীর্ণ হলেই কেবল লিখিত খাতা মূল্যায়ন করা হবে।"
      },
      {
        tabLabel: "ক ইউনিট (বিজ্ঞান)",
        slug: "ka",
        unitName: "বিজ্ঞান ইউনিট (ক ইউনিট)",
        examOrder: 2,
        examStartISO: "2027-02-01",
        totalSeats: "১,৮৯১টি",
        examDate: "১ ফেব্রুয়ারি ২০২৭ (সকাল ১১:০০ – ১২:৩০)",
        examCenter: "ঢাকাসহ ৮টি বিভাগীয় শহরের পাবলিক বিশ্ববিদ্যালয়",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০৫০ টাকা",
        mandatorySubject: "বিজ্ঞান ও কৃষিবিজ্ঞান শাখার শিক্ষার্থী আবেদনযোগ্য (পদার্থ, রসায়ন, গণিত ও জীববিজ্ঞান)",
        pdfUrl: "https://admission.eis.du.ac.bd/",
        seats: {
          science: "১,৮২০টি (বিজ্ঞান শাখা)",
          humanities: "৫১টি (মানবিক - পরিসংখ্যান/অর্থনীতি সংশ্লিষ্ট)",
          commerce: "২০টি (বাণিজ্য - পরিসংখ্যান সংশ্লিষ্ট)"
        },
        seatRatios: { science: 96, humanities: 3, commerce: 1 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৮.০০ (বিজ্ঞান শাখা)" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৮.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৮.০০ (বিজ্ঞান শাখা)" }
        },
        marks: {
          total: "১২০ (MCQ ৬০ + লিখিত ৪০ + GPA ২০)",
          mcq: "৬০ নম্বর (৪৫ মিনিট)",
          written: "৪০ নম্বর (৪৫ মিনিট)",
          secType: "written",
          mcqRatio: 60,
          secRatio: 40,
          duration: "১ ঘণ্টা ৩০ মিনিট",
          mcqSubjects: [
            { name: "পদার্থবিজ্ঞান (বাধ্যতামূলক)", dist: "১৫টি প্রশ্ন × ১ = ১৫ নম্বর" },
            { name: "রসায়ন (বাধ্যতামূলক)", dist: "১৫টি প্রশ্ন × ১ = ১৫ নম্বর" },
            { name: "উচ্চতর গণিত ও জীববিজ্ঞান (অথবা বাংলা/ইংরেজি)", dist: "৩০টি প্রশ্ন × ১ = ৩০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "পদার্থবিজ্ঞান ও রসায়ন লিখিত", dist: "২০ নম্বর (১০ + ১০)" },
            { name: "গণিত ও জীববিজ্ঞান (বা বাংলা/ইংরেজি) লিখিত", dist: "২০ নম্বর (১০ + ১০)" }
          ],
          pass: "MCQ-তে ন্যূনতম ২৪ এবং লিখিত অংশে ন্যূনতম ১২ নম্বর (মোট ৪০)"
        },
        specialCondition: "৪র্থ বিষয়ের পরিবর্তে বাংলা বা ইংরেজি উত্তর করা যাবে। তবে ইঞ্জিনিয়ারিং, ফার্মেসি ও জীববিজ্ঞান অনুষদের নির্দিষ্ট বিষয়ের জন্য গণিত ও জীববিজ্ঞানে ন্যূনতম নম্বর শর্ত প্রযোজ্য।"
      },
      {
        tabLabel: "গ ইউনিট (ব্যবসায় শিক্ষা)",
        slug: "ga",
        unitName: "ব্যবসায় শিক্ষা ইউনিট (গ ইউনিট)",
        examOrder: 3,
        examStartISO: "2027-02-08",
        totalSeats: "১,০৫০টি",
        examDate: "৮ ফেব্রুয়ারি ২০২৭ (সকাল ১১:০০ – ১২:৩০)",
        examCenter: "ঢাকাসহ ৮টি বিভাগীয় শহরের পাবলিক বিশ্ববিদ্যালয়",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০৫০ টাকা",
        mandatorySubject: "শুধুমাত্র ব্যবসায় শিক্ষা (বাণিজ্য) শাখার শিক্ষার্থী আবেদন করতে পারবে",
        pdfUrl: "https://admission.eis.du.ac.bd/",
        seats: {
          commerce: "১,০৫০টি (শুধুমাত্র ব্যবসায় শিক্ষা শাখা)"
        },
        seatRatios: { commerce: 100 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "গ ইউনিটে শুধুমাত্র ব্যবসায় শিক্ষা শাখা আবেদনযোগ্য" },
          science: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "গ ইউনিটে শুধুমাত্র ব্যবসায় শিক্ষা শাখা আবেদনযোগ্য" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১২০ (MCQ ৬০ + লিখিত ৪০ + GPA ২০)",
          mcq: "৬০ নম্বর (৪৫ মিনিট)",
          written: "৪০ নম্বর (৪৫ মিনিট)",
          secType: "written",
          mcqRatio: 60,
          secRatio: 40,
          duration: "১ ঘণ্টা ৩০ মিনিট",
          mcqSubjects: [
            { name: "বাংলা", dist: "১২ নম্বর" },
            { name: "ইংরেজি", dist: "১২ নম্বর" },
            { name: "হিসাববিজ্ঞান", dist: "১২ নম্বর" },
            { name: "ব্যবসায় নীতি ও প্রয়োগ", dist: "১২ নম্বর" },
            { name: "মার্কেটিং / ফিন্যান্স ও ব্যাংকিং", dist: "১২ নম্বর" }
          ],
          writtenSubjects: [
            { name: "বাংলা ও ইংরেজি লিখিত (অনুবাদসহ)", dist: "১৬ নম্বর (৮ + ৮)" },
            { name: "হিসাববিজ্ঞান ও ব্যবসায়িক বিষয়াবলি লিখিত", dist: "২৪ নম্বর" }
          ],
          pass: "MCQ-তে ন্যূনতম ২৪ (ইংরেজিতে কমপক্ষে ৫) এবং লিখিত অংশে ন্যূনতম ১১ নম্বর (মোট ৪০)"
        },
        specialCondition: "শুধুমাত্র ব্যবসায় শিক্ষা (কমার্স) শাখার ২০২৬ সালের HSC উত্তীর্ণ শিক্ষার্থীরা আবেদন করতে পারবে (বিজ্ঞান ও মানবিক শাখার শিক্ষার্থীরা খ ইউনিটের মাধ্যমে বাণিজ্য অনুষদের আসনে আবেদন করতে পারবে)।"
      },
      {
        tabLabel: "চ ইউনিট (চারুকলা)",
        slug: "cha",
        unitName: "চারুকলা ইউনিট (চ ইউনিট)",
        examOrder: 4,
        examStartISO: "2027-01-18",
        totalSeats: "১৩০টি",
        examDate: "১৮ জানুয়ারি ২০২৭ (সকাল ১১:০০ – ১২:৩০)",
        examCenter: "শুধুমাত্র ঢাকা বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০৫০ টাকা",
        mandatorySubject: "যেকোনো বিভাগ থেকে উত্তীর্ণ শিক্ষার্থী আবেদন করতে পারবে",
        pdfUrl: "https://admission.eis.du.ac.bd/",
        seats: {
          humanities: "১৩০টি (সব বিভাগের জন্য উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৬.৫০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৬.৫০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৬.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১২০ (সাধারণ জ্ঞান MCQ ৪০ + অঙ্কন ৬০ + GPA ২০)",
          mcq: "৪০ নম্বর (৩০ মিনিট)",
          written: "অঙ্কন ৬০ নম্বর (৬০ মিনিট)",
          secType: "practical",
          mcqRatio: 40,
          secRatio: 60,
          duration: "১ ঘণ্টা ৩০ মিনিট",
          mcqSubjects: [
            { name: "বাংলা, ইংরেজি ও শিল্পকলা বিষয়ক সাধারণ জ্ঞান", dist: "৪০টি প্রশ্ন × ১ = ৪০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "ফিগার ড্রইং / অঙ্কন (ব্যবহারিক)", dist: "৬০ নম্বর" }
          ],
          pass: "MCQ অংশে ন্যূনতম ১৬ এবং অঙ্কন অংশে ন্যূনতম ২৪ নম্বর (মোট ৪০)"
        },
        specialCondition: "চারুকলা ইউনিটের পরীক্ষা শুধুমাত্র ঢাকা বিশ্ববিদ্যালয় ক্যাম্পাসে অনুষ্ঠিত হবে। অঙ্কন পরীক্ষার প্রয়োজনীয় সরঞ্জাম (বোর্ড, পেন্সিল, ইরেজার) পরীক্ষার্থীকে সঙ্গে আনতে হবে।"
      },
      {
        tabLabel: "IBA (বিবিএ)",
        slug: "iba",
        unitName: "ইনস্টিটিউট অব বিজনেস অ্যাডমিনিস্ট্রেশন (IBA - BBA)",
        examOrder: 5,
        examStartISO: "2027-01-03",
        totalSeats: "১২০টি",
        examDate: "৩ জানুয়ারি ২০২৭ (সকাল ১০:০০ – ১২:০০)",
        examCenter: "শুধুমাত্র ঢাকা শহর (ঢাকা বিশ্ববিদ্যালয় ও নির্ধারিত কেন্দ্র)",
        negMark: "০.২৫ (MCQ ভুল উত্তরে)",
        appFee: "১,৫০০ টাকা",
        mandatorySubject: "মানবিক, বিজ্ঞান ও বাণিজ্য—সব বিভাগের শিক্ষার্থী আবেদনযোগ্য (ইংরেজি ভার্সন)",
        pdfUrl: "https://admission.eis.du.ac.bd/",
        seats: {
          humanities: "১২০টি (সব বিভাগের জন্য উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১০০ (MCQ ৭০ + লিখিত ৩০ — কোনো GPA নম্বর যোগ হয় না)",
          mcq: "৭০ নম্বর (৯০ মিনিট)",
          written: "৩০ নম্বর (৩০ মিনিট)",
          secType: "written",
          mcqRatio: 70,
          secRatio: 30,
          duration: "২ ঘণ্টা",
          mcqSubjects: [
            { name: "English", dist: "৩০ নম্বর" },
            { name: "Mathematics", dist: "২৫ নম্বর" },
            { name: "Analytical Ability", dist: "১৫ নম্বর" }
          ],
          writtenSubjects: [
            { name: "English Composition / Essay Writing", dist: "৩০ নম্বর" }
          ],
          pass: "MCQ-এর প্রতিটি সেকশনে আলাদা পাস নম্বর এবং পরবর্তীতে Communication Test (ভাইভা) প্রযোজ্য"
        },
        specialCondition: "IBA ভর্তি পরীক্ষা সম্পূর্ণ ইংরেজি মাধ্যমে অনুষ্ঠিত হয় এবং জিপিএ থেকে কোনো নম্বর যোগ হয় না। লিখিত পরীক্ষায় উত্তীর্ণদের মৌখিক পরীক্ষার (Communication Test) জন্য ডাকা হয়।"
      }
    ]
  },
  {
    id: "ru",
    shortName: "RU",
    fullName: "রাজশাহী বিশ্ববিদ্যালয় (RU)",
    summaryText: "A (মানবিক), B (বাণিজ্য) ও C (বিজ্ঞান) ইউনিট • সেকেন্ড টাইম আছে",
    secondTime: true,
    applyOrder: 2,
    applyStartISO: "2026-11-10",
    applyEndISO: "2026-11-30",
    applyTimeline: "১০ নভেম্বর – ৩০ নভেম্বর ২০২৬ (সম্ভাব্য)",
    generalCircularUrl: "https://admission.ru.ac.bd/",
    applicationInstructionUrl: "https://admission.ru.ac.bd/",
    website: "https://admission.ru.ac.bd/",
    centralOffice: {
      title: "ভর্তি পরীক্ষা হেল্পলাইন (রাবি)",
      phones: [
        { label: "হেল্পলাইন ১", number: "01703899973" },
        { label: "হেল্পলাইন ২", number: "01703899974" }
      ],
      email: "admission@ru.ac.bd",
      address: "আইসিটি সেন্টার / একাডেমিক শাখা, রাজশাহী বিশ্ববিদ্যালয়"
    },
    quotas: [
      { name: "মুক্তিযোদ্ধা কোটা (সন্তান)", value: "৫%" },
      { name: "ক্ষুদ্র নৃ-গোষ্ঠী কোটা", value: "১%" },
      { name: "শারীরিক প্রতিবন্ধী কোটা", value: "১%" },
      { name: "খেলোয়াড় কোটা (বিকেএসপি)", value: "নির্ধারিত আসন" }
    ],
    lastUpdated: "২৯ নভেম্বর ২০২৬",
    units: [
      {
        tabLabel: "A ইউনিট (মানবিক)",
        slug: "a",
        unitName: "A ইউনিট (কলা, আইন, সামাজিক বিজ্ঞান, চারুকলা ও শিক্ষা)",
        examOrder: 4,
        examStartISO: "2027-01-16",
        totalSeats: "১,৮৭২টি",
        examDate: "১৬ জানুয়ারি ২০২৭ (সকাল ১১:০০ ও বিকাল ৩:০০ — ২ শিফট)",
        examCenter: "রাজশাহী, ঢাকা, চট্টগ্রাম, খুলনা ও রংপুর আঞ্চলিক কেন্দ্র",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,৩২০ টাকা (প্রাথমিক আবেদন ৫৫ টাকা)",
        mandatorySubject: "মানবিক, বিজ্ঞান ও বাণিজ্য—সব বিভাগের শিক্ষার্থী আবেদন করতে পারবে",
        pdfUrl: "https://admission.ru.ac.bd/",
        seats: {
          humanities: "১,৮৭২টি (সব শাখার জন্য উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.00, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৮.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১০০ (শুধুমাত্র MCQ — কোনো GPA নম্বর যোগ হবে না)",
          mcq: "১০০ নম্বর (৮০টি প্রশ্ন × ১.২৫)",
          written: "নেই",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "বাংলা", dist: "২৮টি প্রশ্ন × ১.২৫ = ৩৫ নম্বর" },
            { name: "ইংরেজি", dist: "২৮টি প্রশ্ন × ১.২৫ = ৩৫ নম্বর" },
            { name: "সাধারণ জ্ঞান", dist: "২৪টি প্রশ্ন × ১.২৫ = ৩০ নম্বর" }
          ],
          pass: "ন্যূনতম পাস নম্বর ৪০ (ইংরেজি বিভাগে ভর্তির জন্য আলাদা লিখিত পরীক্ষা প্রযোজ্য)"
        },
        specialCondition: "২০২৫ ও ২০২৬ সালের HSC উত্তীর্ণ শিক্ষার্থীরা আবেদন করতে পারবে (সেকেন্ড টাইম আছে)। মেধাতালিকা শুধুমাত্র ১০০ নম্বরের MCQ পরীক্ষার ফলাফলের ভিত্তিতে প্রস্তুত করা হবে।"
      },
      {
        tabLabel: "B ইউনিট (বাণিজ্য)",
        slug: "b",
        unitName: "B ইউনিট (বিজনেস স্টাডিজ অনুষদ ও আইবিএ)",
        examOrder: 5,
        examStartISO: "2027-01-23",
        totalSeats: "৫৬৪টি",
        examDate: "২৩ জানুয়ারি ২০২৭ (সকাল ১১:০০ – ১২:০০)",
        examCenter: "রাজশাহী, ঢাকা, চট্টগ্রাম, খুলনা ও রংপুর আঞ্চলিক কেন্দ্র",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,৩২০ টাকা",
        mandatorySubject: "বাণিজ্য ও অ-বাণিজ্য (মানবিক/বিজ্ঞান) উভয় শাখার শিক্ষার্থী আবেদনযোগ্য",
        pdfUrl: "https://admission.ru.ac.bd/",
        seats: {
          commerce: "৪৫০টি (বাণিজ্য শাখা)",
          humanities: "১১৪টি (অ-বাণিজ্য: মানবিক ও বিজ্ঞান)"
        },
        seatRatios: { commerce: 80, humanities: 20 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.00, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৮.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১০০ (শুধুমাত্র MCQ)",
          mcq: "১০০ নম্বর (৮০টি প্রশ্ন × ১.২৫)",
          written: "নেই",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "বাংলা", dist: "১০টি প্রশ্ন × ১.২৫ = ১২.৫ নম্বর" },
            { name: "ইংরেজি", dist: "২০টি প্রশ্ন × ১.২৫ = ২৫ নম্বর" },
            { name: "সাধারণ জ্ঞান / হিসাববিজ্ঞান ও ব্যবসায় নীতি", dist: "৫০টি প্রশ্ন × ১.২৫ = ৬২.৫ নম্বর" }
          ],
          pass: "ন্যূনতম পাস নম্বর ৪০"
        },
        specialCondition: "অ-বাণিজ্য (মানবিক ও বিজ্ঞান) শাখার শিক্ষার্থীদের জন্য বাংলা, ইংরেজি ও সাধারণ জ্ঞান বিষয়ে প্রশ্ন থাকবে। সেকেন্ড টাইম পরীক্ষার্থীরা সমান সুযোগ পাবে।"
      }
    ]
  },
  {
    id: "jnu",
    shortName: "JnU",
    fullName: "জগন্নাথ বিশ্ববিদ্যালয় (JnU)",
    summaryText: "B (কলা ও আইন), D (সামাজিক বিজ্ঞান) ও E (চারুকলা) ইউনিট",
    secondTime: false,
    applyOrder: 3,
    applyStartISO: "2026-11-15",
    applyEndISO: "2026-12-05",
    applyTimeline: "১৫ নভেম্বর – ৫ ডিসেম্বর ২০২৬ (সম্ভাব্য)",
    generalCircularUrl: "https://admission.jnu.ac.bd/",
    applicationInstructionUrl: "https://admission.jnu.ac.bd/",
    website: "https://admission.jnu.ac.bd/",
    centralOffice: {
      title: "ভর্তি সহায়তা কেন্দ্র (জবি)",
      phones: [
        { label: "হেল্পলাইন ১", number: "01810023500" },
        { label: "হেল্পলাইন ২", number: "01810023501" }
      ],
      email: "admission@jnu.ac.bd",
      address: "রেজিস্ট্রার দপ্তর, জগন্নাথ বিশ্ববিদ্যালয়, ঢাকা"
    },
    lastUpdated: "২৯ নভেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট (কলা ও আইন)",
        slug: "b",
        unitName: "B ইউনিট (কলা ও আইন অনুষদ)",
        examOrder: 6,
        examStartISO: "2027-01-30",
        totalSeats: "৭৮৫টি",
        examDate: "৩০ জানুয়ারি ২০২৭ (সকাল ১০:০০ ও বিকাল ৩:০০)",
        examCenter: "ঢাকা (জগন্নাথ বিশ্ববিদ্যালয় ও পার্শ্ববর্তী কেন্দ্রসমূহ)",
        negMark: "০.২৫ (MCQ ভুল উত্তরে)",
        appFee: "১,০০০ টাকা (প্রাথমিক আবেদন ১০০ টাকা)",
        mandatorySubject: "মানবিক, বিজ্ঞান ও বাণিজ্য—সব বিভাগের শিক্ষার্থী আবেদনযোগ্য",
        pdfUrl: "https://admission.jnu.ac.bd/",
        seats: {
          humanities: "৫৫০টি (মানবিক)",
          science: "১৫০টি (বিজ্ঞান)",
          commerce: "৮৫টি (বাণিজ্য)"
        },
        seatRatios: { humanities: 70, science: 19, commerce: 11 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.00, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৮.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১০০ (MCQ ২৪ + লিখিত ৪৮ + GPA ২৮)",
          mcq: "২৪ নম্বর",
          written: "৪৮ নম্বর",
          secType: "written",
          mcqRatio: 33,
          secRatio: 67,
          duration: "১ ঘণ্টা ৩০ মিনিট",
          mcqSubjects: [
            { name: "বাংলা", dist: "৮ নম্বর" },
            { name: "ইংরেজি", dist: "৮ নম্বর" },
            { name: "সাধারণ জ্ঞান", dist: "৮ নম্বর" }
          ],
          writtenSubjects: [
            { name: "বাংলা লিখিত", dist: "১৬ নম্বর" },
            { name: "ইংরেজি লিখিত", dist: "১৬ নম্বর" },
            { name: "সাধারণ জ্ঞান লিখিত", dist: "১৬ নম্বর" }
          ],
          pass: "লিখিত ও MCQ মিলিয়ে ন্যূনতম ২৮ নম্বর (৭২-এর মধ্যে)"
        },
        specialCondition: "শুধুমাত্র ২০২৬ সালের HSC উত্তীর্ণরা আবেদন করতে পারবে। SSC GPA × ২.৪ (সর্বোচ্চ ১২) এবং HSC GPA × ৩.২ (সর্বোচ্চ ১৬) মোট ২৮ নম্বর যোগ হবে।"
      },
      {
        tabLabel: "D ইউনিট (সামাজিক বিজ্ঞান)",
        slug: "d",
        unitName: "D ইউনিট (সামাজিক বিজ্ঞান অনুষদ)",
        examOrder: 7,
        examStartISO: "2027-02-13",
        totalSeats: "৫৯০টি",
        examDate: "১৩ ফেব্রুয়ারি ২০২৭ (সকাল ১০:০০ – ১১:৩০)",
        examCenter: "ঢাকা (জগন্নাথ বিশ্ববিদ্যালয় ক্যাম্পাস)",
        negMark: "০.২৫ (MCQ ভুল উত্তরে)",
        appFee: "১,০০০ টাকা",
        mandatorySubject: "সব বিভাগের শিক্ষার্থী আবেদন করতে পারবে",
        pdfUrl: "https://admission.jnu.ac.bd/",
        seats: {
          humanities: "৩৬০টি (মানবিক)",
          science: "১৪০টি (বিজ্ঞান)",
          commerce: "৯০টি (বাণিজ্য)"
        },
        seatRatios: { humanities: 61, science: 24, commerce: 15 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.00, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৮.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১০০ (MCQ ২৪ + লিখিত ৪৮ + GPA ২৮)",
          mcq: "২৪ নম্বর",
          written: "৪৮ নম্বর",
          secType: "written",
          mcqRatio: 33,
          secRatio: 67,
          duration: "১ ঘণ্টা ৩০ মিনিট",
          mcqSubjects: [
            { name: "বাংলা, ইংরেজি ও সাধারণ জ্ঞান", dist: "২৪ নম্বর" }
          ],
          writtenSubjects: [
            { name: "বাংলা, ইংরেজি ও সাধারণ জ্ঞান (লিখিত)", dist: "৪৮ নম্বর" }
          ],
          pass: "মূল পরীক্ষায় ন্যূনতম ২৮ নম্বর"
        },
        specialCondition: "ইংরেজি, অর্থনীতি ও গণযোগাযোগ ও সাংবাদিকতা বিভাগে ভর্তির ক্ষেত্রে HSC-তে ইংরেজিতে নির্দিষ্ট গ্রেড শর্ত প্রযোজ্য।"
      }
    ]
  },
  {
    id: "ju",
    shortName: "JU",
    fullName: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU)",
    summaryText: "B (সমাজবিজ্ঞান), C (কলা ও মানবিক) ও C1 (নাটক ও চারুকলা) ইউনিট",
    secondTime: true,
    applyOrder: 4,
    applyStartISO: "2026-11-20",
    applyEndISO: "2026-12-12",
    applyTimeline: "২০ নভেম্বর – ১২ ডিসেম্বর ২০২৬ (সম্ভাব্য)",
    generalCircularUrl: "https://juniv-admission.org/",
    applicationInstructionUrl: "https://juniv-admission.org/",
    website: "https://juniv-admission.org/",
    centralOffice: {
      title: "ভর্তি তথ্য কেন্দ্র (জাবি)",
      phones: [
        { label: "হেল্পলাইন ১", number: "01711303706" },
        { label: "হেল্পলাইন ২", number: "01711303707" }
      ],
      email: "admission@juniv.edu",
      address: "রেজিস্ট্রার ভবন, জাহাঙ্গীরনগর বিশ্ববিদ্যালয়, সাভার, ঢাকা"
    },
    lastUpdated: "২৬ নভেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট (সমাজবিজ্ঞান)",
        slug: "b",
        unitName: "B ইউনিট (সমাজবিজ্ঞান ও আইন অনুষদ)",
        examOrder: 8,
        examStartISO: "2027-02-15",
        totalSeats: "৩৮৬টি (ছাত্র ১৯৩ + ছাত্রী ১৯৩)",
        examDate: "১৫ ফেব্রুয়ারি ২০২৭ (একাধিক শিফটে)",
        examCenter: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস, সাভার",
        negMark: "০.২০ (প্রতি ভুল উত্তরে)",
        appFee: "৯০০ টাকা",
        mandatorySubject: "সব বিভাগের শিক্ষার্থী আবেদনযোগ্য (অর্থনীতিতে গণিত/অর্থনীতি শর্ত প্রযোজ্য)",
        pdfUrl: "https://juniv-admission.org/",
        seats: {
          humanities: "১৯৩টি (ছাত্র আসন)",
          science: "১৯৩টি (ছাত্রী আসন)"
        },
        seatRatios: { humanities: 50, science: 50 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৮.০০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০" }
        },
        marks: {
          total: "৯০ (MCQ ৮০ + GPA ১০)",
          mcq: "৮০ নম্বর (৮০টি প্রশ্ন × ১)",
          written: "নেই (GPA থেকে ১০)",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "৫৫ মিনিট (+৫ মিনিট OMR পূরণ)",
          mcqSubjects: [
            { name: "বাংলা", dist: "১০ নম্বর" },
            { name: "ইংরেজি", dist: "১৫ নম্বর" },
            { name: "গণিত", dist: "১৫ নম্বর" },
            { name: "সাধারণ জ্ঞান ও সাম্প্রতিক বিষয়াবলি", dist: "২৫ নম্বর" },
            { name: "বুদ্ধিমত্তা (IQ)", dist: "১৫ নম্বর" }
          ],
          pass: "ন্যূনতম ৩৩% (২৬.৪০ নম্বর)"
        },
        specialCondition: "জাবিতে সেকেন্ড টাইম (২০২৫ ব্যাচ) আছে এবং কোনো নম্বর কাটা হয় না। ছাত্র ও ছাত্রীদের জন্য আসন সমানভাবে (৫০%:৫০%) সংরক্ষিত।"
      },
      {
        tabLabel: "C ইউনিট (কলা ও মানবিক)",
        slug: "c",
        unitName: "C ইউনিট (কলা ও মানবিকী অনুষদ)",
        examOrder: 10,
        examStartISO: "2027-02-16",
        totalSeats: "৪৬৬টি (ছাত্র ২৩৩ + ছাত্রী ২৩৩)",
        examDate: "১৬ ফেব্রুয়ারি ২০২৭ (একাধিক শিফটে)",
        examCenter: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস, সাভার",
        negMark: "০.২০ (প্রতি ভুল উত্তরে)",
        appFee: "৯০০ টাকা",
        mandatorySubject: "সব বিভাগের শিক্ষার্থী আবেদনযোগ্য",
        pdfUrl: "https://juniv-admission.org/",
        seats: {
          humanities: "২৩৩টি (ছাত্র আসন)",
          science: "২৩৩টি (ছাত্রী আসন)"
        },
        seatRatios: { humanities: 50, science: 50 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.০০" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০" }
        },
        marks: {
          total: "৯০ (MCQ ৮০ + GPA ১০)",
          mcq: "৮০ নম্বর (৮০টি প্রশ্ন × ১)",
          written: "নেই (GPA থেকে ১০)",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "৫৫ মিনিট",
          mcqSubjects: [
            { name: "বাংলা", dist: "১৫ নম্বর" },
            { name: "ইংরেজি", dist: "১৫ নম্বর" },
            { name: "অনুষদ সংশ্লিষ্ট সাধারণ জ্ঞান ও বিষয়ভিত্তিক", dist: "৫০ নম্বর" }
          ],
          pass: "ন্যূনতম ৩৩% (২৬.৪০ নম্বর)"
        },
        specialCondition: "শিফটভিত্তিক আলাদা প্রশ্নপত্রে পরীক্ষা অনুষ্ঠিত হয় এবং প্রতিটি শিফট থেকে আলাদাভাবে মেধাতালিকা প্রকাশ করা হয়।"
      }
    ]
  },
  {
    id: "bup",
    shortName: "BUP",
    fullName: "বাংলাদেশ ইউনিভার্সিটি অব প্রফেশনালস (BUP)",
    summaryText: "FSSS, FASS, FBS ও FST অনুষদ • পরীক্ষা: ৮ ও ৯ জানুয়ারি ২০২৭",
    secondTime: true,
    applyOrder: 5,
    applyStartISO: "2026-11-10",
    applyEndISO: "2026-12-03",
    applyTimeline: "১০ নভেম্বর – ৩ ডিসেম্বর ২০২৬",
    generalCircularUrl: "https://admission.bup.edu.bd/",
    applicationInstructionUrl: "https://admission.bup.edu.bd/",
    website: "https://admission.bup.edu.bd/",
    centralOffice: {
      title: "ভর্তি হেল্পলাইন (BUP)",
      phones: [
        { label: "হেল্পলাইন ১", number: "09666790790" },
        { label: "হেল্পলাইন ২", number: "01769021536" }
      ],
      email: "admission@bup.edu.bd",
      address: "মিরপুর সেনানিবাস, ঢাকা-১২১৬"
    },
    lastUpdated: "৩ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "FSSS অনুষদ",
        slug: "Fsss",
        unitName: "Faculty of Security and Strategic Studies (FSSS)",
        examOrder: 2,
        examStartISO: "2027-01-08",
        totalSeats: "৩৫০টি",
        examDate: "৮ জানুয়ারি ২০২৭ (সকাল ১০:০০ – ১১:০০)",
        examCenter: "ঢাকা, চট্টগ্রাম, বগুড়া ও খুলনা",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০০০ টাকা",
        mandatorySubject: "সব বিভাগের শিক্ষার্থী আবেদনযোগ্য (ইংরেজি মাধ্যম কারিকুলাম)",
        pdfUrl: "https://admission.bup.edu.bd/",
        seats: {
          humanities: "৩৫০টি (সব বিভাগের জন্য উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০" },
          science: { ssc: 4.00, hsc: 4.00, total: 8.50, note: "SSC ৪.০০ + HSC ৪.০০ = মোট ৮.৫০" },
          commerce: { ssc: 3.75, hsc: 3.75, total: 8.00, note: "SSC ৩.৭৫ + HSC ৩.৭৫ = মোট ৮.০০" }
        },
        marks: {
          total: "১০০ (MCQ ৭০ + ভাইভা ২০ + GPA ১০)",
          mcq: "৭০ নম্বর (ইংরেজি ভার্সন প্রশ্ন)",
          written: "ভাইভা ২০ নম্বর",
          secType: "practical",
          mcqRatio: 78,
          secRatio: 22,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "English", dist: "৩০ নম্বর" },
            { name: "General Knowledge", dist: "৩০ নম্বর" },
            { name: "Bangla (IR/Mass Com সংশ্লিষ্ট)", dist: "১০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "Viva-Voce (মৌখিক পরীক্ষা)", dist: "২০ নম্বর" }
          ],
          pass: "MCQ-তে উত্তীর্ণদের ভাইভার জন্য ডাকা হবে"
        },
        specialCondition: "BUP-তে সম্পূর্ণ প্রশ্নপত্র ইংরেজি ভার্সনে হয়। ২০২৫ ও ২০২৬ সালের HSC উত্তীর্ণরা আবেদন করতে পারবে।"
      },
      {
        tabLabel: "FASS অনুষদ",
        slug: "Fass",
        unitName: "Faculty of Arts and Social Sciences (FASS)",
        examOrder: 3,
        examStartISO: "2027-01-08",
        totalSeats: "৩৫০টি",
        examDate: "৮ জানুয়ারি ২০২৭ (বিকাল ৩:০০ – ৪:০০)",
        examCenter: "ঢাকা, চট্টগ্রাম, বগুড়া ও খুলনা",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০০০ টাকা",
        mandatorySubject: "সব বিভাগের শিক্ষার্থী আবেদনযোগ্য",
        pdfUrl: "https://admission.bup.edu.bd/",
        seats: {
          humanities: "৩৫০টি (সব বিভাগের জন্য উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০" },
          science: { ssc: 4.00, hsc: 4.00, total: 8.50, note: "SSC ৪.০০ + HSC ৪.০০ = মোট ৮.৫০" },
          commerce: { ssc: 3.75, hsc: 3.75, total: 8.00, note: "SSC ৩.৭৫ + HSC ৩.৭৫ = মোট ৮.০০" }
        },
        marks: {
          total: "১০০ (MCQ ৭০ + ভাইভা ২০ + GPA ১০)",
          mcq: "৭০ নম্বর (ইংরেজি ভার্সন প্রশ্ন)",
          written: "ভাইভা ২০ নম্বর",
          secType: "practical",
          mcqRatio: 78,
          secRatio: 22,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "English", dist: "৩০ নম্বর" },
            { name: "General Knowledge", dist: "৩০ নম্বর" },
            { name: "Basic Mathematics / Analytical", dist: "১০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "Viva-Voce (মৌখিক পরীক্ষা)", dist: "২০ নম্বর" }
          ],
          pass: "প্রতিটি সেকশনে আলাদা পাস নম্বর প্রযোজ্য"
        },
        specialCondition: "ইংরেজি, অর্থনীতি, সমাজবিজ্ঞান, ডেভেলপমেন্ট স্টাডিজ ও পাবলিক অ্যাডমিনিস্ট্রেশন বিষয়ে পড়ার সুযোগ রয়েছে।"
      }
    ]
  },
  {
    id: "cu",
    shortName: "CU",
    fullName: "চট্টগ্রাম বিশ্ববিদ্যালয় (CU)",
    summaryText: "বি, বি১, বি২, সি, ডি ও ডি১ ইউনিট • আবেদন: ১০ ডিসে – ১০ জানু",
    secondTime: true,
    applyOrder: 6,
    applyStartISO: "2026-12-10",
    applyEndISO: "2027-01-10",
    applyTimeline: "১০ ডিসেম্বর ২০২৬ – ১০ জানুয়ারি ২০২৭ (ফি: ১২ জানুয়ারি পর্যন্ত)",
    generalCircularUrl: "https://admission.cu.ac.bd/admission-circular",
    applicationInstructionUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
    website: "https://admission.cu.ac.bd/",
    centralOffice: {
      title: "ভর্তি তথ্য কেন্দ্র / হেল্পলাইন (চবি)",
      phones: [
        { label: "হেল্পলাইন ১", number: "01555555140" },
        { label: "হেল্পলাইন ২", number: "01555555141" },
        { label: "হেল্পলাইন ৩", number: "01556570077" }
      ],
      email: "admission@cu.ac.bd",
      address: "রেজিস্ট্রার ভবন, চট্টগ্রাম বিশ্ববিদ্যালয় (সকাল ৯টা – সন্ধ্যা ৭টা)"
    },
    lastUpdated: "৯ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট",
        slug: "b",
        unitName: "B ইউনিট (কলা ও মানববিদ্যা অনুষদ)",
        examOrder: 13,
        examStartISO: "2027-02-05",
        totalSeats: "৬৯০টি (সাধারণ)",
        examDate: "৫ ফেব্রুয়ারি ২০২৭ (সকাল ১০:৩০)",
        examCenter: "চট্টগ্রাম, ঢাকা ও রাজশাহী",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "কলা ও মানববিদ্যা অনুষদের ৯টি বিষয় (বাংলা, ইংরেজি, ইতিহাস, দর্শন, ইসলামের ইতিহাস, ভাষাবিজ্ঞান ইত্যাদি)",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "B / B1 / B2 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন", number: "01555555136" }
          ]
        },
        seats: {
          humanities: "৬৯০টি (সব বিভাগ উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 2.50, total: 6.50, note: "SSC ৩.০০ + HSC ২.৫০ = মোট ৬.৫০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১২০ (MCQ ১০০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "নেই (GPA থেকে ২০)",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "বাংলা / ঐচ্ছিক ইংরেজি", dist: "প্রসপেক্টাস অনুযায়ী" },
            { name: "ইংরেজি", dist: "প্রসপেক্টাস অনুযায়ী" },
            { name: "সাধারণ জ্ঞান", dist: "প্রসপেক্টাস অনুযায়ী" }
          ],
          pass: "MCQ অংশে ন্যূনতম পাস নম্বর ৪০"
        },
        specialCondition: "SSC ২০২৩/২০২৪ এবং HSC ২০২৫/২০২৬ ব্যাচ আবেদন করতে পারবে। অনিয়মিত/সেকেন্ড টাইম পরীক্ষার্থীদের ক্ষেত্রে মেধাস্কোর থেকে ৩ নম্বর কর্তন করা হবে। GCE সমতা নিরূপণ: ১০ ডিসে – ৫ জানু (ফি ১,০১০ টাকা)।",
        disclaimer: "বিভাগভিত্তিক আসন সংখ্যা ও বিষয়ভিত্তিক MCQ নম্বর বণ্টন মূল প্রসপেক্টাস PDF যাচাই সাপেক্ষে চূড়ান্ত হবে।"
      },
      {
        tabLabel: "B1 উপ-ইউনিট",
        slug: "b1",
        unitName: "B1 উপ-ইউনিট (চারুকলা, নাট্যকলা ও সংগীত)",
        examOrder: 11,
        examStartISO: "2027-02-03",
        totalSeats: "১৪০টি (সাধারণ)",
        examDate: "৩ ফেব্রুয়ারি ২০২৭ (সকাল ১০:৩০)",
        examCenter: "শুধুমাত্র চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "নাট্যকলা, চারুকলা ইনস্টিটিউট ও সংগীত বিভাগ",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "B / B1 / B2 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন", number: "01555555136" }
          ]
        },
        seats: {
          humanities: "১৪০টি (সব বিভাগ উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 2.50, total: 6.50, note: "SSC ৩.০০ + HSC ২.৫০ = মোট ৬.৫০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১৪০ (MCQ ১০০ + ব্যবহারিক ২০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "ব্যবহারিক ২০ নম্বর",
          secType: "practical",
          mcqRatio: 83,
          secRatio: 17,
          duration: "১ ঘণ্টা (MCQ)",
          mcqSubjects: [
            { name: "MCQ পরীক্ষা (সাধারণ)", dist: "১০০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "ব্যবহারিক পরীক্ষা (পাস নম্বর ৮)", dist: "২০ নম্বর" }
          ],
          pass: "MCQ অংশে পাস ৪০ এবং ব্যবহারিক পরীক্ষায় ন্যূনতম পাস নম্বর ৮"
        },
        specialCondition: "B1 উপ-ইউনিটের পরীক্ষা শুধুমাত্র চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাসে অনুষ্ঠিত হবে। ব্যবহারিক পরীক্ষার জন্য নির্ধারিত পে-অর্ডার/ব্যাংক ড্রাফটের নির্দেশনা অনুসরণ করতে হবে। সেকেন্ড টাইমে ৩ নম্বর কাটা যাবে।"
      },
      {
        tabLabel: "B2 উপ-ইউনিট",
        slug: "b2",
        unitName: "B2 উপ-ইউনিট (আরবি, ইসলামিক স্টাডিজ ও পালি)",
        examOrder: 12,
        examStartISO: "2027-02-04",
        totalSeats: "২৭০টি (সাধারণ)",
        examDate: "৪ ফেব্রুয়ারি ২০২৭ (সকাল ১০:৩০)",
        examCenter: "শুধুমাত্র চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "আরবি, ইসলামিক স্টাডিজ ও পালি বিভাগ",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "B / B1 / B2 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন", number: "01555555136" }
          ]
        },
        seats: {
          humanities: "২৭০টি (সব বিভাগ উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 2.50, total: 6.50, note: "SSC ৩.০০ + HSC ২.৫০ = মোট ৬.৫০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১২০ (MCQ ১০০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "নেই (GPA থেকে ২০)",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "বাংলা, ইংরেজি ও সংশ্লিষ্ট বিষয়ভিত্তিক MCQ", dist: "১০০ নম্বর" }
          ],
          pass: "MCQ অংশে ন্যূনতম পাস নম্বর ৪০"
        },
        specialCondition: "B2 উপ-ইউনিটের পরীক্ষা শুধুমাত্র চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাসে অনুষ্ঠিত হবে। SSC ২০২৩/২০২৪ এবং HSC ২০২৫/২০২৬ ব্যাচ আবেদনযোগ্য (সেকেন্ড টাইমে ৩ নম্বর কাটা যাবে)।"
      },
      {
        tabLabel: "C ইউনিট",
        slug: "c",
        unitName: "C ইউনিট (ব্যবসায় প্রশাসন অনুষদ - BBA)",
        examOrder: 9,
        examStartISO: "2027-01-29",
        totalSeats: "৫৪০টি (সাধারণ)",
        examDate: "২৯ জানুয়ারি ২০২৭ (সকাল ১০:৩০)",
        examCenter: "চট্টগ্রাম, ঢাকা ও রাজশাহী",
        negMark: "০.২৫ (২ নম্বরের প্রশ্নে ০.৫০ কর্তন)",
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "ব্যবসায় প্রশাসন অনুষদের অধীন বিবিএ (BBA) প্রোগ্রাম",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "C ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন", number: "01555555137" }
          ]
        },
        seats: {
          humanities: "৫৪০টি (বাণিজ্য, মানবিক ও বিজ্ঞান)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.00, total: 6.50, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৬.৫০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 6.50, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৬.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১২০ (MCQ ১০০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "নেই (GPA থেকে ২০)",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "ইংরেজি, বিশ্লেষণ দক্ষতা ও সমস্যা সমাধান (বিভাগ অনুযায়ী)", dist: "১০০ নম্বর" }
          ],
          pass: "MCQ অংশে ন্যূনতম পাস নম্বর ৪০"
        },
        specialCondition: "C ইউনিটে ২ নম্বরের প্রশ্নের ভুল উত্তরে ০.৫০ নম্বর এবং ১ নম্বরের প্রশ্নে ০.২৫ নম্বর কাটা যাবে। অনিয়মিত/সেকেন্ড টাইম পরীক্ষার্থীদের ক্ষেত্রে ৩ নম্বর কর্তন করা হবে।",
        disclaimer: "বিভাগভিত্তিক আসন বণ্টন ও বিষয়ভিত্তিক MCQ নম্বর বণ্টন মূল প্রসপেক্টাস PDF যাচাই সাপেক্ষে চূড়ান্ত হবে।"
      },
      {
        tabLabel: "D ইউনিট",
        slug: "d",
        unitName: "D ইউনিট (সমাজবিজ্ঞান, আইন ও শিক্ষা অনুষদ)",
        examOrder: 14,
        examStartISO: "2027-02-06",
        totalSeats: "৮৭২টি (সাধারণ)",
        examDate: "৬ ফেব্রুয়ারি ২০২৭ (সকাল ১০:৩০)",
        examCenter: "চট্টগ্রাম, ঢাকা ও রাজশাহী",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "সমাজবিজ্ঞান অনুষদ, আইন অনুষদ, শিক্ষা অনুষদ, ভূগোল ও পরিবেশবিদ্যা এবং মনোবিজ্ঞান",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "D / D1 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন ১", number: "01555555138" },
            { label: "হেল্পলাইন ২", number: "01555555139" }
          ]
        },
        seats: {
          humanities: "৮৭২টি (সব বিভাগ উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "SSC ৩.৫০ + HSC ৩.০০ = মোট ৭.০০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১২০ (MCQ ১০০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "নেই (GPA থেকে ২০)",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "বাংলা, ইংরেজি, বিশ্লেষণ দক্ষতা ও সাধারণ জ্ঞান/গণিত/অর্থনীতি", dist: "১০০ নম্বর" }
          ],
          pass: "MCQ অংশে ন্যূনতম পাস নম্বর ৪০"
        },
        specialCondition: "সব বিভাগের শিক্ষার্থীরা আবেদন করতে পারবে। তবে ভূগোল ও পরিবেশবিদ্যা এবং মনোবিজ্ঞান বিভাগের জন্য নির্দিষ্ট শাখাগত শর্ত প্রযোজ্য। সেকেন্ড টাইম পরীক্ষার্থীদের ক্ষেত্রে ৩ নম্বর কাটা যাবে।"
      },
      {
        tabLabel: "D1 উপ-ইউনিট",
        slug: "d1",
        unitName: "D1 উপ-ইউনিট (ফিজিক্যাল এডুকেশন অ্যান্ড স্পোর্টস সায়েন্স)",
        examOrder: 15,
        examStartISO: "2027-02-08",
        totalSeats: "৪০টি (সাধারণ)",
        examDate: "৮ ফেব্রুয়ারি ২০২৭ (সকাল ১০:৩০)",
        examCenter: "শুধুমাত্র চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "ফিজিক্যাল এডুকেশন অ্যান্ড স্পোর্টস সায়েন্স বিভাগ",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "D / D1 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন ১", number: "01555555138" },
            { label: "হেল্পলাইন ২", number: "01555555139" }
          ]
        },
        seats: {
          humanities: "৪০টি (সব বিভাগ উন্মুক্ত)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 2.50, hsc: 2.00, total: 5.50, note: "SSC ২.৫০ + HSC ২.০০ = মোট ৫.৫০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 2.50, hsc: 2.00, total: 5.50, note: "SSC ২.৫০ + HSC ২.০০ = মোট ৫.৫০ (৪র্থ বিষয়সহ)" },
          commerce: { ssc: 2.50, hsc: 2.00, total: 5.50, note: "SSC ২.৫০ + HSC ২.০০ = মোট ৫.৫০ (৪র্থ বিষয়সহ)" }
        },
        marks: {
          total: "১৭০ (MCQ ১০০ + ফিল্ড টেস্ট ৩০ + সনদ ২০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "ফিল্ড টেস্ট ৩০ + সনদ ২০",
          secType: "practical",
          mcqRatio: 67,
          secRatio: 33,
          duration: "১ ঘণ্টা (MCQ)",
          mcqSubjects: [
            { name: "MCQ পরীক্ষা (পাস নম্বর ৩৫)", dist: "১০০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "ফিল্ড টেস্ট (ব্যবহারিক)", dist: "৩০ নম্বর" },
            { name: "খেলাধুলার সনদ মূল্যায়ন", dist: "২০ নম্বর" }
          ],
          pass: "MCQ অংশে ন্যূনতম পাস নম্বর ৩৫"
        },
        specialCondition: "D1 উপ-ইউনিটের পরীক্ষা শুধুমাত্র চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাসে অনুষ্ঠিত হবে। ব্যবহারিক পরীক্ষার জন্য নির্ধারিত পে-অর্ডার/ব্যাংক ড্রাফটের নির্দেশনা অনুসরণ করতে হবে।"
      }
    ]
  },
  {
    id: "ku",
    shortName: "KU",
    fullName: "খুলনা বিশ্ববিদ্যালয় (KU)",
    summaryText: "C স্কুল (কলা ও মানবিক, সামাজিক বিজ্ঞান, আইন, শিক্ষা ও চারুকলা) • পরীক্ষা: ৫ ফেব্রুয়ারি ২০২৭",
    secondTime: true,
    applyOrder: 7,
    appStatus: "upcoming",
    applyNote: "আবেদন সময়সূচি শীঘ্রই প্রকাশিত হবে",
    applyTimeline: "বিস্তারিত আবেদন সময়সূচি শীঘ্রই প্রকাশিত হবে (পরীক্ষা: ৪ ও ৫ ফেব্রুয়ারি ২০২৭)",
    generalCircularUrl: "https://ku.ac.bd/news-details/2884",
    applicationInstructionUrl: "https://admission.ku.ac.bd/",
    website: "https://admission.ku.ac.bd/",
    centralOffice: {
      title: "রেজিস্ট্রার অফিস / ভর্তি তথ্য (খুবি)",
      phones: [
        { label: "অফিস ফোন", number: "02-477734140" },
        { label: "PABX এক্সটেনশন", number: "5004" }
      ],
      email: "office@registrar.ku.ac.bd",
      address: "খুলনা বিশ্ববিদ্যালয়, খুলনা-৯২০৮, বাংলাদেশ"
    },
    lastUpdated: "৯ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "C ইউনিট (মানবিক, সামাজিক বিজ্ঞান ও আইন)",
        slug: "c",
        unitName: "C ইউনিট (কলা ও মানবিক, সামাজিক বিজ্ঞান, আইন, শিক্ষা ও চারুকলা স্কুল)",
        examOrder: 13,
        examStartISO: "2027-02-05",
        totalSeats: "চূড়ান্ত বিজ্ঞপ্তিতে প্রকাশিত হবে",
        examDate: "৫ ফেব্রুয়ারি ২০২৭ (সর্বশেষ পুনর্নির্ধারিত তারিখ)",
        examCenter: "খুলনা বিশ্ববিদ্যালয় (বিস্তারিত কেন্দ্র শীঘ্রই)",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে - সম্ভাব্য)",
        appFee: "চূড়ান্ত বিজ্ঞপ্তিতে প্রকাশিত হবে",
        mandatorySubject: "English, Bangla, History & Civilization, Economics, Sociology, Development Studies, Mass Com & Journalism, Law, Education, Drawing & Painting, Printmaking, Sculpture",
        pdfUrl: "https://ku.ac.bd/news-details/2884",
        seats: {
          humanities: "১২টি ডিসিপ্লিন (বিভাগভিত্তিক আসন চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 7.00, note: "বিগত সেশনের তথ্য অনুযায়ী (চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে)" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "বিগত সেশনের তথ্য অনুযায়ী (চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে)" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.00, note: "বিগত সেশনের তথ্য অনুযায়ী (চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে)" }
        },
        marks: {
          total: "১০০ (MCQ ৬০ + লিখিত ৪০)",
          mcq: "৬০ নম্বর",
          written: "৪০ নম্বর",
          secType: "written",
          mcqRatio: 60,
          secRatio: 40,
          duration: "১ ঘণ্টা ৩০ মিনিট",
          mcqSubjects: [
            { name: "বাংলা", dist: "১৫ নম্বর" },
            { name: "ইংরেজি", dist: "২০ নম্বর" },
            { name: "সাধারণ জ্ঞান ও মানসিক দক্ষতা", dist: "২৫ নম্বর" }
          ],
          writtenSubjects: [
            { name: "বাংলা ও ইংরেজি লিখিত", dist: "৪০ নম্বর" }
          ],
          pass: "MCQ অংশে ন্যূনতম ২৪ ও লিখিত অংশে ন্যূনতম ১৬ নম্বর"
        },
        specialCondition: "১০ নভেম্বর ২০২৬-এর বিজ্ঞপ্তি অনুযায়ী A ও B ইউনিটের পরীক্ষা ৪ ফেব্রুয়ারি এবং C ও D ইউনিটের পরীক্ষা ৫ ফেব্রুয়ারি ২০২৭ নির্ধারণ করা হয়েছে।",
        disclaimer: "খুলনা বিশ্ববিদ্যালয়ের চূড়ান্ত আবেদন তারিখ, ফি, GPA ও আসনসংখ্যা এখনো বিস্তারিত বিজ্ঞপ্তিতে প্রকাশিত হয়নি; উপরের জিপিএ ও মান বণ্টন পূর্ববর্তী সেশনের রেফারেন্স অনুযায়ী দেওয়া হয়েছে।"
      },
      {
        tabLabel: "D ইউনিট (ব্যবসায় প্রশাসন)",
        slug: "d",
        unitName: "D ইউনিট (ব্যবস্থাপনা ও ব্যবসায় প্রশাসন স্কুল)",
        examOrder: 14,
        examStartISO: "2027-02-05",
        totalSeats: "চূড়ান্ত বিজ্ঞপ্তিতে প্রকাশিত হবে",
        examDate: "৫ ফেব্রুয়ারি ২০২৭ (সর্বশেষ পুনর্নির্ধারিত তারিখ)",
        examCenter: "খুলনা বিশ্ববিদ্যালয় (বিস্তারিত কেন্দ্র শীঘ্রই)",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে - সম্ভাব্য)",
        appFee: "চূড়ান্ত বিজ্ঞপ্তিতে প্রকাশিত হবে",
        mandatorySubject: "Business Administration এবং Human Resource Management ডিসিপ্লিন",
        pdfUrl: "https://ku.ac.bd/news-details/2884",
        seats: {
          commerce: "২টি ডিসিপ্লিন: Business Administration ও HRM (আসন চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে)"
        },
        seatRatios: { commerce: 100 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 7.00, note: "চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.00, note: "চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে" }
        },
        marks: {
          total: "১০০ (MCQ ও লিখিত)",
          mcq: "৬০ নম্বর",
          written: "৪০ নম্বর",
          secType: "written",
          mcqRatio: 60,
          secRatio: 40,
          duration: "১ ঘণ্টা ৩০ মিনিট",
          mcqSubjects: [
            { name: "ইংরেজি, বিশ্লেষণ দক্ষতা ও ব্যবসায় শিক্ষা/সাধারণ জ্ঞান", dist: "৬০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "লিখিত অংশ", dist: "৪০ নম্বর" }
          ],
          pass: "চূড়ান্ত বিজ্ঞপ্তি অনুযায়ী প্রযোজ্য"
        },
        specialCondition: "১০ নভেম্বর ২০২৬-এর বিজ্ঞপ্তি অনুযায়ী D ইউনিটের ভর্তি পরীক্ষা ৫ ফেব্রুয়ারি ২০২৭ অনুষ্ঠিত হবে।",
        disclaimer: "আবেদন তারিখ, ফি, GPA ও আসনসংখ্যা সংক্রান্ত বিস্তারিত বিজ্ঞপ্তি প্রকাশিত হলে তথ্য হালনাগাদ করা হবে।"
      }
    ]
  },
  {
    id: "cou",
    shortName: "CoU",
    fullName: "কুমিল্লা বিশ্ববিদ্যালয় (CoU)",
    summaryText: "B ইউনিট (কলা ও মানবিক, সামাজিক বিজ্ঞান ও আইন) • আবেদন এখনো শুরু হয়নি",
    secondTime: true,
    applyOrder: 8,
    appStatus: "upcoming",
    applyNote: "আবেদন এখনো শুরু হয়নি",
    applyTimeline: "আবেদন এখনো শুরু হয়নি (চূড়ান্ত বিজ্ঞপ্তি প্রকাশিত হলে তারিখ যুক্ত হবে)",
    generalCircularUrl: "https://cou.ac.bd/",
    applicationInstructionUrl: "https://cou.ac.bd/",
    website: "https://cou.ac.bd/",
    centralOffice: {
      title: "ভর্তি তথ্য কেন্দ্র (কুবি)",
      phones: [
        { label: "হেল্পলাইন", number: "01557330381" }
      ],
      email: "registrar@cou.ac.bd",
      address: "কোটবাড়ি, কুমিল্লা-৩৫০৬"
    },
    lastUpdated: "৯ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট (মানবিক ও আইন)",
        slug: "b",
        unitName: "B ইউনিট (কলা ও মানবিক, সামাজিক বিজ্ঞান ও আইন অনুষদ)",
        examOrder: 17,
        totalSeats: "৪৪০টি (পূর্ববর্তী সেশন অনুযায়ী)",
        examDate: "চূড়ান্ত বিজ্ঞপ্তিতে প্রকাশিত হবে",
        examCenter: "কুমিল্লা বিশ্ববিদ্যালয় ও নির্ধারিত কেন্দ্রসমূহ",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "চূড়ান্ত বিজ্ঞপ্তি অনুযায়ী",
        mandatorySubject: "সব বিভাগের শিক্ষার্থী আবেদনযোগ্য",
        pdfUrl: "https://cou.ac.bd/",
        seats: {
          humanities: "৪৪০টি (সব বিভাগ উন্মুক্ত — চূড়ান্ত বিজ্ঞপ্তি সাপেক্ষে)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৬.৫০ (পূর্ববর্তী সেশন অনুযায়ী)" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "SSC ৩.৫০ + HSC ৩.৫০ = মোট ৭.৫০ (পূর্ববর্তী সেশন অনুযায়ী)" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.00, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৭.০০ (পূর্ববর্তী সেশন অনুযায়ী)" }
        },
        marks: {
          total: "১০০ (শুধুমাত্র MCQ)",
          mcq: "১০০ নম্বর (১০০টি প্রশ্ন × ১)",
          written: "নেই",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "বাংলা", dist: "২৫ নম্বর" },
            { name: "ইংরেজি", dist: "২৫ নম্বর" },
            { name: "সাধারণ জ্ঞান (বাংলাদেশ ও আন্তর্জাতিক)", dist: "৫০ নম্বর" }
          ],
          pass: "ন্যূনতম পাস নম্বর ৪০"
        },
        specialCondition: "কুমিল্লা বিশ্ববিদ্যালয়ের ২০২৬-২৭ সেশনের আবেদন এখনো শুরু হয়নি। সেকেন্ড টাইম পরীক্ষার্থীরা আবেদন করতে পারবে এবং জিপিএ থেকে কোনো নম্বর যোগ হয় না।",
        disclaimer: "কুমিল্লা বিশ্ববিদ্যালয়ের ২০২৬-২৭ শিক্ষাবর্ষের অফিশিয়াল ভর্তি বিজ্ঞপ্তি প্রকাশিত হলে আবেদন ও পরীক্ষার চূড়ান্ত তারিখ হালনাগাদ করা হবে।"
      }
    ]
  },
  {
    id: "gst",
    shortName: "GST",
    fullName: "জিএসটি গুচ্ছ বিশ্ববিদ্যালয় (GST)",
    summaryText: "২০টি সাধারণ ও বিজ্ঞান প্রযুক্তি বিশ্ববিদ্যালয় • B (মানবিক) ইউনিট",
    secondTime: true,
    applyOrder: 9,
    applyStartISO: "2026-12-15",
    applyEndISO: "2027-01-05",
    applyTimeline: "১৫ ডিসেম্বর ২০২৬ – ৫ জানুয়ারি ২০২৭ (সম্ভাব্য)",
    generalCircularUrl: "https://gstadmission.ac.bd/",
    applicationInstructionUrl: "https://gstadmission.ac.bd/",
    website: "https://gstadmission.ac.bd/",
    centralOffice: {
      title: "জিএসটি গুচ্ছ কেন্দ্রীয় হেল্পলাইন",
      phones: [
        { label: "হেল্পলাইন ১", number: "09613820800" },
        { label: "হেল্পলাইন ২", number: "01700000000" }
      ],
      email: "help@gstadmission.ac.bd",
      address: "গুচ্ছ ভর্তি পরীক্ষা আয়োজক কমিটি"
    },
    quotas: [
      { name: "মুক্তিযোদ্ধা কোটা (সন্তান)", value: "৫%" },
      { name: "ক্ষুদ্র নৃ-গোষ্ঠী কোটা", value: "বিশ্ববিদ্যালয় অনুযায়ী" },
      { name: "প্রতিবন্ধী ও পোষ্য কোটা", value: "বিশ্ববিদ্যালয় অনুযায়ী" }
    ],
    lastUpdated: "২৬ নভেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট (মানবিক)",
        slug: "b",
        unitName: "B ইউনিট (মানবিক শাখা — ২০টি গুচ্ছ বিশ্ববিদ্যালয়)",
        examOrder: 18,
        examStartISO: "2027-02-27",
        totalSeats: "প্রায় ৪,৫০০+ আসন (২০টি বিশ্ববিদ্যালয়ে)",
        examDate: "২৭ ফেব্রুয়ারি ২০২৭ (বেলা ১১:০০ – ১২:০০)",
        examCenter: "গুচ্ছভুক্ত ২০টি বিশ্ববিদ্যালয় কেন্দ্র",
        negMark: "০.২৫ (প্রতি ভুল উত্তরে)",
        appFee: "১,৫০০ টাকা",
        mandatorySubject: "মানবিক শাখার শিক্ষার্থী (বিজ্ঞান ও বাণিজ্য শাখার শিক্ষার্থীরা স্ব স্ব ইউনিটে পরীক্ষা দিয়ে বিভাগ পরিবর্তন করতে পারবে)",
        pdfUrl: "https://gstadmission.ac.bd/",
        seats: {
          humanities: "৪,৫০০+ আসন (২০টি বিশ্ববিদ্যালয়ের কলা, সমাজবিজ্ঞান ও আইন অনুষদ)"
        },
        seatRatios: { humanities: 100 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.00, note: "SSC ৩.০০ + HSC ৩.০০ = মোট ৬.০০ (৪র্থ বিষয়সহ)" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "বিজ্ঞান শাখা (A ইউনিটে পরীক্ষা দিয়ে বিভাগ পরিবর্তনযোগ্য)" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "বাণিজ্য শাখা (C ইউনিটে পরীক্ষা দিয়ে বিভাগ পরিবর্তনযোগ্য)" }
        },
        marks: {
          total: "১০০ (শুধুমাত্র MCQ — কোনো GPA নম্বর যোগ হয় না)",
          mcq: "১০০ নম্বর (১০০টি প্রশ্ন × ১)",
          written: "নেই",
          secType: "none",
          mcqRatio: 100,
          secRatio: 0,
          duration: "১ ঘণ্টা",
          mcqSubjects: [
            { name: "বাংলা", dist: "৩৫টি প্রশ্ন × ১ = ৩৫ নম্বর" },
            { name: "ইংরেজি", dist: "৩৫টি প্রশ্ন × ১ = ৩৫ নম্বর" },
            { name: "সাধারণ জ্ঞান (বাংলাদেশ ও আন্তর্জাতিক)", dist: "৩০টি প্রশ্ন × ১ = ৩০ নম্বর" }
          ],
          pass: "ন্যূনতম পাস নম্বর ৩০ (৩০-এর নিচে পেলে অকৃতকার্য বলে গণ্য হবে)"
        },
        specialCondition: "২০২৫ ও ২০২৬ সালের HSC উত্তীর্ণরা আবেদন করতে পারবে (সেকেন্ড টাইম আছে)। ন্যূনতম ৩০ নম্বর না পেলে গুচ্ছভুক্ত কোনো বিশ্ববিদ্যালয়ে ভর্তির জন্য আবেদন করা যাবে না।"
      }
    ]
  }
];
