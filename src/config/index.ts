import { Category, PaymentMethod, PointPackage } from "@/types";

export const APP_CONFIG = {
  unlockCost: 20,
  pointsPerDzd: 0.1,
  defaultCountry: "DZ",
  supportWhatsApp: "213550000000",
  brand: {
    green: "#0B5D4B",
    mint: "#DDF3E9",
    ink: "#172A26",
    muted: "#71817C",
    canvas: "#F6F8F5",
    orange: "#F3A64A",
    border: "#E6EBE6",
    white: "#FFFFFF",
  },
};

export const CATEGORIES: Category[] = [
  { id: "plumbing", icon: "🚰", label: { en: "Plumbing", ar: "السباكة" }, kind: "craft" },
  { id: "electrical", icon: "💡", label: { en: "Electrical", ar: "الكهرباء" }, kind: "craft" },
  { id: "carpentry", icon: "🪚", label: { en: "Carpentry", ar: "النجارة" }, kind: "craft" },
  { id: "painting", icon: "🖌️", label: { en: "Painting", ar: "الطلاء" }, kind: "craft" },
  { id: "masonry", icon: "🧱", label: { en: "Masonry", ar: "البناء" }, kind: "craft" },
  { id: "appliance", icon: "🧰", label: { en: "Appliances", ar: "تصليح الأجهزة" }, kind: "craft" },
  { id: "welding", icon: "⚒️", label: { en: "Welding", ar: "اللحام" }, kind: "craft" },
  { id: "cleaning", icon: "🧹", label: { en: "Cleaning", ar: "التنظيف" }, kind: "craft" },
  { id: "gardening", icon: "🌿", label: { en: "Gardening", ar: "البستنة" }, kind: "craft" },
  { id: "mechanic", icon: "🚗", label: { en: "Mechanic", ar: "ميكانيك السيارات" }, kind: "craft" },
  { id: "tailoring", icon: "🧵", label: { en: "Tailoring", ar: "الخياطة" }, kind: "craft" },
  { id: "hair-beauty", icon: "💇", label: { en: "Hair & beauty", ar: "الحلاقة والتجميل" }, kind: "craft" },
  { id: "moving", icon: "📦", label: { en: "Moving", ar: "نقل الأثاث" }, kind: "craft" },
  { id: "hvac", icon: "❄️", label: { en: "AC & HVAC", ar: "التكييف والتدفئة" }, kind: "craft" },
  { id: "tiling", icon: "🧱", label: { en: "Tiling", ar: "تركيب البلاط" }, kind: "craft" },
  { id: "locksmith", icon: "🔑", label: { en: "Locksmith", ar: "الأقفال والمفاتيح" }, kind: "craft" },
  { id: "glass", icon: "🪟", label: { en: "Glass & aluminum", ar: "الزجاج والألمنيوم" }, kind: "craft" },
  { id: "roofing", icon: "🏠", label: { en: "Roofing", ar: "أعمال الأسطح" }, kind: "craft" },
  { id: "pest-control", icon: "🐝", label: { en: "Pest control", ar: "مكافحة الحشرات" }, kind: "craft" },
  { id: "irrigation", icon: "💧", label: { en: "Water & irrigation", ar: "المياه والري" }, kind: "craft" },
  { id: "upholstery", icon: "🛋️", label: { en: "Upholstery", ar: "تنجيد الأثاث" }, kind: "craft" },
  { id: "catering", icon: "🍲", label: { en: "Cooking & catering", ar: "الطبخ والتموين" }, kind: "craft" },
  { id: "handyman", icon: "🔧", label: { en: "Handyman", ar: "صيانة عامة" }, kind: "craft" },
  { id: "tutoring", icon: "📚", label: { en: "Tutoring", ar: "الدروس الخصوصية" }, kind: "online" },
  { id: "design", icon: "🎨", label: { en: "Graphic design", ar: "التصميم الجرافيكي" }, kind: "online" },
  { id: "web", icon: "💻", label: { en: "Web development", ar: "تطوير المواقع" }, kind: "online" },
  { id: "translation", icon: "🌐", label: { en: "Translation", ar: "الترجمة" }, kind: "online" },
  { id: "writing", icon: "✍️", label: { en: "Writing", ar: "كتابة المحتوى" }, kind: "online" },
  { id: "marketing", icon: "📣", label: { en: "Digital marketing", ar: "التسويق الرقمي" }, kind: "online" },
  { id: "video", icon: "🎬", label: { en: "Video editing", ar: "مونتاج الفيديو" }, kind: "online" },
  { id: "photography", icon: "📷", label: { en: "Photography", ar: "التصوير" }, kind: "online" },
];

export const POINT_PACKAGES: PointPackage[] = [
  { id: "starter", points: 200, priceDzd: 2000 },
  { id: "plus", points: 500, priceDzd: 4500, popular: true },
  { id: "pro", points: 1200, priceDzd: 10000 },
];


export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "edahabia",
    countries: ["DZ"],
    label: { en: "Edahabia", ar: "البطاقة الذهبية" },
    kind: "online",
    instructions: {
      en: "Secure Edahabia payment will be available after connecting an official payment gateway. Never share your card number or CVV inside the app.",
      ar: "سيصبح الشحن بالبطاقة الذهبية متاحاً بعد ربط بوابة دفع رسمية وآمنة. لا تدخل رقم بطاقتك أو رمز CVV داخل التطبيق."
    },
  },
  {
    id: "paypal",
    countries: ["*"],
    label: { en: "PayPal", ar: "باي بال" },
    kind: "online",
    instructions: {
      en: "PayPal checkout will be available when connected by the app administrator. Do not send money to an unofficial account.",
      ar: "سيصبح الدفع عبر باي بال متاحاً بعد ربطه من مسؤول التطبيق. لا ترسل الأموال إلى حساب غير رسمي."
    },
  },
  {
    id: "redotpay",
    countries: ["*"],
    label: { en: "RedotPay", ar: "ريدوت باي" },
    kind: "online",
    instructions: {
      en: "RedotPay checkout will be enabled after the administrator configures the official payment link.",
      ar: "سيتم تفعيل الدفع عبر ريدوت باي بعد إعداد رابط الدفع الرسمي من المسؤول."
    },
  },
  {
    id: "bank-transfer",
    countries: ["MA", "TN", "FR", "GB", "US"],
    label: { en: "Local bank transfer", ar: "تحويل بنكي محلي" },
    kind: "manual",
    instructions: {
      en: "Local transfer details must be configured by the administrator for your country. Contact support before sending money.",
      ar: "يجب إعداد تفاصيل التحويل المحلي من المسؤول حسب بلدك. تواصل مع الدعم قبل إرسال الأموال."
    },
  },
];

  {
    id: "edahabia",
    countries: ["DZ"],
    label: { en: "Edahabia", ar: "البطاقة الذهبية" },
    kind: "manual",
    instructions: {
      en: "Transfer the exact amount to the postal account below, then enter your receipt reference. Points are added after confirmation.",
      ar: "حوّل المبلغ المحدد إلى الحساب البريدي أدناه، ثم أدخل مرجع الإيصال. تُضاف النقاط بعد التأكيد.",
    },
  },
  {
    id: "ccp",
    countries: ["DZ"],
    label: { en: "CCP transfer", ar: "تحويل CCP" },
    kind: "manual",
    instructions: {
      en: "Make a CCP transfer to the account below. Submit your receipt reference for manual confirmation.",
      ar: "أرسل حوالة CCP إلى الحساب أدناه، ثم أدخل مرجع الإيصال للتأكيد اليدوي.",
    },
  },
  {
    id: "paypal",
    countries: ["*"],
    label: { en: "PayPal", ar: "باي بال" },
    kind: "online",
    instructions: {
      en: "PayPal checkout will be available when connected by the app administrator. Do not send money to an unofficial account.",
      ar: "سيصبح الدفع عبر باي بال متاحاً بعد ربطه من مسؤول التطبيق. لا ترسل الأموال إلى حساب غير رسمي.",
    },
  },
  {
    id: "redotpay",
    countries: ["*"],
    label: { en: "RedotPay", ar: "ريدوت باي" },
    kind: "online",
    instructions: {
      en: "RedotPay checkout will be enabled after the administrator configures the official payment link.",
      ar: "سيتم تفعيل الدفع عبر ريدوت باي بعد إعداد رابط الدفع الرسمي من المسؤول.",
    },
  },
  {
    id: "bank-transfer",
    countries: ["MA", "TN", "FR", "GB", "US"],
    label: { en: "Local bank transfer", ar: "تحويل بنكي محلي" },
    kind: "manual",
    instructions: {
      en: "Local transfer details must be configured by the administrator for your country. Contact support before sending money.",
      ar: "يجب إعداد تفاصيل التحويل المحلي من المسؤول حسب بلدك. تواصل مع الدعم قبل إرسال الأموال.",
    },
  },
];

export const COUNTRIES = [
  { code: "DZ", name: { en: "Algeria", ar: "الجزائر" }, currency: "DZD" },
  { code: "MA", name: { en: "Morocco", ar: "المغرب" }, currency: "MAD" },
  { code: "TN", name: { en: "Tunisia", ar: "تونس" }, currency: "TND" },
  { code: "FR", name: { en: "France", ar: "فرنسا" }, currency: "EUR" },
  { code: "GB", name: { en: "United Kingdom", ar: "المملكة المتحدة" }, currency: "GBP" },
  { code: "US", name: { en: "United States", ar: "الولايات المتحدة" }, currency: "USD" },
];

export const getPaymentMethods = (country: string): PaymentMethod[] =>
  PAYMENT_METHODS.filter((method) => method.countries.includes("*") || method.countries.includes(country));
