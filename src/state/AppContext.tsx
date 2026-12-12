import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, PropsWithChildren, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Alert, I18nManager } from "react-native";
import { APP_CONFIG } from "@/config";
import { translations } from "@/i18n/translations";
import { JobRequest, Language, TopUp } from "@/types";

type AppContextValue = {
  language: Language;
  isRTL: boolean;
  t: (key: keyof typeof translations.en) => string;
  toggleLanguage: () => void;
  country: string;
  setCountry: (country: string) => void;
  points: number;
  requests: JobRequest[];
  unlockedRequestIds: string[];
  topUps: TopUp[];
  addRequest: (request: Omit<JobRequest, "id" | "createdAt">) => void;
  unlockRequest: (requestId: string) => boolean;
  addTopUp: (topUp: Omit<TopUp, "id" | "status" | "createdAt">) => void;
};

const STORAGE_KEY = "khedma-app-state-v1";
const AppContext = createContext<AppContextValue | null>(null);

const sampleRequests: JobRequest[] = [
  {
    id: "sample-plumber",
    title: "Fix a leaking kitchen tap",
    categoryId: "plumbing",
    description: "The kitchen tap has a steady leak and needs a quick repair. Parts can be provided.",
    location: "Hydra, Algiers",
    phone: "+213 555 01 23 45",
    whatsapp: "213555012345",
    photos: [],
    clientName: "Amine",
    createdAt: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
  },
  {
    id: "sample-painter",
    title: "Paint one bedroom this weekend",
    categoryId: "painting",
    description: "Looking for a careful painter for a 14 m² bedroom. Please bring your own tools.",
    location: "Bir Mourad Raïs, Algiers",
    phone: "+213 661 23 45 67",
    whatsapp: "213661234567",
    photos: [],
    clientName: "Sara",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: "sample-design",
    title: "Need a logo for a small bakery",
    categoryId: "design",
    description: "A warm, modern logo for a neighborhood bakery. Would love to see a small portfolio.",
    location: "Remote",
    phone: "+213 770 12 34 56",
    whatsapp: "213770123456",
    photos: [],
    clientName: "Yasmine",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
];

export function AppProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>("en");
  const [country, setCountry] = useState(APP_CONFIG.defaultCountry);
  const [points, setPoints] = useState(200);
  const [requests, setRequests] = useState(sampleRequests);
  const [unlockedRequestIds, setUnlockedRequestIds] = useState<string[]>([]);
  const [topUps, setTopUps] = useState<TopUp[]>([]);
  const [loaded, setLoaded] = useState(false);
  const pointsRef = useRef(points);
  const unlockedRequestIdsRef = useRef(unlockedRequestIds);

  useEffect(() => {
    I18nManager.allowRTL(true);
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (!saved) return;
        const state = JSON.parse(saved) as Partial<{
          language: Language;
          country: string;
          points: number;
          requests: JobRequest[];
          unlockedRequestIds: string[];
          topUps: TopUp[];
        }>;
        if (state.language) setLanguage(state.language);
        if (state.country) setCountry(state.country);
        if (typeof state.points === "number") {
          pointsRef.current = state.points;
          setPoints(state.points);
        }
        if (state.requests) setRequests(state.requests);
        if (state.unlockedRequestIds) {
          unlockedRequestIdsRef.current = state.unlockedRequestIds;
          setUnlockedRequestIds(state.unlockedRequestIds);
        }
        if (state.topUps) setTopUps(state.topUps);
      })
      .catch((error: unknown) => console.warn("Could not load saved app data", error))
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ language, country, points, requests, unlockedRequestIds, topUps }),
    ).catch((error: unknown) => console.warn("Could not save app data", error));
  }, [country, language, loaded, points, requests, topUps, unlockedRequestIds]);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      isRTL: language === "ar",
      t: (key) => translations[language][key],
      toggleLanguage: () => setLanguage((current) => (current === "ar" ? "en" : "ar")),
      country,
      setCountry,
      points,
      requests,
      unlockedRequestIds,
      topUps,
      addRequest: (request) => {
        setRequests((current) => [
          {
            ...request,
            id: `request-${Date.now()}`,
            createdAt: new Date().toISOString(),
          },
          ...current,
        ]);
      },
      unlockRequest: (requestId) => {
        if (unlockedRequestIdsRef.current.includes(requestId)) return true;
        if (pointsRef.current < APP_CONFIG.unlockCost) {
          Alert.alert(
            language === "ar" ? "رصيد غير كافٍ" : "Not enough points",
            language === "ar" ? "اشحن رصيدك لإظهار معلومات الاتصال." : "Top up your wallet to reveal contact details.",
          );
          return false;
        }
        const nextPoints = pointsRef.current - APP_CONFIG.unlockCost;
        pointsRef.current = nextPoints;
        setPoints(nextPoints);
        const nextUnlockedIds = [...unlockedRequestIdsRef.current, requestId];
        unlockedRequestIdsRef.current = nextUnlockedIds;
        setUnlockedRequestIds(nextUnlockedIds);
        return true;
      },
      addTopUp: (topUp) => {
        setTopUps((current) => [
          { ...topUp, id: `topup-${Date.now()}`, status: "pending", createdAt: new Date().toISOString() },
          ...current,
        ]);
      },
    }),
    [country, language, points, requests, topUps, unlockedRequestIds],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used within AppProvider");
  return value;
}
