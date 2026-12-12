export type Language = "en" | "ar";

export type Category = {
  id: string;
  icon: string;
  label: Record<Language, string>;
  kind: "craft" | "online";
};

export type JobRequest = {
  id: string;
  title: string;
  categoryId: string;
  description: string;
  location: string;
  phone: string;
  whatsapp: string;
  photos: string[];
  clientName: string;
  createdAt: string;
};

export type PointPackage = {
  id: string;
  points: number;
  priceDzd: number;
  popular?: boolean;
};

export type PaymentMethod = {
  id: string;
  countries: string[];
  label: Record<Language, string>;
  kind: "manual" | "online";
  instructions: Record<Language, string>;
};

export type TopUp = {
  id: string;
  packageId: string;
  methodId: string;
  receipt: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};
