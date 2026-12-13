/* Attractive Promo Buttons Data (No "বিজ্ঞাপন" Tag) */
const promoButtonsData = [
  {
    id: "panacea-supplement",
    icon: "📘",
    subText: "বাংলা, ইংরেজি ও সাধারণ জ্ঞানের পূর্ণাঙ্গ সহায়িকা",
    title: "প্রস্তুতিকে আরও সমৃদ্ধ করতে সংগ্রহ করো প্যানাসিয়া সাপ্লিমেন্ট।",
    ctaText: "সংগ্রহ করো",
    url: "https://www.panaceapubs.com/product_details/supplement-banglaenglishgk",
    themeClass: "promo-theme-teal",
    showOnHome: true,
    showOnAllDetails: true
  },
  {
    id: "exclusive-model-test",
    icon: "📝",
    subText: "নিখুঁত অনুশীলন ও সময় ব্যবস্থাপনার সেরা মাধ্যম",
    title: "৭০টি Exclusive Model Test-এ যাচাই করো নিজের প্রস্তুতি।",
    ctaText: "সংগ্রহ করো",
    url: "https://www.panaceapubs.com/product_details/model-test-b-unit-human-panacea",
    themeClass: "promo-theme-blue",
    showOnHome: true,
    showOnAllDetails: true
  },
  {
    id: "next-choice-qbank",
    icon: "📚",
    subText: "এক বইয়ে সব বিশ্ববিদ্যালয়ের প্রশ্ন, বিশ্লেষণ ও নির্ভুল সমাধান।",
    title: "সংগ্রহ করো 'Next Choice প্রশ্নব্যাংক'",
    ctaText: "বইটি দেখো",
    url: "https://www.panaceapubs.com/product_details/nextchoice-qbank",
    themeClass: "promo-theme-amber",
    showOnHome: true,
    showOnAllDetails: true,
    excludeUnis: ["du"]
  },
  {
    id: "gst-panacea",
    icon: "🎯",
    subText: "গুচ্ছ (GST) ভর্তি প্রস্তুতির বিশেষ স্পেশাল গাইডলাইন",
    title: "গুচ্ছভুক্ত বিশ্ববিদ্যালয়ে একটি আসন নিশ্চিত করতে সংগ্রহ করো 'গুচ্ছ প্যানাসিয়া'",
    ctaText: "সংগ্রহ করো",
    url: "https://www.panaceapubs.com/product_details/gst-panacea",
    themeClass: "promo-theme-purple",
    showOnHome: false,
    showOnAllDetails: false,
    onlyUni: "gst"
  }
];

const DISCLAIMER_25_26 = "২০২৬–২৭ শিক্ষাবর্ষের ডাটা প্রকাশিত না হওয়ায় ২০২৫–২৬ সেশনের ডাটা দিয়ে তথ্য সাজানো হয়েছে। সংশ্লিষ্ট ইউনিটের নোটিশ প্রকাশিত হলে আমরা আপডেট করে দেব।";

/* Site Version & Update Log Data */
const siteUpdates = [
  {
    version: "v2.3",
    timestamp: "2026-12-13T22:30:00+06:00",
    changes: [
      { uni: "KU", text: "খুলনা বিশ্ববিদ্যালয়ের ২০২৬–২৭ সেশনের আবেদন চলমান (১০ ডিসে – ১০ জানু), C ইউনিটে ৪১৫টি আসন ও D ইউনিটে ৮৭টি আসন এবং ৪–৫ ফেব্রুয়ারি ২০২৭ পরীক্ষার চূড়ান্ত তথ্য যুক্ত করা হয়েছে।" },
      { uni: "GST", text: "জিএসটি গুচ্ছের (২৪ বিশ্ববিদ্যালয়) ২০২৬–২৭ আবেদন চলমান (৯ ডিসে – ১০ জানু), ফি ১,৫০০ টাকা এবং ১৯–২১ মার্চ ২০২৭ পরীক্ষার সময়সূচি আপডেট করা হয়েছে।" },
      { uni: "BUP", text: "বিইউপি-এর আবেদন চলমান (১ ডিসে – ৫ জানু) স্ট্যাটাস এবং ১১ জানুয়ারি প্রবেশপত্র ডাউনলোডের তথ্য হালনাগাদ করা হয়েছে।" },
      { uni: "CoU", text: "কুমিল্লা বিশ্ববিদ্যালয়ের আবেদনের নতুন সময়সূচি (১৫ ডিসে – ৩১ ডিসে ২০২৬) এবং ৫–৭ ফেব্রুয়ারি ২০২৭ পরীক্ষার তারিখ যুক্ত করা হয়েছে।" }
    ]
  },
  {
    version: "v2.2",
    timestamp: "2026-12-10T14:55:00+06:00",
    changes: [
      { uni: "CU", text: "চট্টগ্রাম বিশ্ববিদ্যালয়ের ২০২৬–২৭ সেশনের চূড়ান্ত আবেদন সময়সূচি (১০ ডিসেম্বর – ১০ জানুয়ারি), ফি (১,০০০ টাকা), ইউনিটভিত্তিক পরীক্ষার তারিখ (২৯ জানুয়ারি – ৮ ফেব্রুয়ারি), জিপিএ শর্ত, হেল্পলাইন এবং অফিশিয়াল সার্কুলার ও প্রসপেক্টাস লিংক আপডেট করা হয়েছে।" }
    ]
  },
  {
    version: "v2.1",
    timestamp: "2026-11-25T20:40:00+06:00",
    changes: [
      { uni: "DU", text: "ঢাকা বিশ্ববিদ্যালয়ের অনলাইনে আবেদনের সময়সীমা ০৩ দিন বৃদ্ধি করে আগামী শনিবার, ২৮ নভেম্বর ২০২৬, রাত ১২:০০টা পর্যন্ত নির্ধারণ করা হয়েছে (পরীক্ষাসহ অন্যান্য সময়সূচি অপরিবর্তিত রয়েছে)।" },
      { uni: "ALL", text: "‘বিভিন্ন বিশ্ববিদ্যালয়ের প্রস্তুতি নিন’ সেকশনে রাবি, জবি, চবি, জাবি ও গুচ্ছ বিশ্ববিদ্যালয়ের ২০২৩ ও ২০২৫ সালের বিষয়ভিত্তিক অনলাইন ক্লাস ও ইন-পেইজ ভিডিও প্লেয়ার যুক্ত করা হয়েছে।" }
    ]
  },
  {
    version: "v2.0",
    timestamp: "2026-11-25T15:35:00+06:00",
    changes: [
      { uni: "JnU", text: "জগন্নাথ বিশ্ববিদ্যালয়ের ২০২৬–২৭ শিক্ষাবর্ষের পূর্ণাঙ্গ অফিশিয়াল ভর্তি নির্দেশিকা PDF (jnuadmission.com/notices/35/pdf) অনুযায়ী চূড়ান্ত তথ্য যুক্ত: B, C ও D ইউনিটে আলাদা ন্যূনতম জিপিএ ৩.০০ এবং E ইউনিটে ২.৭৫; B ইউনিটে ৮২৫টি, C ইউনিটে ৫৪৬টি, D ইউনিটে ৬৩৫টি ও E ইউনিটে ৬৩টি আসন; C ও D ইউনিটে 'গাণিতিক বুদ্ধিমত্তা' বিষয় সংযোজন; E ইউনিটে ৪৫ নম্বরের ড্রইং ও ২৭ নম্বরের MCQ (সময় ১ ঘণ্টা ৩০ মিনিট) এবং কোটার বিস্তারিত তথ্য হালনাগাদ।" }
    ]
  },
  {
    version: "v1.9",
    timestamp: "2026-11-25T12:40:00+06:00",
    changes: [
      { uni: "JnU", text: "জগন্নাথ বিশ্ববিদ্যালয়ের নতুন আবেদন পোর্টাল (jnuadmission.com), অনলাইন আবেদনের অফিশিয়াল নির্দেশিকা PDF (notices/34/pdf), আবেদন চলমান স্ট্যাটাস এবং প্রবেশপত্র ডাউনলোডের তারিখ হালনাগাদ করা হয়েছে।" }
    ]
  },
  {
    version: "v1.8",
    timestamp: "2026-11-24T21:00:00+06:00",
    changes: [
      { uni: "BUP", text: "বিইউপি (BUP)-এর ২০২৬–২৭ অফিশিয়াল সার্কুলার অনুযায়ী FASS, FBS ও FSSS অনুষদের চূড়ান্ত তথ্য যুক্ত: আবেদন ০১ ডিসে ২০২৬ – ০৫ জানু ২০২৭, পরীক্ষা ১৬, ২২ ও ২৩ জানু ২০২৭ (শুধু ঢাকা শহর), ফি ১,২০০/-, নেগেটিভ মার্ক ০.৫০, ৭৫ ও ১০০ নম্বরের নতুন MCQ মানবণ্টন এবং হেল্পলাইন সংযোজন।" },
      { uni: "ALL", text: "জবি (JnU) ও বিইউপি (BUP)-এর ২২ ও ২৩ জানুয়ারির একই দিনের পরীক্ষার সময়সূচি নিয়ে ক্লাশ অ্যালার্ট আপডেট করা হয়েছে।" }
    ]
  },
  {
    version: "v1.7",
    timestamp: "2026-11-22T12:05:00+06:00",
    changes: [
      { uni: "JU", text: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয়ের আবেদন পোর্টাল (juadmission.org), সাধারণ সার্কুলার, সকল ইউনিটের অফিশিয়াল সার্কুলার PDF, আবেদন নির্দেশিকা, অনলাইন সহায়তা কেন্দ্র, আসন বণ্টনের ৫০% ছেলে-মেয়ে বিভাজন এবং পরীক্ষার তারিখের শেষে স্পষ্টভাবে 'সম্ভাব্য' উল্লেখসহ তথ্য হালনাগাদ করা হয়েছে।" },
      { uni: "ALL", text: "সহায়িকা বই ও মডেল টেস্টের প্রোমো বাটনগুলোর আকার আরও কম্প্যাক্ট ও মোবাইল-বান্ধব করা হয়েছে।" }
    ]
  },
  {
    version: "v1.6",
    timestamp: "2026-11-22T01:40:00+06:00",
    changes: [
      { uni: "DU", text: "ঢাকা বিশ্ববিদ্যালয়ের ‘খ’ ইউনিটের বাংলা, ইংরেজি ও সাধারণ জ্ঞান বিষয়ের ২০২৬ সালের পাঠ্যসূচিভিত্তিক পরীক্ষার সিলেবাস ও গুরুত্বপূর্ণ টপিক (Collapsible বক্স) এবং ‘গ’ ইউনিটের বিজ্ঞান ও মানবিক শাখার MCQ ও লিখিত মানবণ্টন আপডেট করা হয়েছে।" },
      { uni: "JU", text: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয়ের ২০২৬–২৭ পূর্ণাঙ্গ অফিশিয়াল সার্কুলার যুক্ত: আবেদন ২২ নভে – ১৫ ডিসে ২০২৬, পরীক্ষা ১০–২১ জানু ২০২৭, ফি ৬০০–৮০০/- (+১.২% চার্জ), নেগেটিভ মার্ক ০.২০ এবং ১৩ নং ধারা অনুযায়ী কোটার তথ্য হালনাগাদ।" },
      { uni: "RU", text: "রাজশাহী বিশ্ববিদ্যালয়ের সবগুলো ইউনিটের (A, B ও C) অফিশিয়াল ইউনিট সার্কুলার PDF ডাউনলোড লিংক সংযোজন করা হয়েছে।" },
      { uni: "JnU", text: "জগন্নাথ বিশ্ববিদ্যালয়ের সাধারণ সার্কুলার লিংক, ২৫ নভে – ১০ ডিসে আবেদন সূচি, সকাল ১০–১১টা পরীক্ষা, বিভাগীয় শহর ঢাকা কেন্দ্র, B, C, D ও E ইউনিটের নতুন জিপিএ যোগ্যতা এবং আংশিক ডিসক্লেইমার যুক্ত করা হয়েছে।" },
      { uni: "ALL", text: "ভিজ্যুয়াল ভার্টিক্যাল আবেদন টাইমলাইন, মোবাইল রেসপন্সিভ পরীক্ষা টাইমলাইন, ডিটেইলস পেইজে পরীক্ষা স্ট্যাটাস ব্যানার, আসন অনুপাত বার, জিপিএ মিনি-কার্ড, হোম স্ক্রিনে অ্যাপ ইনস্টল কার্ড এবং সহায়িকা বই ও মডেল টেস্ট প্রোমো বাটন যুক্ত করা হয়েছে।" }
    ]
  }
];

/* Universities & Units Master Data */
const admissionData = [
  {
    id: "du",
    shortName: "ঢাবি",
    fullName: "ঢাকা বিশ্ববিদ্যালয় (DU)",
    summaryText: "ক (বিভাগ পরিবর্তন), খ, গ, চ ও IBA ইউনিট",
    appStatus: "closed",
    secondTime: false,
    applyOrder: 1,
    applyStartISO: "2026-11-11",
    applyEndISO: "2026-11-28",
    applyTimeline: "১১ নভেম্বর – ২৮ নভেম্বর ২০২৬ (আবেদন সময়সীমা শেষ)",
    applyNote: "আবেদন সময়সীমা শেষ",
    website: "https://admission.eis.du.ac.bd/",
    generalCircularUrl: "https://admission.eis.du.ac.bd/bn/gf6s7h89rthg463786e4q6a3b679w6jrn46a",
    helpline: "09666361991",
    quotas: [
      { name: "মুক্তিযোদ্ধা কোটা", value: "৫%" },
      { name: "ক্ষুদ্র নৃগোষ্ঠী", value: "১%" },
      { name: "হরিজন-দলিত", value: "১%" },
      { name: "প্রতিবন্ধী", value: "১%" },
      { name: "বিকেএসপি ও খেলোয়াড় কোটা", value: "নির্দিষ্ট না" },
      { name: "ট্রান্সজেন্ডার", value: "বিশেষ বিবেচনা" }
    ],
    centralOffice: {
      title: "কেন্দ্রীয় ভর্তি অফিস (সাধারণ হেল্প ডেস্ক)",
      phones: [
        { label: "ফোন ১", number: "09666361991" },
        { label: "ফোন ২", number: "09666361070" }
      ],
      email: "helpline@eis.du.ac.bd",
      address: "কক্ষ নং ২১৪, প্রশাসনিক ভবন, ঢাকা বিশ্ববিদ্যালয়।"
    },
    lastUpdated: "২৫ নভেম্বর ২০২৬",
    units: [
      {
        tabLabel: "ক ইউনিট (বিভাগ পরিবর্তন)",
        unitName: "ক ইউনিট (বিজ্ঞান অনুষদ — বিভাগ পরিবর্তন কোটা)",
        pdfUrl: "https://admission.eis.du.ac.bd/bn/b45de047fde97gsg488cadae3cfe8e88dc01",
        unitHelpline: {
          title: "বিজ্ঞান ইউনিট হেল্পলাইন",
          phones: [
            { label: "ফোন (এক্স: ৪৩৬৩, ৪৩৬৪)", number: "09666911463" },
            { label: "মোবাইল", number: "01870033945" }
          ]
        },
        appFee: "১,২০০ টাকা",
        mandatorySubject: "HSC-তে গণিত / পরিসংখ্যান / ভূগোল / মনোবিজ্ঞান / অর্থনীতি (বিভাগভেদে)",
        totalSeats: "৭৬টি (বিভাগ পরিবর্তন)",
        examOrder: 2,
        examStartISO: "2026-12-12",
        examDate: "১২ ডিসেম্বর ২০২৬",
        examCenter: "ঢাকাসহ ৮টি বিভাগীয় শহর",
        negMark: "০.২৫",
        seats: {
          humanities: "৫১টি (ভূগোল ২৫, মনোবিজ্ঞান ২০, গণিত ৩, পরিসংখ্যান ৩)",
          science: " ০০ (বিভাগ পরিবর্তনের সুযোগ নেই)",
          commerce: "২৫টি (মনোবিজ্ঞান ২০, ভূগোল ৫)"
        },
        seatRatios: { humanities: 67, science: 0, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "আলাদা ৩.০০ এবং মোট ৭.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "আলাদা ৩.৫০ এবং মোট ৮.০০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "আলাদা ৩.০০ এবং মোট ৭.৫০" }
        },
        marks: {
          total: "১২০ নম্বর (পরীক্ষা ১০০ + GPA ২০)",
          mcq: "৬০ নম্বর",
          written: "৪০ নম্বর",
          mcqRatio: 60,
          secRatio: 40,
          secType: "written",
          duration: "১ ঘণ্টা ৩০ মিনিট",
          pass: "MCQ-তে ন্যূনতম ২৪ এবং লিখিতে ১২সহ মোট ৪০ নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "বাংলা (আবশ্যিক)", dist: "১৫ নম্বর" },
            { name: "ইংরেজি (আবশ্যিক)", dist: "১৫ নম্বর" },
            { name: "আইসিটি (ICT — আবশ্যিক)", dist: "১৫ নম্বর" },
            { name: "অপশনাল: গণিত / পরিসংখ্যান / ভূগোল / মনোবিজ্ঞান / অর্থনীতি (১টি)", dist: "১৫ নম্বর" }
          ],
          writtenSubjects: [
            { name: "বাংলা (আবশ্যিক)", dist: "১০ নম্বর" },
            { name: "ইংরেজি (আবশ্যিক)", dist: "১০ নম্বর" },
            { name: "আইসিটি (ICT — আবশ্যিক)", dist: "১০ নম্বর" },
            { name: "অপশনাল: গণিত / পরিসংখ্যান / ভূগোল / মনোবিজ্ঞান / অর্থনীতি (১টি)", dist: "১০ নম্বর" }
          ]
        },
        specialCondition: "মানবিক ও ব্যবসায় শিক্ষা শাখার শিক্ষার্থীদের জন্য বাংলা, ইংরেজি ও আইসিটি আবশ্যিক এবং গণিত, পরিসংখ্যান, ভূগোল, মনোবিজ্ঞান বা অর্থনীতি হতে যেকোনো ১টি অপশনাল বিষয়ে পরীক্ষা দিতে হবে। শুধুমাত্র ২০২৬ ব্যাচের শিক্ষার্থীরা আবেদন করতে পারবে।"
      },
      {
        tabLabel: "খ ইউনিট (কলা ও সামাজিক বিজ্ঞান)",
        unitName: "খ ইউনিট (কলা, আইন ও সামাজিক বিজ্ঞান অনুষদ)",
        pdfUrl: "https://admission.eis.du.ac.bd/bn/b45de047fde9788c53fradae3cfe8e88dc02",
        unitHelpline: {
          title: "কলা, আইন ও সামাজিক বিজ্ঞান হেল্পলাইন",
          phones: [
            { label: "ফোন (এক্স: ৪৩৪৩, ৪৩৪২, ৪৩৪১)", number: "09666911463" }
          ]
        },
        appFee: "১,২০০ টাকা",
        mandatorySubject: "নির্দিষ্ট বাধ্যতামূলক বিষয় নেই (সকল বিভাগের জন্য অভিন্ন প্রশ্ন ও নম্বর বণ্টন)",
        totalSeats: "২,৯৩৪টি",
        examOrder: 3,
        examStartISO: "2026-12-19",
        examDate: "১৯ ডিসেম্বর ২০২৬",
        examCenter: "ঢাকাসহ ৮টি বিভাগীয় শহর",
        negMark: "০.২৫",
        seats: { humanities: "১,৭৪৪টি", science: "৯০৮টি", commerce: "২৮২টি" },
        seatRatios: { humanities: 59, science: 31, commerce: 10 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "৪র্থ বিষয়সহ আলাদা ৩.০০ এবং মোট ৭.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "৪র্থ বিষয়সহ আলাদা ৩.৫০ এবং মোট ৮.০০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "৪র্থ বিষয়সহ আলাদা ৩.০০ এবং মোট ৭.৫০" }
        },
        marks: {
          total: "১২০ নম্বর (পরীক্ষা ১০০ + GPA ২০)",
          mcq: "৬০ নম্বর",
          written: "৪০ নম্বর",
          mcqRatio: 60,
          secRatio: 40,
          secType: "written",
          duration: "১ ঘণ্টা ৩০ মিনিট",
          pass: "MCQ-তে ২৪ (বাংলা ৫, ইংরেজি ৫, জিকে ১০) ও লিখিতে ১১ (বাংলা ৫, ইংরেজি ৫); মোট ৪০",
          mcqSubjects: [
            { name: "বাংলা", dist: "১৫ নম্বর" },
            { name: "ইংরেজি", dist: "১৫ নম্বর" },
            { name: "সাধারণ জ্ঞান ও মৌলিক আইসিটি", dist: "৩০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "বাংলা", dist: "২০ নম্বর" },
            { name: "ইংরেজি", dist: "২০ নম্বর" }
          ]
        },
        subjectSyllabus: [
          {
            subject: "📕 বাংলা (MCQ ও লিখিত অংশ)",
            details: "ভর্তি-পরীক্ষার MCQ অংশের এবং লিখিত অংশের বাংলা বিষয়ের প্রশ্ন জাতীয় পাঠ্যপুস্তক বোর্ড নির্ধারিত শিক্ষাক্রমের আলোকে ২০২৬ সালের অনুসৃত পাঠ্যসূচি অনুসারে প্রণীত হবে। লিখিত পরীক্ষার বাংলা অংশে পাঠ্যসূচিভুক্ত একটি পাঠের মূলভাব লিখন, কবিতার উদ্ধৃতি ব্যাখ্যা, উদ্ধৃত সংলাপ ব্যাখ্যা (গদ্য, উপন্যাস ও নাটক-ভিত্তিক), লেখক / কবি পরিচিতি, মিলকরণ (গদ্য, কবিতা ও ব্যাকরণভিত্তিক), সারাংশ / সারমর্ম লিখন, বানান শুদ্ধি ও প্রমিতকরণ, সংক্ষিপ্ত অনুচ্ছেদ লিখন, ব্যাকরণ-সম্পর্কিত বিষয়াবলি (সংজ্ঞার্থ ও দৃষ্টান্ত) এবং অনুবাদ অধিক গুরুত্ব পাবে।"
          },
          {
            subject: "📘 ইংরেজি (MCQ ও লিখিত General English অংশ)",
            details: "ভর্তি-পরীক্ষার MCQ অংশের এবং লিখিত অংশের ইংরেজি বিষয়ের প্রশ্ন জাতীয় পাঠ্যপুস্তক বোর্ড নির্ধারিত শিক্ষাক্রমের আলোকে ২০২৬ সালের অনুসৃত পাঠ্যসূচি অনুসারে প্রণীত হবে। লিখিত পরীক্ষার General English অংশে Comprehension, Short paragraph, Explanation (Explain with the reference to the context), Rearranging, Translation, Punctuation, Gap filling with & without clues, Sentence making, Changing এবং Transformation of sentences অধিক গুরুত্ব পাবে।"
          },
          {
            subject: "🌍 সাধারণ জ্ঞান (MCQ অংশ)",
            details: "MCQ অংশের সাধারণ জ্ঞান-সংশ্লিষ্ট প্রশ্ন বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলি এবং পৌরনীতি ও সুশাসন, সমাজবিজ্ঞান, অর্থনীতি, ইতিহাস, যুক্তিবিদ্যা, ভূগোল, তথ্য ও যোগাযোগ প্রযুক্তি প্রভৃতি বিষয়ের আলোকে প্রণীত হবে।"
          }
        ],
        specialCondition: "সকল বিভাগের শিক্ষার্থীদের জন্য একই প্রশ্নপত্র ও নম্বর বণ্টন প্রযোজ্য। শুধুমাত্র ২০২৬ সালে HSC/সমমান উত্তীর্ণ শিক্ষার্থীরা আবেদন করতে পারবে (সেকেন্ড টাইম নেই)।"
      },
      {
        tabLabel: "গ ইউনিট (ব্যবসায় শিক্ষা)",
        unitName: "গ ইউনিট (ব্যবসায় শিক্ষা অনুষদ — বিজ্ঞান ও মানবিক শাখা)",
        pdfUrl: "https://admission.eis.du.ac.bd/bn/b45de047fde9788cad5h6esae3cfe8e88dc03",
        unitHelpline: {
          title: "ব্যবসায় শিক্ষা ইউনিট হেল্পলাইন",
          phones: [
            { label: "ফোন (এক্স: ৪৩৬০)", number: "09666911463" }
          ]
        },
        appFee: "১,২০০ টাকা",
        mandatorySubject: "বিজ্ঞান/মানবিক শাখার জন্য বাংলা, ইংরেজি, আইসিটি আবশ্যিক ও গণিত অথবা অর্থনীতি থেকে যেকোনো ১টি",
        totalSeats: "১২০টি (মানবিক ও বিজ্ঞান কোটা)",
        examOrder: 5,
        examStartISO: "2026-12-26",
        examDate: "২৬ ডিসেম্বর ২০২৬",
        examCenter: "ঢাকাসহ ৮টি বিভাগীয় শহর",
        negMark: "০.২৫",
        seats: {
          humanities: "২৫টি",
          science: "৯৫টি"
        },
        seatRatios: { humanities: 21, science: 79 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "আলাদা ৩.০০ এবং মোট ৭.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "আলাদা ৩.৫০ এবং মোট ৮.০০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "আলাদা ৩.০০ এবং মোট ৭.৫০" }
        },
        marks: {
          total: "১২০ নম্বর (পরীক্ষা ১০০ + GPA ২০)",
          mcq: "৬০ নম্বর",
          written: "৪০ নম্বর",
          mcqRatio: 60,
          secRatio: 40,
          secType: "written",
          duration: "১ ঘণ্টা ৩০ মিনিট",
          pass: "MCQ-তে ন্যূনতম ২৪ এবং লিখিতে ১১সহ মোট ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা (আবশ্যিক)", dist: "১২ নম্বর" },
            { name: "ইংরেজি (আবশ্যিক)", dist: "১২ নম্বর" },
            { name: "আইসিটি (আবশ্যিক)", dist: "১২ নম্বর" },
            { name: "গণিত অথবা অর্থনীতি (যে কোনো ১টি)", dist: "২৪ নম্বর" }
          ],
          writtenSubjects: [
            { name: "বাংলা থেকে ইংরেজি অনুবাদ", dist: "৫ নম্বর" },
            { name: "ইংরেজি থেকে বাংলা অনুবাদ", dist: "৫ নম্বর" },
            { name: "ভুল সংশোধনী (বাংলা)", dist: "৫ নম্বর" },
            { name: "ভুল সংশোধনী (ইংরেজি)", dist: "৫ নম্বর" },
            { name: "আইসিটি (আবশ্যিক)", dist: "১০ নম্বর" },
            { name: "গণিত অথবা অর্থনীতি (যে কোনো ১টি)", dist: "১০ নম্বর" }
          ]
        },
        specialCondition: "বিজ্ঞান ও মানবিক শাখার শিক্ষার্থীদের জন্য নির্ধারিত ১২০টি (বিজ্ঞান ৯৫টি ও মানবিক ২৫টি) আসনে MCQ ৬০ নম্বর (বাংলা আবশ্যিক ১২, ইংরেজি আবশ্যিক ১২, আইসিটি আবশ্যিক ১২ এবং গণিত অথবা অর্থনীতি ২৪) ও লিখিত ৪০ নম্বরের পরীক্ষা অনুষ্ঠিত হয়। শুধু ২০২৬ ব্যাচ আবেদনযোগ্য।"
      },
      {
        tabLabel: "চ ইউনিট (চারুকলা)",
        unitName: "চ ইউনিট (চারুকলা অনুষদ)",
        pdfUrl: "https://admission.eis.du.ac.bd/bn/b45de047fde97fsgfg8cadaghge3cfe8e88dc05",
        unitHelpline: {
          title: "চারুকলা ইউনিট হেল্পলাইন",
          phones: [
            { label: "ফোন (এক্স: ৮৫৭১, ৮৫৮১)", number: "09666911463" }
          ]
        },
        appFee: "১,৪০০ টাকা",
        mandatorySubject: "সকল বিভাগের জন্য অভিন্ন নম্বর বণ্টন (ফ্রি-হ্যান্ড অঙ্কন দক্ষতা আবশ্যক)",
        totalSeats: "১৩০টি",
        examOrder: 4,
        examStartISO: "2026-12-22",
        examDate: "২২ ডিসেম্বর ২০২৬",
        examCenter: "শুধু ঢাকা বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২৫",
        seats: { humanities: "সকল বিভাগ উন্মুক্ত", science: "সকল বিভাগ উন্মুক্ত", commerce: "সকল বিভাগ উন্মুক্ত" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল বিভাগ: আলাদা ৩.০০ এবং মোট ৬.৫০" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল বিভাগ: আলাদা ৩.০০ এবং মোট ৬.৫০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল বিভাগ: আলাদা ৩.০০ এবং মোট ৬.৫০" }
        },
        marks: {
          total: "১২০ নম্বর (MCQ ৪০ + অঙ্কন ৬০ + GPA ২০)",
          mcq: "৪০ নম্বর",
          written: "অঙ্কন ৬০ নম্বর",
          mcqRatio: 40,
          secRatio: 60,
          secType: "practical",
          duration: "১ ঘণ্টা ৩০ মিনিট",
          pass: "MCQ-তে ন্যূনতম ১৬ এবং অঙ্কনে ২৪ পেতে হবে",
          mcqSubjects: [
            { name: "সাধারণ জ্ঞান ও শিল্পকলা ইতিহাস", dist: "৪০ নম্বর (৩০ মিনিট)" }
          ],
          writtenSubjects: [
            { name: "ফ্রি-হ্যান্ড অঙ্কন (Drawing)", dist: "৬০ নম্বর (৬০ মিনিট)" }
          ]
        },
        specialCondition: "সকল বিভাগের শিক্ষার্থীদের জন্য একই নম্বর বণ্টন প্রযোজ্য। চ ইউনিটের ভর্তি পরীক্ষা বিভাগীয় শহরে অনুষ্ঠিত হবে না; এটি শুধুমাত্র ঢাকা বিশ্ববিদ্যালয় ক্যাম্পাস কেন্দ্রে অনুষ্ঠিত হবে।"
      },
      {
        tabLabel: "আইবিএ (IBA)",
        unitName: "ইনস্টিটিউট অব বিজনেস অ্যাডমিনিস্ট্রেশন (IBA)",
        pdfUrl: "https://admission.eis.du.ac.bd/bn/b45de047fde973543hj88ae3cfe8e88dc06",
        unitHelpline: {
          title: "আইবিএ (IBA) হেল্পলাইন",
          phones: [
            { label: "ফোন (এক্স: ৮৩৩৫)", number: "029673387" },
            { label: "মোবাইল", number: "01772563303" }
          ]
        },
        appFee: "১,৫০০ টাকা",
        mandatorySubject: "সকল বিভাগের জন্য অভিন্ন নম্বর বণ্টন (ইংরেজি মাধ্যমে পরীক্ষা)",
        totalSeats: "১২০টি",
        examOrder: 1,
        examStartISO: "2026-12-05",
        examDate: "৫ ডিসেম্বর ২০২৬",
        examCenter: "শুধু ঢাকা কেন্দ্র",
        negMark: "০.২৫",
        seats: { humanities: "সকল বিভাগ উন্মুক্ত", science: "সকল বিভাগ উন্মুক্ত", commerce: "সকল বিভাগ উন্মুক্ত" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "আলাদা ৩.৫০ এবং মোট ৭.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "আলাদা ৩.৫০ এবং মোট ৮.০০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "আলাদা ৩.৫০ এবং মোট ৭.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৭০ + লিখিত ৩০) + ভাইভা",
          mcq: "৭০ নম্বর",
          written: "৩০ নম্বর",
          mcqRatio: 70,
          secRatio: 30,
          secType: "written",
          duration: "২ ঘণ্টা",
          pass: "প্রতিটি সেকশনে আলাদাভাবে পাস নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "English", dist: "৩০ নম্বর" },
            { name: "Mathematics", dist: "২৫ নম্বর" },
            { name: "Analytical Ability", dist: "১৫ নম্বর" }
          ],
          writtenSubjects: [
            { name: "English Writing (Essay / Precis / Argument)", dist: "৩০ নম্বর" }
          ]
        },
        specialCondition: "সকল বিভাগের শিক্ষার্থীদের জন্য একই নম্বর বণ্টন প্রযোজ্য। লিখিত পরীক্ষায় উত্তীর্ণ প্রার্থীদের পরবর্তীতে Communication Test (ভাইভা)-তে অংশগ্রহণ করতে হবে।"
      }
    ]
  },
  {
    id: "ru",
    shortName: "রাবি",
    fullName: "রাজশাহী বিশ্ববিদ্যালয় (RU)",
    summaryText: "A (মানবিক), B (বাণিজ্য) ও C (অ-বিজ্ঞান কোটা)",
    appStatus: "closed",
    secondTime: true,
    applyOrder: 2,
    applyStartISO: "2026-11-15",
    applyEndISO: "2026-11-30",
    applyTimeline: "১৫ নভেম্বর – ৩০ নভেম্বর ২০২৬ (আবেদন সময়সীমা শেষ)",
    applyNote: "আবেদন সময়সীমা শেষ",
    website: "https://admission.ru.ac.bd/",
    generalCircularUrl: "https://admission.ru.ac.bd/student/notices",
    helpline: "+880-1703-899973",
    centralOffice: {
      title: "রাবি ভর্তি হেল্পলাইন (১৫-১১-২০২৬ থেকে ৩০-১১-২০২৬)",
      phones: [
        { label: "ফোন ১", number: "+880-1703-899973" },
        { label: "ফোন ২", number: "+880-1703-899974" }
      ],
      email: "admission@ru.ac.bd",
      address: "অফিস সময়: সকাল ০৯:৩০ – বিকাল ০৫:৩০ পর্যন্ত।"
    },
    lastUpdated: "২২ নভেম্বর ২০২৬",
    units: [
      {
        tabLabel: "A ইউনিট (মানবিক)",
        unitName: "A ইউনিট (কলা, আইন, সামাজিক বিজ্ঞান ও চারুকলা)",
        pdfUrl: "https://admstorage.ru.ac.bd/storage/files/tHfN8SU5LaA8Y4u3u5HS5XcHMa1E7uJR_1794901245.pdf",
        appFee: "১,৩২০ টাকা (প্রাথমিক ৫৫ টাকা)",
        mandatorySubject: "সকল বিভাগের জন্য উন্মুক্ত (ইংরেজি বিভাগে আলাদা শর্ত)",
        totalSeats: "১,৮৭২টি",
        examOrder: 17,
        examStartISO: "2027-02-20",
        examDate: "২০ ফেব্রুয়ারি ২০২৭",
        examCenter: "রাবি ও আঞ্চলিক কেন্দ্রসমূহ",
        negMark: "০.২৫",
        seats: { humanities: "১,২৪০টি", science: "৬৩২টি (বিজ্ঞান ও বাণিজ্য উন্মুক্ত)", commerce: "৬৩২টি (বিজ্ঞান ও বাণিজ্য উন্মুক্ত)" },
        seatRatios: { humanities: 66, science: 17, commerce: 17 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.00, note: "আলাদাভাবে ন্যূনতম ৩.০০ এবং মোট ৭.০০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "আলাদাভাবে ন্যূনতম ৩.৫০ এবং মোট ৮.০০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "আলাদাভাবে ন্যূনতম ৩.৫০ এবং মোট ৭.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (সম্পূর্ণ MCQ, ৮০টি প্রশ্ন)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা", dist: "২৮টি প্রশ্ন = ৩৫ নম্বর" },
            { name: "ইংরেজি", dist: "২৮টি প্রশ্ন = ৩৫ নম্বর" },
            { name: "সাধারণ জ্ঞান", dist: "২৪টি প্রশ্ন = ৩০ নম্বর" }
          ]
        },
        specialCondition: "সেকেন্ড টাইম (২০২৫ ব্যাচ) পরীক্ষার সুযোগ রয়েছে এবং কোনো নম্বর কাটা হয় না। ইংরেজি বিভাগে ভর্তির জন্য মূল পরীক্ষার ইংরেজি অংশে আলাদা পাস নম্বর ও লিখিত পরীক্ষায় উত্তীর্ণ হতে হবে।"
      },
      {
        tabLabel: "B ইউনিট (বাণিজ্য)",
        unitName: "B ইউনিট (বিজনেস স্টাডিজ অনুষদ ও আইবিএ)",
        pdfUrl: "https://admstorage.ru.ac.bd/storage/files/tHfN8SU5LaA8Y4u3u5HS5XcHMa1E7uJR_1794901245.pdf",
        appFee: "১,১০০ টাকা (প্রাথমিক ৫৫ টাকা)",
        mandatorySubject: "বাণিজ্য ও অ-বাণিজ্য (বিজ্ঞান/মানবিক) উভয় শাখা উন্মুক্ত",
        totalSeats: "৫৬০টি",
        examOrder: 18,
        examStartISO: "2027-02-27",
        examDate: "২৭ ফেব্রুয়ারি ২০২৭",
        examCenter: "রাবি ও আঞ্চলিক কেন্দ্রসমূহ",
        negMark: "০.২৫",
        seats: { humanities: "১০৫টি (অ-বাণিজ্য কোটা)", science: "১০৫টি (অ-বাণিজ্য কোটা)", commerce: "৪৫৫টি" },
        seatRatios: { humanities: 10, science: 10, commerce: 80 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.00, note: "অ-বাণিজ্য: আলাদা ৩.০০ এবং মোট ৭.০০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "অ-বাণিজ্য: আলাদা ৩.৫০ এবং মোট ৮.০০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "বাণিজ্য: আলাদা ৩.৫০ এবং মোট ৭.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (সম্পূর্ণ MCQ)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাণিজ্য শাখা", dist: "ইংরেজি ৩০, হিসাববিজ্ঞান ৩৫, ব্যবসায় সংগঠন ৩৫" },
            { name: "অ-বাণিজ্য (বিজ্ঞান ও মানবিক)", dist: "বাংলা ৩০, ইংরেজি ৩০, সাধারণ জ্ঞান ৪০" }
          ]
        },
        specialCondition: "বাণিজ্য ও অ-বাণিজ্য শিক্ষার্থীদের জন্য আলাদা প্রশ্নপত্রে পরীক্ষা অনুষ্ঠিত হয়। সেকেন্ড টাইম শিক্ষার্থীদের কোনো নম্বর কাটা হয় না।"
      },
      {
        tabLabel: "C ইউনিট (অ-বিজ্ঞান)",
        unitName: "C ইউনিট (বিজ্ঞান অনুষদ — অ-বিজ্ঞান কোটা)",
        pdfUrl: "https://admstorage.ru.ac.bd/storage/files/tHfN8SU5LaA8Y4u3u5HS5XcHMa1E7uJR_1794901245.pdf",
        appFee: "১,৩২০ টাকা (প্রাথমিক ৫৫ টাকা)",
        mandatorySubject: "অ-বিজ্ঞান কোটায় HSC-তে ভূগোল বা মনোবিজ্ঞান থাকতে হবে",
        totalSeats: "৮০টি (অ-বিজ্ঞান)",
        examOrder: 16,
        examStartISO: "2027-02-13",
        examDate: "১৩ ফেব্রুয়ারি ২০২৭",
        examCenter: "রাবি ও আঞ্চলিক কেন্দ্রসমূহ",
        negMark: "০.২৫",
        seats: { humanities: "৮০টি (মানবিক ও বাণিজ্য সমন্বিত)", science: "১,৪৩৬টি (মূল বিজ্ঞান)", commerce: "৮০টি (মানবিক ও বাণিজ্য সমন্বিত)" },
        seatRatios: { humanities: 5, science: 90, commerce: 5 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "আলাদাভাবে ৩.৫০ এবং মোট ৮.০০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "আলাদাভাবে ৩.৫০ এবং মোট ৮.০০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "আলাদাভাবে ৩.৫০ এবং মোট ৮.০০" }
        },
        marks: {
          total: "১০০ নম্বর (সম্পূর্ণ MCQ)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা ও ইংরেজি", dist: "বাংলা ৩০ + ইংরেজি ৩০ = ৬০" },
            { name: "সাধারণ জ্ঞান ও আইকিউ", dist: "৪০ নম্বর" }
          ]
        },
        specialCondition: "অ-বিজ্ঞান কোটায় শুধু ভূগোল ও পরিবেশবিদ্যা এবং মনোবিজ্ঞান বিভাগে ভর্তির সুযোগ রয়েছে (HSC-তে সংশ্লিষ্ট বিষয় থাকা সাপেক্ষে)।"
      }
    ]
  },
  {
    id: "ju",
    shortName: "জাবি",
    fullName: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU)",
    summaryText: "B, C, C1 (চারুকলা), E ও IBA-JU উপ-ইউনিট",
    appStatus: "open",
    secondTime: true,
    applyOrder: 3,
    applyStartISO: "2026-11-22",
    applyEndISO: "2026-12-15",
    applyTimeline: "২২ নভেম্বর (সকাল ১০টা) – ১৫ ডিসেম্বর ২০২৬ (রাত ১১:৫৯)",
    applyNote: "আবেদন চলমান (শেষ সময়: ১৫ ডিসেম্বর)",
    website: "https://juadmission.org/",
    generalCircularUrl: "https://juadmission.org/notices",
    applicationInstructionUrl: "https://juadmission.org/application-instruction",
    helpdeskUrl: "https://juadmission.org/help",
    helpdeskText: "আবেদনে কোনো সমস্যা হলে অনলাইন সহায়তা কেন্দ্রে জমা দিন।",
    helpline: "01348307028",
    quotas: [
      { name: "কোটা আবেদন সময়", value: "ভর্তি পরীক্ষায় উত্তীর্ণদের মধ্য থেকে পরবর্তীতে" },
      { name: "বিজ্ঞপ্তি মাধ্যম", value: "বিশ্ববিদ্যালয় ওয়েবসাইট ও দৈনিক পত্রিকা" },
      { name: "শর্ত (ধারা ১৩)", value: "মূল ভর্তি পরীক্ষায় অবশ্যই উত্তীর্ণ হতে হবে" }
    ],
    centralOffice: {
      title: "জাবি কেন্দ্রীয় ভর্তি সহায়তা (সকাল ১০টা – সন্ধ্যা ৭টা)",
      phones: [
        { label: "হেল্পলাইন ১", number: "01348307028" },
        { label: "হেল্পলাইন ২", number: "01348307029" },
        { label: "হেল্পলাইন ৩", number: "01348307031" },
        { label: "হেল্পলাইন ৪", number: "01348307032" }
      ],
      email: "admissionhelp@juniv.edu",
      address: "সাভার, ঢাকা-১৩৪২ (প্রবেশপত্র ডাউনলোড: ২৫ ডিসেম্বর ২০২৬ থেকে)।"
    },
    lastUpdated: "২২ নভেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট (সমাজবিজ্ঞান)",
        unitName: "B ইউনিট (সমাজবিজ্ঞান ও আইন অনুষদ)",
        pdfUrl: "https://api.juadmission.org/storage/uploads/2026-2027/circular/notice_1_1795271673ebce.pdf",
        appFee: "৮০০ টাকা (+ ১.২% সার্ভিস চার্জ)",
        mandatorySubject: "সকল বিভাগের জন্য উন্মুক্ত (অর্থনীতি, আইন ও নগর পরিকল্পনায় আলাদা বিষয় শর্ত)",
        totalSeats: "৩৯৬টি (ছাত্র ১৯৮ [৫০%] + ছাত্রী ১৯৮ [৫০%])",
        examOrder: 6.15,
        examStartISO: "2027-01-10",
        examDate: "১০ – ২১ জানুয়ারি ২০২৭ (শুক্র, শনি ও ছুটি ব্যতীত) — সম্ভাব্য",
        examCenter: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২০",
        seats: {
          humanities: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          science: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          commerce: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম"
        },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "মানবিক/বাণিজ্য/অন্যান্য: আলাদা ৩.০০ ও মোট ৬.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "বিজ্ঞান: আলাদা ৩.৫০ ও মোট ৭.৫০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "মানবিক/বাণিজ্য/অন্যান্য: আলাদা ৩.০০ ও মোট ৬.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৮০ প্রশ্নে ৯০ নম্বর + GPA ১০)",
          mcq: "৯০ নম্বর (৮০টি প্রশ্ন, প্রতি প্রশ্ন ১.১২৫)",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৫৫ মিনিট (+ OMR পূরণে ৫ মিনিট)",
          pass: "৯০ নম্বরের মধ্যে ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা", dist: "২০টি প্রশ্ন" },
            { name: "ইংরেজি", dist: "২০টি প্রশ্ন" },
            { name: "সাধারণ গণিত", dist: "২০টি প্রশ্ন" },
            { name: "সাধারণ জ্ঞান", dist: "১৫টি প্রশ্ন" },
            { name: "যৌক্তিক বিশ্লেষণ", dist: "০৫টি প্রশ্ন" }
          ]
        },
        specialCondition: "সেকেন্ড টাইম (২০২৫ ব্যাচ) পরীক্ষার সুযোগ রয়েছে। বিভাগভিত্তিক আলাদা কোনো আসন কোটা নেই; ছাত্র (৫০%) ও ছাত্রী (৫০%) আসনে স্কোরভিত্তিক সমন্বিত মেধাক্রমে ভর্তি নেওয়া হবে। ইউনিটভিত্তিক চূড়ান্ত পরীক্ষার তারিখ ও শিফট পরবর্তীতে admission.juniv.edu ওয়েবসাইটে প্রকাশিত হবে।"
      },
      {
        tabLabel: "C ইউনিট (কলা)",
        unitName: "C ইউনিট (কলা ও মানবিকী অনুষদ এবং তুলনামূলক সাহিত্য ও সংস্কৃতি ইনস্টিটিউট)",
        pdfUrl: "https://api.juadmission.org/storage/uploads/2026-2027/circular/notice_1_1795271673ebce.pdf",
        appFee: "৮০০ টাকা (+ ১.২% সার্ভিস চার্জ)",
        mandatorySubject: "বাংলা ও ইংরেজি বিভাগে HSC-তে সংশ্লিষ্ট বিষয়ে ন্যূনতম A- (মাইনাস) গ্রেড",
        totalSeats: "৪০২টি (ছাত্র ২০১ [৫০%] + ছাত্রী ২০১ [৫০%])",
        examOrder: 6.15,
        examStartISO: "2027-01-10",
        examDate: "১০ – ২১ জানুয়ারি ২০২৭ (শুক্র, শনি ও ছুটি ব্যতীত) — সম্ভাব্য",
        examCenter: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২০",
        seats: {
          humanities: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          science: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          commerce: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম"
        },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "মানবিক: আলাদা ৩.০০ ও মোট ৬.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "বিজ্ঞান/বাণিজ্য/অন্যান্য: আলাদা ৩.৫০ ও মোট ৭.৫০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "বিজ্ঞান/বাণিজ্য/অন্যান্য: আলাদা ৩.৫০ ও মোট ৭.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৮০ প্রশ্নে ৯০ নম্বর + GPA ১০)",
          mcq: "৯০ নম্বর (৮০টি প্রশ্ন, প্রতি প্রশ্ন ১.১২৫)",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৫৫ মিনিট (+ OMR পূরণে ৫ মিনিট)",
          pass: "৯০ নম্বরের মধ্যে ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা", dist: "২০টি প্রশ্ন" },
            { name: "ইংরেজি", dist: "২০টি প্রশ্ন" },
            { name: "সাধারণ জ্ঞান ও বিভাগ সংশ্লিষ্ট অন্যান্য বিষয়", dist: "৪০টি প্রশ্ন" }
          ]
        },
        specialCondition: "সেকেন্ড টাইম পরীক্ষার সুযোগ রয়েছে। বিভাগভিত্তিক কোনো আসন ভাগ নেই; ছাত্র (৫০%) ও ছাত্রী (৫০%) আসনে স্কোরভিত্তিক সমন্বিত মেধাক্রমে নির্বাচন করা হবে। বাংলা ও ইংরেজি বিভাগে ভর্তির জন্য MCQ পরীক্ষার সংশ্লিষ্ট বিষয় অংশে ন্যূনতম ৫০% নম্বর পেতে হবে।"
      },
      {
        tabLabel: "C1 উপ-ইউনিট (নাটক ও চারুকলা)",
        unitName: "C1 উপ-ইউনিট (নাটক ও নাট্যতত্ত্ব বিভাগ এবং চারুকলা বিভাগ)",
        pdfUrl: "https://api.juadmission.org/storage/uploads/2026-2027/circular/notice_1_1795271673ebce.pdf",
        appFee: "৬০০ টাকা (+ ১.২% সার্ভিস চার্জ)",
        mandatorySubject: "সকল বিভাগ উন্মুক্ত (২০ নম্বরের ব্যবহারিক পরীক্ষা আবশ্যক)",
        totalSeats: "৬৪টি (ছাত্র ৩২ [৫০%] + ছাত্রী ৩২ [৫০%])",
        examOrder: 6.15,
        examStartISO: "2027-01-10",
        examDate: "১০ – ২১ জানুয়ারি ২০২৭ (শুক্র, শনি ও ছুটি ব্যতীত) — সম্ভাব্য",
        examCenter: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২০",
        seats: {
          humanities: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          science: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          commerce: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম"
        },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল বিভাগ: আলাদা ৩.০০ এবং মোট ৬.৫০" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল বিভাগ: আলাদা ৩.০০ এবং মোট ৬.৫০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল বিভাগ: আলাদা ৩.০০ এবং মোট ৬.৫০" }
        },
        marks: {
          total: "১২০ নম্বর (MCQ ৯০ + ব্যবহারিক ২০ + GPA ১০)",
          mcq: "৯০ নম্বর (৮০টি প্রশ্ন)",
          written: "ব্যবহারিক ২০ নম্বর",
          mcqRatio: 82,
          secRatio: 18,
          secType: "practical",
          duration: "৫৫ মিনিট (+ OMR পূরণে ৫ মিনিট)",
          pass: "MCQ-তে ন্যূনতম ৪০ এবং ২০ নম্বরের ব্যবহারিক পরীক্ষায় ন্যূনতম ৪০% নম্বর",
          mcqSubjects: [
            { name: "বাংলা", dist: "১০টি প্রশ্ন" },
            { name: "ইংরেজি", dist: "১০টি প্রশ্ন" },
            { name: "সাধারণ জ্ঞান", dist: "২০টি প্রশ্ন" },
            { name: "বিভাগ সংশ্লিষ্ট অন্যান্য বিষয়", dist: "৪০টি প্রশ্ন" }
          ],
          writtenSubjects: [
            { name: "ব্যবহারিক পরীক্ষা (নাটক ও নাট্যতত্ত্ব / চারুকলা)", dist: "২০ নম্বর" }
          ]
        },
        specialCondition: "নাটক ও নাট্যতত্ত্বে ২৮টি (ছাত্র ১৪, ছাত্রী ১৪) এবং চারুকলায় ৩৬টি (ছাত্র ১৮, ছাত্রী ১৮) আসন রয়েছে। C1 ইউনিটভুক্ত বিভাগসমূহে ভর্তিচ্ছুদের MCQ ও ব্যবহারিক পরীক্ষায় পৃথকভাবে পাস করতে হবে এবং ২০ নম্বরের ব্যবহারিক পরীক্ষায় ন্যূনতম ৪০% নম্বর পেতে হবে।"
      },
      {
        tabLabel: "E ইউনিট (বিজনেস)",
        unitName: "E ইউনিট (বিজনেস স্টাডিজ অনুষদ)",
        pdfUrl: "https://api.juadmission.org/storage/uploads/2026-2027/circular/notice_1_1795271673ebce.pdf",
        appFee: "৭০০ টাকা (+ ১.২% সার্ভিস চার্জ)",
        mandatorySubject: "বাণিজ্য/মানবিক: ইংরেজি ও হিসাববিজ্ঞান/গণিত/অর্থনীতিতে B; বিজ্ঞান: ইংরেজি ও গণিতে A-",
        totalSeats: "১৭৬টি (ছাত্র ৮৮ [৫০%] + ছাত্রী ৮৮ [৫০%])",
        examOrder: 6.15,
        examStartISO: "2027-01-10",
        examDate: "১০ – ২১ জানুয়ারি ২০২৭ (শুক্র, শনি ও ছুটি ব্যতীত) — সম্ভাব্য",
        examCenter: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২০",
        seats: {
          humanities: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          science: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          commerce: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম"
        },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "বাণিজ্য/মানবিক/অন্যান্য: আলাদা ৩.০০ ও মোট ৬.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "বিজ্ঞান: আলাদা ৩.৫০ ও মোট ৭.৫০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "বাণিজ্য/মানবিক/অন্যান্য: আলাদা ৩.০০ ও মোট ৬.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৮০ প্রশ্নে ৯০ নম্বর + GPA ১০)",
          mcq: "৯০ নম্বর (৮০টি প্রশ্ন)",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৫৫ মিনিট (+ OMR পূরণে ৫ মিনিট)",
          pass: "৯০ নম্বরের মধ্যে ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "ব্যবসায় শিক্ষা শাখা", dist: "বাংলা ২০, ইংরেজি ২০, হিসাববিজ্ঞান ২০, ব্যবস্থাপনা ২০" },
            { name: "বিজ্ঞান/মানবিক/সমমান শাখা", dist: "বাংলা ২০, ইংরেজি ২০, গণিত ও Analytical Ability ২০, বিজনেস জিকে ২০" }
          ]
        },
        specialCondition: "ব্যবসায় শিক্ষা এবং বিজ্ঞান/মানবিক শিক্ষার্থীদের জন্য আলাদা প্রশ্নপত্রে ৮০টি MCQ প্রশ্নে (মোট ৯০ নম্বর) পরীক্ষা অনুষ্ঠিত হলেও আসন বণ্টনে বিভাগভিত্তিক কোনো কোটা নেই; ছাত্র (৫০%) ও ছাত্রী (৫০%) আসনে স্কোরভিত্তিক সমন্বিত মেধাক্রমে ভর্তি হবে। সেকেন্ড টাইম সুযোগ রয়েছে।"
      },
      {
        tabLabel: "IBA-JU",
        unitName: "ইনস্টিটিউট অব বিজনেস অ্যাডমিনিস্ট্রেশন (IBA-JU)",
        pdfUrl: "https://api.juadmission.org/storage/uploads/2026-2027/circular/notice_1_1795271673ebce.pdf",
        appFee: "৬০০ টাকা (+ ১.২% সার্ভিস চার্জ)",
        mandatorySubject: "ইংরেজি এবং গণিত/পরিসংখ্যান/হিসাববিজ্ঞান/অর্থনীতি/ব্যবস্থাপনায় পৃথকভাবে ন্যূনতম B গ্রেড",
        totalSeats: "৭০টি (ছাত্র ৩৫ [৫০%] + ছাত্রী ৩৫ [৫০%])",
        examOrder: 6.15,
        examStartISO: "2027-01-10",
        examDate: "১০ – ২১ জানুয়ারি ২০২৭ (শুক্র, শনি ও ছুটি ব্যতীত) — সম্ভাব্য",
        examCenter: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২০",
        seats: {
          humanities: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          science: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম",
          commerce: "আলাদা কোটা নেই • স্কোরভিত্তিক সমন্বিত মেধাক্রম"
        },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "বাণিজ্য/মানবিক/অন্যান্য: আলাদা ৩.০০ ও মোট ৬.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.50, note: "বিজ্ঞান: আলাদা ৩.৫০ ও মোট ৭.৫০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "বাণিজ্য/মানবিক/অন্যান্য: আলাদা ৩.০০ ও মোট ৬.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৮০ প্রশ্নে ৯০ নম্বর + GPA ১০)",
          mcq: "৯০ নম্বর (৮০টি প্রশ্ন)",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৫৫ মিনিট (+ OMR পূরণে ৫ মিনিট)",
          pass: "৯০ নম্বরের মধ্যে ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা", dist: "০৫টি প্রশ্ন" },
            { name: "English", dist: "৩০টি প্রশ্ন" },
            { name: "Mathematical Aptitude and IQ", dist: "৩০টি প্রশ্ন" },
            { name: "সাম্প্রতিক ও বিশ্লেষণমূলক বিষয়", dist: "১৫টি প্রশ্ন" }
          ]
        },
        specialCondition: "IBA-JU ভর্তি পরীক্ষায় বাংলা অংশ ব্যতীত সম্পূর্ণ প্রশ্নপত্র ইংরেজিতে প্রণীত হবে। বিভাগভিত্তিক কোনো আসন কোটা নেই; ছাত্র (৫০%) ও ছাত্রী (৫০%) আসনে স্কোরভিত্তিক সমন্বিত মেধাক্রমে নির্বাচন করা হবে।"
      }
    ]
  },
  {
    id: "jnu",
    shortName: "জবি",
    fullName: "জগন্নাথ বিশ্ববিদ্যালয় (JnU)",
    summaryText: "B (কলা ও আইন), C (বাণিজ্য), D (সামাজিক বিজ্ঞান) ও E (চারুকলা)",
    appStatus: "closed",
    secondTime: false,
    applyOrder: 4,
    applyStartISO: "2026-11-25",
    applyEndISO: "2026-12-10",
    applyTimeline: "২৫ নভেম্বর – ১০ ডিসেম্বর ২০২৬ (আবেদন সময়সীমা শেষ)",
    applyNote: "আবেদন শেষ (প্রবেশপত্র: পরীক্ষার ১০ দিন আগে থেকে)",
    website: "https://admission.jnu.ac.bd/",
    generalCircularUrl: "https://jnuadmission.com/notices/35/pdf",
    applicationInstructionUrl: "https://jnuadmission.com/notices/34/pdf",
    helpline: "09611-773388",
    quotas: [
      { name: "মুক্তিযোদ্ধার সন্তান (FFQ)", value: "৫%" },
      { name: "ক্ষুদ্র নৃগোষ্ঠী (SEQ) ও হরিজন-দলিত (HDQ)", value: "১% (০.৬% + ০.৪%, বিভাগে সর্বোচ্চ ১ জন)" },
      { name: "প্রতিবন্ধী (PDQ)", value: "০.৫% (বিভাগে সর্বোচ্চ ১ জন)" },
      { name: "পোষ্য (WQ) ও খেলোয়াড় (SQ)", value: "প্রতি বিভাগে সর্বোচ্চ ১ জন" },
      { name: "কোটায় ন্যূনতম পাস নম্বর", value: "৭২-এর মধ্যে ২৪ (প্রতি বিষয়ে কমপক্ষে ৬)" }
    ],
    lastUpdated: "২৫ নভেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট (কলা ও আইন)",
        unitName: "B ইউনিট (কলা অনুষদ ও আইন অনুষদ)",
        pdfUrl: "https://jnuadmission.com/notices/35/pdf",
        appFee: "১,২০০ টাকা (bKash/Rocket/RupaliCash-এ ১,২১২ টাকা)",
        mandatorySubject: "আইন ও আইন ও ভূমি প্রশাসনে বাংলা ও ইংরেজিতে B; আধুনিক ভাষায় ইংরেজিতে A; বাংলায় বাংলায় B",
        totalSeats: "৮২৫টি",
        examOrder: 6.2,
        examStartISO: "2027-01-15",
        examDate: "১৫ জানুয়ারি ২০২৭ (শুক্রবার, সকাল ১০:০০ – ১১:০০)",
        examCenter: "বিভাগীয় শহর ঢাকা",
        negMark: "০.২৫",
        seats: {
          humanities: "৫১৬টি (সংগীত ৪২ ও নাট্যকলা ৩৭ সকল শাখায় উন্মুক্ত)",
          science: "৫৮টি (সংগীত ৪২ ও নাট্যকলা ৩৭ সকল শাখায় উন্মুক্ত)",
          commerce: "১৭২টি (বাণিজ্য ও অন্যান্য • সংগীত ও নাট্যকলা উন্মুক্ত)"
        },
        seatRatios: { humanities: 68, science: 9, commerce: 23 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.00, note: "সকল শাখা: আলাদা ন্যূনতম ৩.০০ এবং মোট ৬.০০" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.00, note: "সকল শাখা: আলাদা ন্যূনতম ৩.০০ এবং মোট ৬.০০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.00, note: "সকল শাখা: আলাদা ন্যূনতম ৩.০০ এবং মোট ৬.০০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৭২ + SSC ১০ + HSC ১৮)",
          mcq: "৭২ নম্বর (৯৬টি প্রশ্ন, প্রতি প্রশ্ন ০.৭৫)",
          written: "নেই (সংগীত ও নাট্যকলায় ৫০ নম্বরের ব্যবহারিক)",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "১ ঘণ্টা (সকাল ১০:০০ – ১১:০০)",
          pass: "মেধাতালিকায় অন্তর্ভুক্তির জন্য নির্ধারিত ন্যূনতম নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "বাংলা", dist: "২৪ নম্বর (৩২টি প্রশ্ন)" },
            { name: "ইংরেজি", dist: "২৪ নম্বর (৩২টি প্রশ্ন)" },
            { name: "সাধারণ জ্ঞান", dist: "২৪ নম্বর (৩২টি প্রশ্ন)" }
          ]
        },
        specialCondition: "শুধুমাত্র ২০২৬ ব্যাচের শিক্ষার্থীরা আবেদন করতে পারবে (সেকেন্ড টাইম নেই)। ইংরেজি বিভাগে ভর্তির জন্য ভর্তি পরীক্ষার ইংরেজি অংশে কমপক্ষে ৫০% নম্বর পেতে হবে। সংগীত ও নাট্যকলা বিভাগে MCQ-র পর ৫০ নম্বরের ব্যবহারিক পরীক্ষা নেওয়া হবে। পরীক্ষার হলে প্রবেশপত্রের সাথে Payment Slip সঙ্গে আনতে হবে।"
      },
      {
        tabLabel: "C ইউনিট (ব্যবসায় শিক্ষা)",
        unitName: "C ইউনিট (বিজনেস স্টাডিজ অনুষদ)",
        pdfUrl: "https://jnuadmission.com/notices/35/pdf",
        appFee: "১,২০০ টাকা (bKash/Rocket/RupaliCash-এ ১,২১২ টাকা)",
        mandatorySubject: "বাণিজ্য ও অন্যান্য শাখা উন্মুক্ত (বিভাগভিত্তিক আলাদা গ্রেড শর্ত নেই)",
        totalSeats: "৫৪৬টি",
        examOrder: 6.3,
        examStartISO: "2027-01-22",
        examDate: "২২ জানুয়ারি ২০২৭ (শুক্রবার, সকাল ১০:০০ – ১১:০০)",
        examCenter: "বিভাগীয় শহর ঢাকা",
        negMark: "০.২৫",
        seats: { humanities: "৩৪টি (মানবিক ও অন্যান্য)", science: "৩০টি", commerce: "৪৮২টি" },
        seatRatios: { humanities: 6, science: 6, commerce: 88 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল শাখা: আলাদা ন্যূনতম ৩.০০ এবং মোট ৬.৫০" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল শাখা: আলাদা ন্যূনতম ৩.০০ এবং মোট ৬.৫০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল শাখা: আলাদা ন্যূনতম ৩.০০ এবং মোট ৬.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৭২ + SSC ১০ + HSC ১৮)",
          mcq: "৭২ নম্বর (৯৬টি প্রশ্ন, প্রতি প্রশ্ন ০.৭৫)",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "১ ঘণ্টা (সকাল ১০:০০ – ১১:০০)",
          pass: "মেধাতালিকায় অন্তর্ভুক্তির জন্য নির্ধারিত ন্যূনতম নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "বাণিজ্য শাখা", dist: "ইংরেজি ২৪, গাণিতিক বুদ্ধিমত্তা ২৪, হিসাববিজ্ঞান ও ব্যবসায় নীতি ২৪" },
            { name: "অন্যান্য শাখা (বিজ্ঞান ও মানবিক)", dist: "ইংরেজি ২৪, গাণিতিক বুদ্ধিমত্তা ২৪, সাধারণ জ্ঞান ২৪" }
          ]
        },
        specialCondition: "শুধুমাত্র ২০২৬ ব্যাচের শিক্ষার্থীরা আবেদন করতে পারবে। বাণিজ্য শাখা ও অন্যান্য (বিজ্ঞান/মানবিক) শাখার শিক্ষার্থীদের জন্য আলাদা বিষয়ে পরীক্ষা নেওয়া হবে। পরীক্ষার হলে প্রবেশপত্রের সাথে Payment Slip অবশ্যই আনতে হবে।"
      },
      {
        tabLabel: "D ইউনিট (সামাজিক বিজ্ঞান)",
        unitName: "D ইউনিট (সামাজিক বিজ্ঞান অনুষদ)",
        pdfUrl: "https://jnuadmission.com/notices/35/pdf",
        appFee: "১,২০০ টাকা (bKash/Rocket/RupaliCash-এ ১,২১২ টাকা)",
        mandatorySubject: "অর্থনীতিতে গণিত/অর্থনীতি/পরিসংখ্যান/হিসাববিজ্ঞানে B; রাষ্ট্রবিজ্ঞান, সমাজবিজ্ঞান, সমাজকর্ম ও ফিল্মে বাংলা ও ইংরেজিতে A-",
        totalSeats: "৬৩৫টি",
        examOrder: 6.4,
        examStartISO: "2027-01-23",
        examDate: "২৩ জানুয়ারি ২০২৭ (শনিবার, সকাল ১০:০০ – ১১:০০)",
        examCenter: "বিভাগীয় শহর ঢাকা",
        negMark: "০.২৫",
        seats: {
          humanities: "৪৬৭টি (ফিল্ম অ্যান্ড টেলিভিশন ৩২টি সকল শাখায় উন্মুক্ত)",
          science: "১০০টি (ফিল্ম অ্যান্ড টেলিভিশন ৩২টি সকল শাখায় উন্মুক্ত)",
          commerce: "৩৬টি (বাণিজ্য ও অন্যান্য • ফিল্ম অ্যান্ড টেলিভিশন উন্মুক্ত)"
        },
        seatRatios: { humanities: 77, science: 17, commerce: 6 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.00, note: "সকল শাখা: আলাদা ন্যূনতম ৩.০০ এবং মোট ৬.০০" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.00, note: "সকল শাখা: আলাদা ন্যূনতম ৩.০০ এবং মোট ৬.০০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.00, note: "সকল শাখা: আলাদা ন্যূনতম ৩.০০ এবং মোট ৬.০০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৭২ + SSC ১০ + HSC ১৮)",
          mcq: "৭২ নম্বর (৯৬টি প্রশ্ন, প্রতি প্রশ্ন ০.৭৫)",
          written: "নেই (ফিল্ম অ্যান্ড টেলিভিশনে ৫০ নম্বরের ব্যবহারিক)",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "১ ঘণ্টা (সকাল ১০:০০ – ১১:০০)",
          pass: "মেধাতালিকায় অন্তর্ভুক্তির জন্য নির্ধারিত ন্যূনতম নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "বাংলা", dist: "২৪ নম্বর (৩২টি প্রশ্ন)" },
            { name: "ইংরেজি", dist: "২৪ নম্বর (৩২টি প্রশ্ন)" },
            { name: "গাণিতিক বুদ্ধিমত্তা ও সাধারণ জ্ঞান", dist: "২৪ নম্বর (৩২টি প্রশ্ন)" }
          ]
        },
        specialCondition: "শুধুমাত্র ২০২৬ ব্যাচের শিক্ষার্থীরা আবেদন করতে পারবে। ফিল্ম অ্যান্ড টেলিভিশন বিভাগে ভর্তিচ্ছুদের MCQ-র পর ৫০ নম্বরের ব্যবহারিক পরীক্ষায় অংশ নিতে হবে। পরীক্ষার হলে প্রবেশপত্রের সাথে Payment Slip অবশ্যই সঙ্গে আনতে হবে।"
      },
      {
        tabLabel: "E ইউনিট (চারুকলা)",
        unitName: "E ইউনিট (চারুকলা অনুষদ — ড্রইং অ্যান্ড পেইন্টিং, প্রিন্টমেকিং, ত্রিমাত্রিক শিল্প ও নকশা)",
        pdfUrl: "https://jnuadmission.com/notices/35/pdf",
        appFee: "১,৫০০ টাকা (bKash/Rocket/RupaliCash-এ ১,৫১৫ টাকা)",
        mandatorySubject: "সকল শাখা ও প্রাক-বিএফএ সার্টিফিকেটধারীদের জন্য উন্মুক্ত (ড্রইং পরীক্ষা আবশ্যক)",
        totalSeats: "৬৩টি (প্রতি বিভাগে ২১টি করে)",
        examOrder: 6.1,
        examStartISO: "2027-01-08",
        examDate: "৮ জানুয়ারি ২০২৭ (শুক্রবার, সকাল ১০:০০ – ১১:৩০)",
        examCenter: "বিভাগীয় শহর ঢাকা",
        negMark: "০.২৫",
        seats: { humanities: "৬৩টি (সকল শাখা উন্মুক্ত)", science: "৬৩টি (সকল শাখা উন্মুক্ত)", commerce: "৬৩টি (সকল শাখা উন্মুক্ত)" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 2.75, hsc: 2.75, total: 5.50, note: "সকল শাখা: আলাদা ন্যূনতম ২.৭৫ এবং মোট ৫.৫০" },
          science: { ssc: 2.75, hsc: 2.75, total: 5.50, note: "সকল শাখা: আলাদা ন্যূনতম ২.৭৫ এবং মোট ৫.৫০" },
          commerce: { ssc: 2.75, hsc: 2.75, total: 5.50, note: "সকল শাখা: আলাদা ন্যূনতম ২.৭৫ এবং মোট ৫.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (ড্রইং ৪৫ + MCQ ২৭ + SSC ১০ + HSC ১৮)",
          mcq: "২৭ নম্বর (৩৬টি প্রশ্ন, প্রতি বিষয়ে ৯ নম্বর)",
          written: "ড্রইং (ব্যবহারিক) ৪৫ নম্বর",
          mcqRatio: 38,
          secRatio: 62,
          secType: "practical",
          duration: "১ ঘণ্টা ৩০ মিনিট (সকাল ১০:০০ – ১১:৩০)",
          pass: "MCQ ও ড্রইং পরীক্ষায় আলাদাভাবে নির্ধারিত পাস নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "বাংলা", dist: "৯ নম্বর (১২টি প্রশ্ন)" },
            { name: "ইংরেজি", dist: "৯ নম্বর (১২টি প্রশ্ন)" },
            { name: "সাধারণ জ্ঞান", dist: "৯ নম্বর (১২টি প্রশ্ন)" }
          ],
          writtenSubjects: [
            { name: "ড্রইং (ব্যবহারিক পরীক্ষা)", dist: "৪৫ নম্বর" }
          ]
        },
        specialCondition: "শুধুমাত্র ২০২৬ ব্যাচের শিক্ষার্থী এবং জাতীয় বিশ্ববিদ্যালয় থেকে প্রাক-বিএফএ সার্টিফিকেটধারীরা আবেদন করতে পারবে। পরীক্ষার হলে প্রবেশপত্রের সাথে Payment Slip অবশ্যই সঙ্গে আনতে হবে।"
      }
    ]
  },
  {
    id: "bup",
    shortName: "বিইউপি",
    fullName: "বাংলাদেশ ইউনিভার্সিটি অব প্রফেশনালস (BUP)",
    summaryText: "FASS, FBS ও FSSS অনুষদসমূহ • আবেদন: ০১ ডিসে – ০৫ জানু",
    appStatus: "open",
    secondTime: true,
    applyOrder: 5,
    applyStartISO: "2026-12-01",
    applyEndISO: "2027-01-05",
    applyTimeline: "০১ ডিসেম্বর ২০২৬ – ০৫ জানুয়ারি ২০২৭ (প্রবেশপত্র: ১১ জানুয়ারি থেকে)",
    applyNote: "আবেদন চলমান (শেষ সময়: ৫ জানুয়ারি)",
    website: "https://admission.bup.edu.bd/",
    generalCircularUrl: "https://admission.bup.edu.bd/Upload/Notices/BUP%20Admission%20Advertisement%202026-2027.pdf",
    helpline: "09666790790",
    centralOffice: {
      title: "বিইউপি ভর্তি হেল্প ডেস্ক (০১ ডিসে – ০৫ জানু, সকাল ৯টা – বিকাল ৫টা)",
      phones: [
        { label: "ফোন ১", number: "09666790790" },
        { label: "ফোন ২", number: "01769028540" },
        { label: "ফোন ৩", number: "01769028541" }
      ],
      email: "admission@bup.edu.bd",
      address: "মিরপুর সেনানিবাস, ঢাকা-১২১৬ (যোগ্য প্রার্থীদের তালিকা: ১০ জানুয়ারি, প্রবেশপত্র: ১১ জানুয়ারি ২০২৭)।"
    },
    lastUpdated: "১৩ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "FASS (কলা ও সমাজবিজ্ঞান)",
        unitName: "FASS (কলা ও সামাজিক বিজ্ঞান অনুষদ)",
        pdfUrl: "https://admission.bup.edu.bd/Upload/Notices/BUP%20Admission%20Advertisement%202026-2027.pdf",
        appFee: "১,২০০ টাকা",
        mandatorySubject: "English-এ SSC ও HSC উভয়টিতে A-; Economics-এ Econ/Acc/Stat/H.Math-এ A-; Disaster Mgmt-এ HSC H.Math/Stat-এ A-",
        totalSeats: "৩৫০টি",
        examOrder: 6.25,
        examStartISO: "2027-01-16",
        examDate: "১৬ জানুয়ারি ২০২৭ (শনিবার, সকাল ১০:৩০ – ১১:৩০)",
        examCenter: "শুধুমাত্র ঢাকা শহর",
        negMark: "০.৫০",
        seats: { humanities: "৩৫০টি (সমন্বিত মেধাক্রম)", science: "৩৫০টি (সমন্বিত মেধাক্রম)", commerce: "৩৫০টি (সমন্বিত মেধাক্রম)" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "মানবিক: SSC ও HSC মিলিয়ে মোট জিপিএ ৭.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "বিজ্ঞান: SSC ও HSC মিলিয়ে মোট জিপিএ ৮.০০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "ব্যবসায় শিক্ষা: SSC ও HSC মিলিয়ে মোট জিপিএ ৮.০০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৫৫% + HSC নম্বর ২৫% + SSC নম্বর ২০%)",
          mcq: "১০০ নম্বর",
          written: "নেই (শুধু MCQ)",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "১ ঘণ্টা (সকাল ১০:৩০ – ১১:৩০)",
          pass: "ইংরেজিতে ন্যূনতম ৪০% নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "English", dist: "৪০ নম্বর" },
            { name: "General Knowledge", dist: "৪০ নম্বর" },
            { name: "Bangla", dist: "২০ নম্বর" }
          ]
        },
        specialCondition: "সেকেন্ড টাইম (২০২৫ ও ২০২৬ ব্যাচ) পরীক্ষার সুযোগ রয়েছে। মেধাস্কোরে জিপিএ-র পরিবর্তে SSC ও HSC-এর মোট প্রাপ্ত নম্বরের শতাংশ (২০% ও ২৫%) এবং MCQ পরীক্ষার ৫৫% নম্বর গণনা করা হবে। ক্যালকুলেটর নিষিদ্ধ।"
      },
      {
        tabLabel: "FBS (বিজনেস স্টাডিজ)",
        unitName: "FBS (বিজনেস স্টাডিজ অনুষদ — BBA-General ও অন্যান্য ৪ বিভাগ)",
        pdfUrl: "https://admission.bup.edu.bd/Upload/Notices/BUP%20Admission%20Advertisement%202026-2027.pdf",
        appFee: "১,২০০ টাকা (BBA-General-এর জন্য আলাদা ১,২০০ টাকা)",
        mandatorySubject: "সকল বিভাগের জন্য উন্মুক্ত (BBA-General ও অন্য ৪ বিভাগের আলাদা শিফট)",
        totalSeats: "৫০০টি",
        examOrder: 6.45,
        examStartISO: "2027-01-23",
        examDate: "২৩ জানুয়ারি ২০২৭ (সকাল ১০:৩০ ও বিকাল ০৩:৩০)",
        examCenter: "শুধুমাত্র ঢাকা শহর",
        negMark: "০.৫০",
        seats: { humanities: "৫০০টি (সকল বিভাগ উন্মুক্ত)", science: "৫০০টি (সকল বিভাগ উন্মুক্ত)", commerce: "৫০০টি (সকল বিভাগ উন্মুক্ত)" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 7.50, note: "মানবিক: SSC ও HSC মিলিয়ে মোট জিপিএ ৭.৫০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.50, note: "বিজ্ঞান: SSC ও HSC মিলিয়ে মোট জিপিএ ৮.৫০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "ব্যবসায় শিক্ষা: SSC ও HSC মিলিয়ে মোট জিপিএ ৮.০০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৭৫ নম্বরের ৫৫% + HSC ২৫% + SSC ২০%)",
          mcq: "৭৫ নম্বর",
          written: "নেই (শুধু MCQ)",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "১ ঘণ্টা",
          pass: "ইংরেজিতে ন্যূনতম ৪০% নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "BBA-General (সকল শাখা — বিকাল ৩:৩০)", dist: "English ২৫, Math & Analytical ৪০, GK ১০" },
            { name: "অন্য ৪ বিভাগ (ব্যবসায় শিক্ষা — সকাল ১০:৩০)", dist: "English ২৫, Business Org & Mgmt ৪০, GK ১০" },
            { name: "অন্য ৪ বিভাগ (বিজ্ঞান ও মানবিক — সকাল ১০:৩০)", dist: "English ২৫, Math & Analytical ৪০, GK ১০" }
          ]
        },
        specialCondition: "Finance & Banking, Marketing, AIS এবং Management Studies বিভাগের পরীক্ষা সকাল ১০:৩০–১১:৩০ এবং BBA-General প্রোগ্রামের পরীক্ষা বিকাল ০৩:৩০–০৪:৩০ পর্যন্ত অনুষ্ঠিত হবে (উভয় ক্ষেত্রে আলাদা ১,২০০ টাকা ফি প্রযোজ্য)। সেকেন্ড টাইম সুযোগ রয়েছে।"
      },
      {
        tabLabel: "FSSS (নিরাপত্তা ও কৌশলগত)",
        unitName: "FSSS (নিরাপত্তা ও কৌশলগত অধ্যয়ন অনুষদ — IR, LLB, MCJ, Peace Studies)",
        pdfUrl: "https://admission.bup.edu.bd/Upload/Notices/BUP%20Admission%20Advertisement%202026-2027.pdf",
        appFee: "১,২০০ টাকা",
        mandatorySubject: "সকল বিভাগের জন্য উন্মুক্ত (IR, LLB, MCJ ও Peace Studies)",
        totalSeats: "২০০টি",
        examOrder: 6.35,
        examStartISO: "2027-01-22",
        examDate: "২২ জানুয়ারি ২০২৭ (শুক্রবার, বিকাল ০৩:৩০ – ০৪:৩০)",
        examCenter: "শুধুমাত্র ঢাকা শহর",
        negMark: "০.৫০",
        seats: { humanities: "২০০টি (সকল বিভাগ উন্মুক্ত)", science: "২০০টি (সকল বিভাগ উন্মুক্ত)", commerce: "২০০টি (সকল বিভাগ উন্মুক্ত)" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "মানবিক: SSC ও HSC মিলিয়ে মোট জিপিএ ৮.০০" },
          science: { ssc: 3.50, hsc: 3.50, total: 8.50, note: "বিজ্ঞান: SSC ও HSC মিলিয়ে মোট জিপিএ ৮.৫০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 8.00, note: "ব্যবসায় শিক্ষা: SSC ও HSC মিলিয়ে মোট জিপিএ ৮.০০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৫৫% + HSC নম্বর ২৫% + SSC নম্বর ২০%)",
          mcq: "১০০ নম্বর",
          written: "নেই (শুধু MCQ)",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "১ ঘণ্টা (বিকাল ০৩:৩০ – ০৪:৩০)",
          pass: "ইংরেজিতে ন্যূনতম ৪০% নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "English", dist: "৪০ নম্বর" },
            { name: "General Knowledge", dist: "৪০ নম্বর" },
            { name: "Bangla", dist: "২০ নম্বর" }
          ]
        },
        specialCondition: "International Relations, LLB (Hons), Mass Communication & Journalism এবং Peace, Conflict and Human Rights Studies বিভাগে ভর্তির জন্য সেকেন্ড টাইম (২০২৫ ও ২০২৬ ব্যাচ) সুযোগ রয়েছে। ক্যালকুলেটর ব্যবহার নিষিদ্ধ।"
      }
    ]
  },
  {
    id: "cu",
    shortName: "চবি",
    fullName: "চট্টগ্রাম বিশ্ববিদ্যালয় (CU)",
    summaryText: "B, B1, B2, C, D ও D1 উপ-ইউনিটসমূহ • আবেদন: ১০ ডিসে – ১০ জানু",
    appStatus: "open",
    secondTime: true,
    applyOrder: 6,
    applyStartISO: "2026-12-10",
    applyEndISO: "2027-01-10",
    applyTimeline: "১০ ডিসেম্বর ২০২৬ (বিকেল ৪টা) – ১০ জানুয়ারি ২০২৭ (ফি: ১২ জানুয়ারি পর্যন্ত)",
    website: "https://admission.cu.ac.bd/",
    generalCircularUrl: "https://admission.cu.ac.bd/admission-circular",
    applicationInstructionUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
    helpline: "01555-555140",
    centralOffice: {
      title: "চবি কেন্দ্রীয় ভর্তি হেল্পলাইন (সকাল ৯টা – সন্ধ্যা ৭টা)",
      phones: [
        { label: "হেল্পলাইন ১", number: "01555555140" },
        { label: "হেল্পলাইন ২", number: "01555555141" },
        { label: "হেল্পলাইন ৩", number: "01556570077" }
      ],
      email: "admission@cu.ac.bd",
      address: "রেজিস্ট্রার ভবন, চট্টগ্রাম বিশ্ববিদ্যালয় (GCE সমতা নিরূপণ: ১০ ডিসে – ৫ জানু, ফি ১,০১০ টাকা)।"
    },
    lastUpdated: "১০ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট (কলা)",
        unitName: "B ইউনিট (কলা ও মানববিদ্যা অনুষদ)",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "B / B1 / B2 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন", number: "01555555136" }
          ]
        },
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "কলা ও মানববিদ্যা অনুষদের ৯টি বিষয় (সকল বিভাগের জন্য উন্মুক্ত; সেকেন্ড টাইমে ৩ নম্বর কাটা)",
        totalSeats: "৬৯০টি (সাধারণ)",
        examOrder: 13,
        examStartISO: "2027-02-05",
        examDate: "৫ ফেব্রুয়ারি ২০২৭ (শুক্রবার, সকাল ১০:৩০)",
        examCenter: "চট্টগ্রাম, ঢাকা ও রাজশাহী",
        negMark: "০.২৫",
        seats: { humanities: "৬৯০টি (সকল বিভাগের জন্য উন্মুক্ত)", science: "সকল বিভাগের জন্য উন্মুক্ত", commerce: "সকল বিভাগের জন্য উন্মুক্ত" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 2.50, total: 6.50, note: "মানবিক: মোট ৬.৫০ (SSC ৩.০০, HSC ২.৫০)" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "বিজ্ঞান: মোট ৭.০০ (SSC ৩.৫০, HSC ৩.০০)" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "বাণিজ্য: মোট ৭.০০ (SSC ৩.৫০, HSC ৩.০০)" }
        },
        marks: {
          total: "১২০ নম্বর (MCQ ১০০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "MCQ অংশে ন্যূনতম পাস নম্বর ৪০",
          mcqSubjects: [
            { name: "বাংলা বা ঐচ্ছিক ইংরেজি", dist: "প্রসপেক্টাস অনুযায়ী" },
            { name: "ইংরেজি", dist: "প্রসপেক্টাস অনুযায়ী" },
            { name: "সাধারণ জ্ঞান", dist: "প্রসপেক্টাস অনুযায়ী" }
          ]
        },
        specialCondition: "SSC ২০২৩/২০২৪ এবং HSC ২০২৫/২০২৬ ব্যাচ আবেদন করতে পারবে। অনিয়মিত/সেকেন্ড টাইম শিক্ষার্থীদের মেধাস্কোর থেকে ৩ নম্বর কাটা যাবে।"
      },
      {
        tabLabel: "B1 উপ-ইউনিট (চারুকলা)",
        unitName: "B1 উপ-ইউনিট (চারুকলা, নাট্যকলা ও সংগীত)",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "B / B1 / B2 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন", number: "01555555136" }
          ]
        },
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "সকল বিভাগ উন্মুক্ত (২০ নম্বরের ব্যবহারিক পরীক্ষা বাধ্যতামূলক)",
        totalSeats: "১৪০টি (সাধারণ)",
        examOrder: 11,
        examStartISO: "2027-02-03",
        examDate: "৩ ফেব্রুয়ারি ২০২৭ (বুধবার, সকাল ১০:৩০)",
        examCenter: "শুধুমাত্র চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২৫",
        seats: { humanities: "১৪০টি (সকল বিভাগ উন্মুক্ত)", science: "১৪০টি (সকল বিভাগ উন্মুক্ত)", commerce: "১৪০টি (সকল বিভাগ উন্মুক্ত)" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 2.50, total: 6.50, note: "মানবিক: মোট ৬.৫০ (SSC ৩.০০, HSC ২.৫০)" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "বিজ্ঞান: মোট ৭.০০ (SSC ৩.৫০, HSC ৩.০০)" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "বাণিজ্য: মোট ৭.০০ (SSC ৩.৫০, HSC ৩.০০)" }
        },
        marks: {
          total: "১৪০ নম্বর (MCQ ১০০ + ব্যবহারিক ২০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "ব্যবহারিক ২০ নম্বর",
          mcqRatio: 83,
          secRatio: 17,
          secType: "practical",
          duration: "৬০ মিনিট",
          pass: "MCQ-তে ৪০ এবং ২০ নম্বরের ব্যবহারিক পরীক্ষায় ন্যূনতম পাস নম্বর ৮",
          mcqSubjects: [
            { name: "MCQ পরীক্ষা (সাধারণ)", dist: "১০০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "ব্যবহারিক পরীক্ষা (চারুকলা / নাট্যকলা / সংগীত)", dist: "২০ নম্বর (পাস ৮)" }
          ]
        },
        specialCondition: "এই উপ-ইউনিটের পরীক্ষা শুধু চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাসে অনুষ্ঠিত হবে। ব্যবহারিক পরীক্ষার জন্য নির্ধারিত পে-অর্ডার/ব্যাংক ড্রাফটের নির্দেশনা অনুসরণ করতে হবে। সেকেন্ড টাইমে ৩ নম্বর কাটা যাবে।"
      },
      {
        tabLabel: "B2 উপ-ইউনিট (আরবি ও ই.স্টাডিজ)",
        unitName: "B2 উপ-ইউনিট (আরবি, ইসলামিক স্টাডিজ ও পালি)",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "B / B1 / B2 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন", number: "01555555136" }
          ]
        },
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "আরবি, ইসলামিক স্টাডিজ ও পালি বিভাগ (সকল শাখা উন্মুক্ত)",
        totalSeats: "২৭০টি (সাধারণ)",
        examOrder: 12,
        examStartISO: "2027-02-04",
        examDate: "৪ ফেব্রুয়ারি ২০২৭ (বৃহস্পতিবার, সকাল ১০:৩০)",
        examCenter: "শুধুমাত্র চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২৫",
        seats: { humanities: "২৭০টি (সকল বিভাগ উন্মুক্ত)", science: "সকল বিভাগ উন্মুক্ত (২৭০টি)", commerce: "সকল বিভাগ উন্মুক্ত (২৭০টি)" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 2.50, total: 6.50, note: "মানবিক/মাদ্রাসা: মোট ৬.৫০" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "বিজ্ঞান: মোট ৭.০০" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "বাণিজ্য: মোট ৭.০০" }
        },
        marks: {
          total: "১২০ নম্বর (MCQ ১০০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা, ইংরেজি ও সংশ্লিষ্ট বিষয়ভিত্তিক MCQ", dist: "১০০ নম্বর" }
          ]
        },
        specialCondition: "পরীক্ষা শুধু চবি ক্যাম্পাসে অনুষ্ঠিত হবে। SSC ২০২৩/২০২৪ এবং HSC ২০২৫/২০২৬ ব্যাচ আবেদনযোগ্য (সেকেন্ড টাইমে ৩ নম্বর কাটা যাবে)।"
      },
      {
        tabLabel: "C ইউনিট (ব্যবসায়)",
        unitName: "C ইউনিট (ব্যবসায় প্রশাসন অনুষদ - BBA)",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "C ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন", number: "01555555137" }
          ]
        },
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "ব্যবসায় প্রশাসন অনুষদের অধীন বিবিএ (BBA) প্রোগ্রাম",
        totalSeats: "৫৪০টি (সাধারণ)",
        examOrder: 10,
        examStartISO: "2027-01-29",
        examDate: "২৯ জানুয়ারি ২০২৭ (শুক্রবার, সকাল ১০:৩০)",
        examCenter: "চট্টগ্রাম, ঢাকা ও রাজশাহী",
        negMark: "০.২৫ (২ নম্বরের প্রশ্নে ০.৫০)",
        seats: { humanities: "অ-বাণিজ্য কোটা", science: "অ-বাণিজ্য কোটা", commerce: "৫৪০টি (বাণিজ্য, মানবিক ও বিজ্ঞান)" },
        seatRatios: { humanities: 20, science: 20, commerce: 60 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.00, total: 6.50, note: "মানবিক: SSC ৩.৫০, HSC ৩.০০ এবং মোট ৬.৫০" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "বিজ্ঞান: SSC ৩.৫০, HSC ৩.০০ এবং মোট ৭.০০" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 6.50, note: "বাণিজ্য: SSC ৩.৫০, HSC ৩.০০ এবং মোট ৬.৫০" }
        },
        marks: {
          total: "১২০ নম্বর (MCQ ১০০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "ইংরেজি, বিশ্লেষণ দক্ষতা ও সমস্যা সমাধান (বিভাগ অনুযায়ী)", dist: "১০০ নম্বর" }
          ]
        },
        specialCondition: "C ইউনিটে ২ নম্বরের প্রশ্নের ভুল উত্তরে ০.৫০ নম্বর এবং ১ নম্বরের প্রশ্নে ০.২৫ নম্বর কাটা যাবে। সেকেন্ড টাইমে ৩ নম্বর কাটা যাবে।"
      },
      {
        tabLabel: "D ইউনিট (সমাজবিজ্ঞান)",
        unitName: "D ইউনিট (সমাজবিজ্ঞান, আইন, শিক্ষা, ভূগোল ও মনোবিজ্ঞান)",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "D / D1 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন ১", number: "01555555138" },
            { label: "হেল্পলাইন ২", number: "01555555139" }
          ]
        },
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "সকল বিভাগ উন্মুক্ত (ভূগোল ও পরিবেশবিদ্যা এবং মনোবিজ্ঞান বিভাগে শাখাগত শর্ত প্রযোজ্য)",
        totalSeats: "৮৭২টি (সাধারণ)",
        examOrder: 14,
        examStartISO: "2027-02-06",
        examDate: "৬ ফেব্রুয়ারি ২০২৭ (শনিবার, সকাল ১০:৩০)",
        examCenter: "চট্টগ্রাম, ঢাকা ও রাজশাহী",
        negMark: "০.২৫",
        seats: { humanities: "৮৭২টি (সকল বিভাগ উন্মুক্ত)", science: "সকল বিভাগ উন্মুক্ত", commerce: "সকল বিভাগ উন্মুক্ত" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "সকল বিভাগ: SSC ৩.৫০, HSC ৩.০০ এবং মোট ৭.০০" },
          science: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "সকল বিভাগ: SSC ৩.৫০, HSC ৩.০০ এবং মোট ৭.০০" },
          commerce: { ssc: 3.50, hsc: 3.00, total: 7.00, note: "সকল বিভাগ: SSC ৩.৫০, HSC ৩.০০ এবং মোট ৭.০০" }
        },
        marks: {
          total: "১২০ নম্বর (MCQ ১০০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা, ইংরেজি, বিশ্লেষণ দক্ষতা ও সাধারণ জ্ঞান / গণিত / অর্থনীতি", dist: "১০০ নম্বর" }
          ]
        },
        specialCondition: "সব বিভাগের শিক্ষার্থীরা আবেদন করতে পারবে। তবে ভূগোল ও পরিবেশবিদ্যা এবং মনোবিজ্ঞান বিভাগের জন্য নির্দিষ্ট শাখাগত শর্ত রয়েছে। সেকেন্ড টাইম শিক্ষার্থীদের মোট নম্বর থেকে ৩ নম্বর কাটা যাবে।"
      },
      {
        tabLabel: "D1 উপ-ইউনিট (স্পোর্টস)",
        unitName: "D1 উপ-ইউনিট (ফিজিক্যাল এডুকেশন অ্যান্ড স্পোর্টস সায়েন্স)",
        pdfUrl: "https://cu-admission.sgp1.digitaloceanspaces.com/storage/documents/Admission_Prospectus_2026-2027.pdf",
        unitHelpline: {
          title: "D / D1 ইউনিট হেল্পলাইন",
          phones: [
            { label: "হেল্পলাইন ১", number: "01555555138" },
            { label: "হেল্পলাইন ২", number: "01555555139" }
          ]
        },
        appFee: "১,০০০ টাকা (প্রসেসিং ফিসহ)",
        mandatorySubject: "সকল বিভাগ উন্মুক্ত (৩০ নম্বরের ফিল্ড টেস্ট ও ২০ নম্বরের সনদ মূল্যায়ন)",
        totalSeats: "৪০টি (সাধারণ)",
        examOrder: 15,
        examStartISO: "2027-02-08",
        examDate: "৮ ফেব্রুয়ারি ২০২৭ (সোমবার, সকাল ১০:৩০)",
        examCenter: "শুধুমাত্র চট্টগ্রাম বিশ্ববিদ্যালয় ক্যাম্পাস",
        negMark: "০.২৫",
        seats: { humanities: "৪০টি (সকল বিভাগ উন্মুক্ত)", science: "৪০টি (সকল বিভাগ উন্মুক্ত)", commerce: "৪০টি (সকল বিভাগ উন্মুক্ত)" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 2.50, hsc: 2.00, total: 5.50, note: "সকল বিভাগ: SSC ২.৫০, HSC ২.০০ এবং মোট ৫.৫০" },
          science: { ssc: 2.50, hsc: 2.00, total: 5.50, note: "সকল বিভাগ: SSC ২.৫০, HSC ২.০০ এবং মোট ৫.৫০" },
          commerce: { ssc: 2.50, hsc: 2.00, total: 5.50, note: "সকল বিভাগ: SSC ২.৫০, HSC ২.০০ এবং মোট ৫.৫০" }
        },
        marks: {
          total: "১৭০ নম্বর (MCQ ১০০ + ফিল্ড টেস্ট ৩০ + সনদ ২০ + GPA ২০)",
          mcq: "১০০ নম্বর",
          written: "ফিল্ড টেস্ট ৩০ + সনদ ২০",
          mcqRatio: 67,
          secRatio: 33,
          secType: "practical",
          duration: "৬০ মিনিট",
          pass: "MCQ অংশে ন্যূনতম পাস নম্বর ৩৫",
          mcqSubjects: [
            { name: "MCQ পরীক্ষা (পাস নম্বর ৩৫)", dist: "১০০ নম্বর" }
          ],
          writtenSubjects: [
            { name: "ফিল্ড টেস্ট (ব্যবহারিক)", dist: "৩০ নম্বর" },
            { name: "খেলাধুলার সনদ মূল্যায়ন", dist: "২০ নম্বর" }
          ]
        },
        specialCondition: "পরীক্ষা শুধু চবি ক্যাম্পাসে অনুষ্ঠিত হবে এবং ব্যবহারিক পরীক্ষার জন্য নির্ধারিত পে-অর্ডার/ব্যাংক ড্রাফটের নির্দেশনা অনুসরণ করতে হবে।"
      }
    ]
  },
  {
    id: "ku",
    shortName: "খুবি",
    fullName: "খুলনা বিশ্ববিদ্যালয় (KU)",
    summaryText: "C ইউনিট (মানবিক ও আইন) এবং D ইউনিট (বিবিএ) • আবেদন: ১০ ডিসে – ১০ জানু",
    appStatus: "open",
    secondTime: true,
    applyOrder: 7,
    applyStartISO: "2026-12-10",
    applyEndISO: "2027-01-10",
    applyTimeline: "১০ ডিসেম্বর ২০২৬ – ১০ জানুয়ারি ২০২৭ (পরীক্ষা: ৪ ও ৫ ফেব্রুয়ারি ২০২৭)",
    applyNote: "আবেদন চলমান (শেষ সময়: ১০ জানুয়ারি)",
    website: "https://admission.ku.ac.bd/",
    generalCircularUrl: "https://admission.ku.ac.bd/",
    helpline: "02-477734140",
    centralOffice: {
      title: "খুবি রেজিস্ট্রার অফিস / ভর্তি তথ্য",
      phones: [
        { label: "অফিস ফোন (PABX: 5004)", number: "02-477734140" },
        { label: "সহায়তা সেল", number: "01534-296430" }
      ],
      email: "office@registrar.ku.ac.bd",
      address: "খুলনা বিশ্ববিদ্যালয়, খুলনা-৯২০৮, বাংলাদেশ (ফলাফল: ২২ ফেব্রুয়ারি ২০২৭)।"
    },
    lastUpdated: "১৩ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "C ইউনিট (কলা ও মানবিক)",
        unitName: "C ইউনিট (কলা ও মানবিক, সামাজিক বিজ্ঞান, আইন, শিক্ষা ও চারুকলা — ১২ ডিসিপ্লিন)",
        pdfUrl: "https://admission.ku.ac.bd/",
        appFee: "ডায়নামিক ফি (অনলাইন পোর্টাল অনুযায়ী)",
        mandatorySubject: "সকল বিভাগের জন্য উন্মুক্ত (চারুকলায় Drawing ও Printmaking/Sculpture-এ অঙ্কন পরীক্ষা আবশ্যক)",
        totalSeats: "৪১৫টি (১২টি ডিসিপ্লিন)",
        examOrder: 13.1,
        examStartISO: "2027-02-05",
        examDate: "৫ ফেব্রুয়ারি ২০২৭ (শুক্রবার)",
        examCenter: "খুলনা বিশ্ববিদ্যালয় (বিস্তারিত প্রবেশপত্রে)",
        negMark: "০.২৫",
        seats: {
          humanities: "কলা ও মানবিক (বাংলা ৪৫, ইংরেজি ৪৫, ইতিহাস ৪০), চারুকলা (৬০) ও শিক্ষা (২৫)",
          science: "সমাজবিজ্ঞান, অর্থনীতি, উন্নয়ন অধ্যয়ন, গণযোগাযোগ (৪০×৪ = ১৬০) ও আইন (৪০) উন্মুক্ত",
          commerce: "সকল বিভাগে উন্মুক্ত মোট ৪১৫টি আসন"
        },
        seatRatios: { humanities: 50, science: 25, commerce: 25 },
        gpa: {
          humanities: { ssc: 3.50, hsc: 3.50, total: 7.00, note: "সকল শাখা: মোট GPA ≥ ৭.০০" },
          science: { ssc: 3.50, hsc: 3.50, total: 7.00, note: "সকল শাখা: মোট GPA ≥ ৭.০০" },
          commerce: { ssc: 3.50, hsc: 3.50, total: 7.00, note: "সকল শাখা: মোট GPA ≥ ৭.০০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৬০ + লিখিত ৪০)",
          mcq: "৬০ নম্বর",
          written: "৪০ নম্বর",
          mcqRatio: 60,
          secRatio: 40,
          secType: "written",
          duration: "১ ঘণ্টা ৩০ মিনিট",
          pass: "MCQ ও লিখিত অংশে আলাদাভাবে পাস নম্বর পেতে হবে",
          mcqSubjects: [
            { name: "বাংলা", dist: "MCQ অংশ" },
            { name: "ইংরেজি", dist: "MCQ অংশ" },
            { name: "সাধারণ জ্ঞান ও মানসিক দক্ষতা", dist: "MCQ অংশ" }
          ],
          writtenSubjects: [
            { name: "বাংলা ও ইংরেজি লিখিত অংশ", dist: "৪০ নম্বর সমন্বিত" }
          ]
        },
        specialCondition: "অনলাইন আবেদন ১০ ডিসেম্বর ২০২৬ থেকে ১০ জানুয়ারি ২০২৭ পর্যন্ত চলবে। চারুকলা স্কুলের Drawing & Painting, Printmaking এবং Sculpture ডিসিপ্লিনে ভর্তির জন্য আলাদা অঙ্কন পরীক্ষায় অংশ নিতে হবে।"
      },
      {
        tabLabel: "D ইউনিট (বিবিএ)",
        unitName: "D ইউনিট (ব্যবস্থাপনা ও ব্যবসায় প্রশাসন স্কুল — BBA ও HRM)",
        pdfUrl: "https://admission.ku.ac.bd/",
        appFee: "ডায়নামিক ফি (অনলাইন পোর্টাল অনুযায়ী)",
        mandatorySubject: "সকল বিভাগের জন্য উন্মুক্ত (HSC ইংরেজিতে ন্যূনতম GPA ৩.০০ থাকতে হবে)",
        totalSeats: "৮৭টি (BBA ৪৭টি + HRM ৪০টি)",
        examOrder: 13.2,
        examStartISO: "2027-02-05",
        examDate: "৫ ফেব্রুয়ারি ২০২৭ (শুক্রবার)",
        examCenter: "খুলনা বিশ্ববিদ্যালয় (বিস্তারিত প্রবেশপত্রে)",
        negMark: "০.২৫",
        seats: { humanities: "৮৭টি (সকল বিভাগ উন্মুক্ত)", science: "৮৭টি (সকল বিভাগ উন্মুক্ত)", commerce: "৮৭টি (BBA ৪৭ + HRM ৪০)" },
        seatRatios: { humanities: 34, science: 33, commerce: 33 },
        gpa: {
          humanities: { ssc: 3.25, hsc: 3.25, total: 6.50, note: "SSC ≥ ৩.২৫, HSC ≥ ৩.২৫ এবং HSC English ≥ ৩.০০" },
          science: { ssc: 3.25, hsc: 3.25, total: 6.50, note: "SSC ≥ ৩.২৫, HSC ≥ ৩.২৫ এবং HSC English ≥ ৩.০০" },
          commerce: { ssc: 3.25, hsc: 3.25, total: 6.50, note: "SSC ≥ ৩.২৫, HSC ≥ ৩.২৫ এবং HSC English ≥ ৩.০০" }
        },
        marks: {
          total: "১০০ নম্বর (MCQ ৬০ + লিখিত ৪০)",
          mcq: "৬০ নম্বর",
          written: "৪০ নম্বর",
          mcqRatio: 60,
          secRatio: 40,
          secType: "written",
          duration: "১ ঘণ্টা ৩০ মিনিট",
          pass: "লিখিত ও MCQ-তে আলাদা পাস করতে হবে",
          mcqSubjects: [
            { name: "বাংলা ও ইংরেজি", dist: "MCQ অংশ" },
            { name: "গাণিতিক যুক্তি ও সাধারণ জ্ঞান", dist: "MCQ অংশ" }
          ],
          writtenSubjects: [
            { name: "ইংরেজি ও বিশ্লেষণমূলক লিখিত", dist: "৪০ নম্বর সমন্বিত" }
          ]
        },
        specialCondition: "আবেদনের জন্য SSC ও HSC উভয় পরীক্ষায় ন্যূনতম ৩.২৫ এবং HSC ইংরেজিতে কমপক্ষে ৩.০০ গ্রেড পয়েন্ট থাকতে হবে। ৫ ফেব্রুয়ারি ২০২৭ শুক্রবার ভর্তি পরীক্ষা অনুষ্ঠিত হবে।"
      }
    ]
  },
  {
    id: "cou",
    shortName: "কুমিল্লা",
    fullName: "কুমিল্লা বিশ্ববিদ্যালয় (CoU)",
    summaryText: "B ইউনিট (কলা ও আইন) এবং C ইউনিট (ব্যবসায়) • আবেদন: ১৫ – ৩১ ডিসেম্বর",
    appStatus: "upcoming",
    secondTime: true,
    applyOrder: 8,
    applyStartISO: "2026-12-15",
    applyEndISO: "2026-12-31",
    applyTimeline: "১৫ ডিসেম্বর – ৩১ ডিসেম্বর ২০২৬ (পরীক্ষা: ৫, ৬ ও ৭ ফেব্রুয়ারি ২০২৭)",
    applyNote: "আবেদন শুরু হতে বাকি ২ দিন (১৫ ডিসেম্বর)",
    website: "https://cou.ac.bd/",
    generalCircularUrl: "http://www.cou.ac.bd/index.php/press-release/657",
    helpline: "01557-330381",
    lastUpdated: "১৩ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট (কলা ও আইন)",
        unitName: "B ইউনিট (কলা ও মানবিক, সামাজিক বিজ্ঞান ও আইন)",
        pdfUrl: "http://www.cou.ac.bd/index.php/press-release/657",
        appFee: "১,০০০ টাকা (চূড়ান্ত নির্দেশিকা সাপেক্ষে)",
        mandatorySubject: "সকল বিভাগের জন্য উন্মুক্ত (সেকেন্ড টাইম আছে)",
        totalSeats: "৪৪০টি (পূর্ববর্তী সেশন অনুযায়ী)",
        examOrder: 13.5,
        examStartISO: "2027-02-06",
        examDate: "৬ ফেব্রুয়ারি ২০২৭ (শনিবার, সকাল ১১:০০)",
        examCenter: "কুমিল্লা বিশ্ববিদ্যালয় ও নির্ধারিত কেন্দ্র",
        negMark: "০.২৫",
        seats: { humanities: "প্রায় ২৭৫টি", science: "প্রায় ১০৫টি (বিভাগ পরিবর্তন)", commerce: "প্রায় ৬০টি (বিভাগ পরিবর্তন)" },
        seatRatios: { humanities: 62, science: 24, commerce: 14 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.00, note: "মানবিক: আলাদা ৩.০০ এবং মোট ৬.০০" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "বিজ্ঞান: আলাদা ৩.০০ এবং মোট ৬.৫০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "বাণিজ্য: আলাদা ৩.০০ এবং মোট ৬.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (সম্পূর্ণ MCQ)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা", dist: "৩০ নম্বর" },
            { name: "ইংরেজি", dist: "৩০ নম্বর" },
            { name: "সাধারণ জ্ঞান ও মৌলিক আইসিটি", dist: "৪০ নম্বর" }
          ]
        },
        specialCondition: "পুনর্নির্ধারিত সময়সূচি অনুযায়ী ১৫ ডিসেম্বর থেকে ৩১ ডিসেম্বর ২০২৬ পর্যন্ত আবেদন চলবে এবং B ইউনিটের পরীক্ষা ৬ ফেব্রুয়ারি ২০২৭ অনুষ্ঠিত হবে। সেকেন্ড টাইম সুযোগ রয়েছে।",
        disclaimer: DISCLAIMER_25_26
      },
      {
        tabLabel: "C ইউনিট (ব্যবসায় শিক্ষা)",
        unitName: "C ইউনিট (ব্যবসায় শিক্ষা অনুষদ)",
        pdfUrl: "http://www.cou.ac.bd/index.php/press-release/657",
        appFee: "১,০০০ টাকা (চূড়ান্ত নির্দেশিকা সাপেক্ষে)",
        mandatorySubject: "বাণিজ্য ও অ-বাণিজ্য উভয় শাখার জন্য উন্মুক্ত",
        totalSeats: "২৪০টি (পূর্ববর্তী সেশন অনুযায়ী)",
        examOrder: 13.6,
        examStartISO: "2027-02-07",
        examDate: "৭ ফেব্রুয়ারি ২০২৭ (রবিবার, সকাল ১১:০০)",
        examCenter: "কুমিল্লা বিশ্ববিদ্যালয় ও নির্ধারিত কেন্দ্র",
        negMark: "০.২৫",
        seats: { humanities: "অ-বাণিজ্য কোটা", science: "অ-বাণিজ্য কোটা", commerce: "মূল বাণিজ্য আসন" },
        seatRatios: { humanities: 20, science: 20, commerce: 60 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল বিভাগ: আলাদা ৩.০০ এবং মোট ৬.৫০" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল বিভাগ: আলাদা ৩.০০ এবং মোট ৬.৫০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "সকল বিভাগ: আলাদা ৩.০০ এবং মোট ৬.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (সম্পূর্ণ MCQ)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৪০ নম্বর",
          mcqSubjects: [
            { name: "ইংরেজি", dist: "২৫ নম্বর" },
            { name: "হিসাববিজ্ঞান / সাধারণ জ্ঞান", dist: "২৫ নম্বর" },
            { name: "ব্যবসায় নীতি ও প্রয়োগ / গণিত", dist: "৫০ নম্বর" }
          ]
        },
        specialCondition: "পুনর্নির্ধারিত সময়সূচি অনুযায়ী ১৫ ডিসেম্বর থেকে ৩১ ডিসেম্বর ২০২৬ পর্যন্ত আবেদন চলবে এবং C ইউনিটের পরীক্ষা ৭ ফেব্রুয়ারি ২০২৭ অনুষ্ঠিত হবে।",
        disclaimer: DISCLAIMER_25_26
      }
    ]
  },
  {
    id: "gst",
    shortName: "গুচ্ছ",
    fullName: "গুচ্ছ (GST) ২৪টি বিশ্ববিদ্যালয়",
    summaryText: "B ইউনিট (মানবিক) ও C ইউনিট (বাণিজ্য) • আবেদন: ৯ ডিসে – ১০ জানু",
    appStatus: "open",
    secondTime: true,
    applyOrder: 9,
    applyStartISO: "2026-12-09",
    applyEndISO: "2027-01-10",
    applyTimeline: "৯ ডিসেম্বর ২০২৬ (দুপুর ১২টা) – ১০ জানুয়ারি ২০২৭ (রাত ১১:৫৯)",
    applyNote: "আবেদন চলমান (শেষ সময়: ১০ জানুয়ারি)",
    website: "https://gstadmission.ac.bd/",
    generalCircularUrl: "https://gstadmission.ac.bd/",
    helpline: "09613-330000",
    lastUpdated: "১৩ ডিসেম্বর ২০২৬",
    units: [
      {
        tabLabel: "B ইউনিট (মানবিক)",
        unitName: "B ইউনিট (মানবিক ও বিভাগ পরিবর্তন)",
        pdfUrl: "https://gstadmission.ac.bd/",
        appFee: "১,৫০০ টাকা",
        mandatorySubject: "সকল বিভাগের জন্য উন্মুক্ত (SSC ২০২২/২৩/২৪ ও HSC ২০২৫/২৬ ব্যাচ আবেদনযোগ্য)",
        totalSeats: "৪,৫০০+ আসন (২৪টি বিশ্ববিদ্যালয়)",
        examOrder: 24,
        examStartISO: "2027-03-20",
        examDate: "২০ মার্চ ২০২৭ (শনিবার, সকাল ১১:০০ – ১২:০০)",
        examCenter: "দেশব্যাপী ২৪টি বিশ্ববিদ্যালয় কেন্দ্র",
        negMark: "০.২৫",
        seats: { humanities: "অধিকাংশ আসন মানবিকের জন্য", science: "বিভাগ পরিবর্তনের আসন রয়েছে", commerce: "বিভাগ পরিবর্তনের আসন রয়েছে" },
        seatRatios: { humanities: 65, science: 20, commerce: 15 },
        gpa: {
          humanities: { ssc: 2.75, hsc: 2.75, total: 6.00, note: "আলাদাভাবে ন্যূনতম ২.৭৫ এবং মোট ৬.০০" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "আলাদা ন্যূনতম ৩.০০ ও মোট ৬.৫০" },
          commerce: { ssc: 2.75, hsc: 2.75, total: 6.00, note: "আলাদাভাবে ন্যূনতম ২.৭৫ এবং মোট ৬.০০" }
        },
        marks: {
          total: "১০০ নম্বর (সম্পূর্ণ MCQ)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৩০ নম্বর",
          mcqSubjects: [
            { name: "বাংলা", dist: "৩৫ নম্বর" },
            { name: "ইংরেজি", dist: "৩৫ নম্বর" },
            { name: "সাধারণ জ্ঞান ও মৌলিক আইসিটি", dist: "৩০ নম্বর" }
          ]
        },
        specialCondition: "অনলাইন আবেদন ৯ ডিসেম্বর ২০২৬ থেকে ১০ জানুয়ারি ২০২৭ পর্যন্ত চলবে। গুচ্ছ পরীক্ষায় ন্যূনতম ৩০ নম্বর পেলে পাস হিসেবে গণ্য হবে। পরবর্তীতে প্রতিটি বিশ্ববিদ্যালয়ে আলাদাভাবে আবেদনের সময় তাদের নিজস্ব বিষয়ভিত্তিক ও জিপিএ শর্ত প্রযোজ্য হবে।"
      },
      {
        tabLabel: "C ইউনিট (বাণিজ্য)",
        unitName: "C ইউনিট (ব্যবসায় শিক্ষা)",
        pdfUrl: "https://gstadmission.ac.bd/",
        appFee: "১,৫০০ টাকা",
        mandatorySubject: "বাণিজ্য ও অ-বাণিজ্য (নির্দিষ্ট আসন) উন্মুক্ত",
        totalSeats: "৩,২০০+ আসন (২৪টি বিশ্ববিদ্যালয়)",
        examOrder: 23,
        examStartISO: "2027-03-19",
        examDate: "১৯ মার্চ ২০২৭ (শুক্রবার, সকাল ১১:০০ – ১২:০০)",
        examCenter: "দেশব্যাপী ২৪টি বিশ্ববিদ্যালয় কেন্দ্র",
        negMark: "০.২৫",
        seats: { humanities: "অ-বাণিজ্য আসন (নির্দিষ্ট বিশ্ববিদ্যালয়)", science: "অ-বাণিজ্য আসন (নির্দিষ্ট বিশ্ববিদ্যালয়)", commerce: "মূল বাণিজ্য আসন" },
        seatRatios: { humanities: 15, science: 15, commerce: 70 },
        gpa: {
          humanities: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "আলাদাভাবে ৩.০০ এবং মোট ৬.৫০" },
          science: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "আলাদাভাবে ৩.০০ এবং মোট ৬.৫০" },
          commerce: { ssc: 3.00, hsc: 3.00, total: 6.50, note: "আলাদাভাবে ৩.০০ এবং মোট ৬.৫০" }
        },
        marks: {
          total: "১০০ নম্বর (সম্পূর্ণ MCQ)",
          mcq: "১০০ নম্বর",
          written: "নেই",
          mcqRatio: 100,
          secRatio: 0,
          secType: "none",
          duration: "৬০ মিনিট",
          pass: "ন্যূনতম ৩০ নম্বর",
          mcqSubjects: [
            { name: "হিসাববিজ্ঞান", dist: "৩৫ নম্বর" },
            { name: "ব্যবসায় সংগঠন ও ব্যবস্থাপনা", dist: "৩৫ নম্বর" },
            { name: "বাংলা ও ইংরেজি", dist: "বাংলা ১৫ + ইংরেজি ১৫ = ৩০" }
          ]
        },
        specialCondition: "অনলাইন আবেদন ৯ ডিসেম্বর ২০২৬ থেকে ১০ জানুয়ারি ২০২৭ পর্যন্ত চলবে এবং C ইউনিটের ভর্তি পরীক্ষা ১৯ মার্চ ২০২৭ শুক্রবার অনুষ্ঠিত হবে। অধিকাংশ গুচ্ছভুক্ত বিশ্ববিদ্যালয়ে সেকেন্ড টাইম শিক্ষার্থীদের ভর্তির সুযোগ রয়েছে।"
      }
    ]
  }
];

/* Same-Day Exam Clash Alerts */
const sameDayClashes = [
  {
    date: "২২ ও ২৩ জানুয়ারি ২০২৭",
    title: "জগন্নাথ বিশ্ববিদ্যালয় (JnU) বনাম বিইউপি (BUP)",
    desc: "২২ জানুয়ারি সকাল ১০টায় জবির C ইউনিট ও বিকালে বিইউপির FSSS পরীক্ষা; এবং ২৩ জানুয়ারি সকাল ১০টায় জবির D ইউনিট ও বিইউপির FBS (সকাল ১০:৩০) পরীক্ষা একই সময়ে পড়েছে। উভয় কেন্দ্র ঢাকায় হওয়ায় শিফট মিলিয়ে সিদ্ধান্ত নিন।"
  },
  {
    date: "১০ – ২১ জানুয়ারি ২০২৭ (সম্ভাব্য)",
    title: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU) বনাম জবি (JnU) ও বিইউপি (BUP)",
    desc: "জাবির ভর্তি পরীক্ষা (১০–২১ জানুয়ারি) চলাকালীন জবির B ইউনিট (১৫ জানুয়ারি) ও বিইউপির FASS (১৬ জানুয়ারি) পরীক্ষা একই সপ্তাহে পড়েছে। প্রবেশপত্রের তারিখ ও শিফট মিলিয়ে পরিকল্পনা করুন।"
  },
  {
    date: "৫ ফেব্রুয়ারি ২০২৭ (শুক্রবার)",
    title: "চট্টগ্রাম বিশ্ববিদ্যালয় (CU - B ইউনিট) বনাম খুলনা বিশ্ববিদ্যালয় (KU - C ও D ইউনিট)",
    desc: "৫ ফেব্রুয়ারি ২০২৭ শুক্রবার চট্টগ্রাম বিশ্ববিদ্যালয়ের B ইউনিট এবং খুলনা বিশ্ববিদ্যালয়ের C ও D ইউনিটের ভর্তি পরীক্ষা একই দিনে পড়েছে। কেন্দ্র দূরত্ব বিবেচনায় রেখে আবেদন ও প্রস্তুতি নিন।"
  },
  {
    date: "৬ ফেব্রুয়ারি ২০২৭ (শনিবার)",
    title: "চট্টগ্রাম বিশ্ববিদ্যালয় (CU - D ইউনিট) বনাম কুমিল্লা বিশ্ববিদ্যালয় (CoU - B ইউনিট)",
    desc: "৬ ফেব্রুয়ারি ২০২৭ শনিবার চবির D ইউনিট এবং কুবির B ইউনিটের ভর্তি পরীক্ষা একই দিনে নির্ধারিত রয়েছে। কেন্দ্র দূরত্ব বিবেচনায় রেখে সিদ্ধান্ত নিন।"
  }
];

/* বিভিন্ন বিশ্ববিদ্যালয়ের প্রস্তুতি ক্লাস ডেটা (ফোকাস চ্যানেলের বিষয়ভিত্তিক ক্লাসসমূহ: ২০২৫ ও ২০২৩) */
const prepCourseData = [
  {
    id: "ru",
    shortName: "RU",
    fullName: "রাজশাহী বিশ্ববিদ্যালয় (RU)",
    summaryText: "বাংলা, ইংরেজি ও সাধারণ জ্ঞান (MCQ প্রস্তুতি)",
    subjects: [
      {
        subjectName: "বাংলা ক্লাস (MCQ)",
        classes: [
          { title: "রাজশাহী বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি | Bangla-বাংলা", year: "২০২৫", videoId: "_DsiOw8OZSI" }
        ]
      },
      {
        subjectName: "ইংরেজি ক্লাস (MCQ)",
        classes: [
          { title: "রাজশাহী বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি | English-ইংরেজি", year: "২০২৫", videoId: "FhcpEQd1yC0" }
        ]
      },
      {
        subjectName: "সাধারণ জ্ঞান (GK)",
        classes: [
          { title: "রাজশাহী বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি | GK - সাধারণ জ্ঞান", year: "২০২৫", videoId: "KX5bCVAiVKo" }
        ]
      }
    ]
  },
  {
    id: "jnu",
    shortName: "JnU",
    fullName: "জগন্নাথ বিশ্ববিদ্যালয় (JnU)",
    summaryText: "বাংলা, ইংরেজি ও সাধারণ জ্ঞান (MCQ প্রস্তুতি)",
    subjects: [
      {
        subjectName: "বাংলা ক্লাস (MCQ)",
        classes: [
          { title: "Jagannath University Admission Preparation | Bangla - বাংলা", year: "২০২৫", videoId: "Cnh1HkZQMa8" }
        ]
      },
      {
        subjectName: "ইংরেজি ক্লাস (MCQ)",
        classes: [
          { title: "Jagannath University Admission Preparation | English-ইংরেজি", year: "২০২৫", videoId: "Si2pNW6e17A" }
        ]
      },
      {
        subjectName: "সাধারণ জ্ঞান (GK)",
        classes: [
          { title: "Jagannath University Admission Preparation | GK - সাধারণ জ্ঞান", year: "২০২৫", videoId: "dqvZnbRblUw" }
        ]
      }
    ]
  },
  {
    id: "cu",
    shortName: "CU",
    fullName: "চট্টগ্রাম বিশ্ববিদ্যালয় (CU)",
    summaryText: "বাংলা, ইংরেজি ও সাধারণ জ্ঞান (MCQ প্রস্তুতি)",
    subjects: [
      {
        subjectName: "বাংলা ক্লাস (MCQ)",
        classes: [
          { title: "Chittagong University Admission Preparation | Bangla - বাংলা", year: "২০২৫", videoId: "OXaGc6el0is" },
          { title: "CU+GST Special Bangla Class || চবি+গুচ্ছ স্পেশাল বাংলা ক্লাস", year: "২০২৩", videoId: "6owDtnflZNY" }
        ]
      },
      {
        subjectName: "ইংরেজি ক্লাস (MCQ)",
        classes: [
          { title: "Chittagong University Admission Preparation | English-ইংরেজি", year: "২০২৫", videoId: "zVt2-0VuzRs" },
          { title: "CU+GST Special English Class || চবি+গুচ্ছ স্পেশাল ইংরেজি ক্লাস", year: "২০২৩", videoId: "qsqrUV6PizM" }
        ]
      },
      {
        subjectName: "সাধারণ জ্ঞান (GK)",
        classes: [
          { title: "Chittagong University Admission Preparation | Gk-সাধারণ জ্ঞান", year: "২০২৫", videoId: "fd7NlvrK9zA" }
        ]
      }
    ]
  },
  {
    id: "ju",
    shortName: "JU",
    fullName: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU)",
    summaryText: "বাংলা, ইংরেজি, সাধারণ জ্ঞান ও গণিত-মানসিক দক্ষতা",
    subjects: [
      {
        subjectName: "বাংলা ক্লাস (MCQ)",
        classes: [
          { title: "Jahangirnagar University Admission Preparation | Bangla-বাংলা", year: "২০২৫", videoId: "GUuWundr7Vo" }
        ]
      },
      {
        subjectName: "ইংরেজি ক্লাস (MCQ)",
        classes: [
          { title: "Jahangirnagar University Admission Preparation | English-ইংরেজি", year: "২০২৫", videoId: "NHUFKUPpYe0" }
        ]
      },
      {
        subjectName: "সাধারণ জ্ঞান (GK)",
        classes: [
          { title: "JU Admission Preparation | GK - সাধারণ জ্ঞান ও অন্যান্য", year: "২০২৫", videoId: "PzKZcN6SId0" }
        ]
      },
      {
        subjectName: "গণিত ও মানসিক দক্ষতা",
        classes: [
          { title: "JU Admission Preparation | গণিত ও মানসিক দক্ষতা", year: "২০২৫", videoId: "Yb6A7swqheQ" }
        ]
      }
    ]
  },
  {
    id: "gst",
    shortName: "GST",
    fullName: "গুচ্ছ (GST) বিশ্ববিদ্যালয়সমূহ",
    summaryText: "বাংলা, ইংরেজি ও সাধারণ জ্ঞান (MCQ প্রস্তুতি)",
    subjects: [
      {
        subjectName: "বাংলা ক্লাস (MCQ)",
        classes: [
          { title: "GST-গুচ্ছ ভর্তি প্রস্তুতি | Bangla-বাংলা | Special Guideline & Suggestion", year: "২০২৫", videoId: "8dvoxKaS2ag" },
          { title: "CU+GST Special Bangla Class || চবি+গুচ্ছ স্পেশাল বাংলা ক্লাস", year: "২০২৩", videoId: "6owDtnflZNY" }
        ]
      },
      {
        subjectName: "ইংরেজি ক্লাস (MCQ)",
        classes: [
          { title: "GST-গুচ্ছ ভর্তি প্রস্তুতি | English-ইংরেজি | Question Analysis Class", year: "২০২৫", videoId: "maZ-BiwdEXU" },
          { title: "GST-গুচ্ছ ভর্তি প্রস্তুতি | English-ইংরেজি | Special Guideline & Suggestion", year: "২০২৫", videoId: "aNKzEOJ6RLc" },
          { title: "CU+GST Special English Class || চবি+গুচ্ছ স্পেশাল ইংরেজি ক্লাস", year: "২০২৩", videoId: "qsqrUV6PizM" }
        ]
      },
      {
        subjectName: "সাধারণ জ্ঞান (GK)",
        classes: [
          { title: "GST-গুচ্ছ ভর্তি প্রস্তুতি | GK-সাধারণ জ্ঞান | Question Analysis Class", year: "২০২৫", videoId: "Fdqs10sjY7E" },
          { title: "GST-গুচ্ছ ভর্তি প্রস্তুতি | GK-সাধারণ জ্ঞান | Special Guideline & Suggestion", year: "২০২৫", videoId: "6OzzEDtRJOY" }
        ]
      }
    ]
  }
];
