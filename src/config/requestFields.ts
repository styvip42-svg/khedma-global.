import { Language } from "@/types";

export type RequestFieldConfig = {
  key: "title" | "description" | "location" | "phone" | "whatsapp";
  label: Record<Language, string>;
  placeholder: Record<Language, string>;
  required: boolean;
  multiline?: boolean;
  keyboardType?: "default" | "phone-pad";
};

export const POST_REQUEST_FIELDS: RequestFieldConfig[] = [
  {
    key: "title",
    label: { en: "Request title", ar: "عنوان الطلب" },
    placeholder: { en: "e.g. Repair a kitchen tap", ar: "مثال: إصلاح صنبور المطبخ" },
    required: true,
  },
  {
    key: "description",
    label: { en: "Describe the work", ar: "صف العمل المطلوب" },
    placeholder: { en: "Share details, timing, and anything the worker should know", ar: "أضف التفاصيل والموعد وأي معلومات مهمة" },
    required: true,
    multiline: true,
  },
  {
    key: "location",
    label: { en: "Location", ar: "الموقع" },
    placeholder: { en: "Neighborhood or city", ar: "الحي أو المدينة" },
    required: true,
  },
  {
    key: "phone",
    label: { en: "Phone number", ar: "رقم الهاتف" },
    placeholder: { en: "+213 ...", ar: "+213 ..." },
    required: true,
    keyboardType: "phone-pad",
  },
  {
    key: "whatsapp",
    label: { en: "WhatsApp number", ar: "رقم واتساب" },
    placeholder: { en: "Country code + number", ar: "رمز البلد ثم الرقم" },
    required: true,
    keyboardType: "phone-pad",
  },
];
