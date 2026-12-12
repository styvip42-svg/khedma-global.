import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Card, Heading, Screen } from "@/components/ui";
import { APP_CONFIG, CATEGORIES, PAYMENT_METHODS, POINT_PACKAGES } from "@/config";
import { POST_REQUEST_FIELDS } from "@/config/requestFields";
import { useApp } from "@/state/AppContext";

export default function AdminConfigScreen() {
  const { t, isRTL, language } = useApp();
  const crafts = CATEGORIES.filter((category) => category.kind === "craft");
  const onlineSkills = CATEGORIES.filter((category) => category.kind === "online");

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.back()} style={[styles.back, isRTL && styles.rowRTL]}>
          <Ionicons name={isRTL ? "arrow-forward" : "arrow-back"} size={20} color={APP_CONFIG.brand.ink} />
          <Text style={styles.backText}>{t("back")}</Text>
        </Pressable>
        <View style={styles.headingGroup}>
          <Heading>{t("admin")}</Heading>
          <Text style={[styles.subtitle, isRTL && styles.textRight]}>
            {language === "ar"
              ? "إعدادات التطبيق مركزية وقابلة للتوسعة."
              : "Marketplace settings are centralized and designed to extend."}
          </Text>
        </View>

        <Card style={styles.summaryCard}>
          <View style={[styles.summaryRow, isRTL && styles.rowRTL]}>
            <Summary label={language === "ar" ? "مهارات" : "Skills"} value={`${CATEGORIES.length}`} icon="construct-outline" />
            <Summary label={language === "ar" ? "حقول" : "Fields"} value={`${POST_REQUEST_FIELDS.length}`} icon="list-outline" />
            <Summary label={language === "ar" ? "دفع" : "Payments"} value={`${PAYMENT_METHODS.length}`} icon="card-outline" />
          </View>
        </Card>

        <ConfigSection title={language === "ar" ? "الحرف والخدمات الميدانية" : "Hands-on crafts"}>
          {crafts.map((item) => <ConfigRow key={item.id} icon={item.icon} label={item.label[language]} detail={item.id} rtl={isRTL} />)}
        </ConfigSection>
        <ConfigSection title={language === "ar" ? "المهارات عبر الإنترنت" : "Online skills"}>
          {onlineSkills.map((item) => <ConfigRow key={item.id} icon={item.icon} label={item.label[language]} detail={item.id} rtl={isRTL} />)}
        </ConfigSection>
        <ConfigSection title={language === "ar" ? "حقول نموذج الطلب" : "Request form fields"}>
          {POST_REQUEST_FIELDS.map((field) => (
            <ConfigRow key={field.key} icon={field.multiline ? "📝" : "◻️"} label={field.label[language]} detail={field.required ? (language === "ar" ? "مطلوب" : "Required") : (language === "ar" ? "اختياري" : "Optional")} rtl={isRTL} />
          ))}
          <Text style={[styles.configNote, isRTL && styles.textRight]}>
            {language === "ar"
              ? "تُعرّف الحقول في src/config/requestFields.ts وتُعرض من إعداداتها."
              : "Fields are defined and rendered from src/config/requestFields.ts."}
          </Text>
        </ConfigSection>
        <ConfigSection title={language === "ar" ? "وسائل الدفع" : "Payment methods"}>
          {PAYMENT_METHODS.map((method) => (
            <ConfigRow key={method.id} icon={method.kind === "manual" ? "🏦" : "💳"} label={method.label[language]} detail={`${method.countries.join(", ")} · ${method.kind}`} rtl={isRTL} />
          ))}
          <Text style={[styles.configNote, isRTL && styles.textRight]}>
            {language === "ar"
              ? "تُضاف الوسائل والبلدان في src/config/index.ts. لا تُفعّل الدفع الإلكتروني قبل إعداد بوابة موثوقة."
              : "Add methods and country codes in src/config/index.ts. Online checkout requires a trusted provider integration."}
          </Text>
        </ConfigSection>
        <ConfigSection title={language === "ar" ? "باقات النقاط" : "Point packages"}>
          {POINT_PACKAGES.map((pack) => <ConfigRow key={pack.id} icon="✦" label={`${pack.points} ${t("points")}`} detail={`${pack.priceDzd.toLocaleString()} ${t("dzd")}`} rtl={isRTL} />)}
          <ConfigRow icon="🔑" label={language === "ar" ? "كلفة فتح الطلب" : "Request unlock cost"} detail={`${APP_CONFIG.unlockCost} ${t("points")}`} rtl={isRTL} />
        </ConfigSection>
        <View style={styles.warning}>
          <Ionicons name="shield-checkmark-outline" size={19} color="#80500D" />
          <Text style={[styles.warningText, isRTL && styles.textRight]}>
            {language === "ar"
              ? "هذه شاشة إعدادات توضيحية وليست لوحة مسؤول محمية. إدارة الأسعار والرصيد والتحقق من الدفع يجب أن تتم من خادم موثوق بصلاحيات مسؤول."
              : "This is an informational config view, not a protected admin console. Price, balance, and receipt approval changes must be authorized by a trusted server."}
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

function Summary({ label, value, icon }: { label: string; value: string; icon: keyof typeof Ionicons.glyphMap }) {
  return (
    <View style={styles.summaryItem}>
      <View style={styles.summaryIcon}><Ionicons name={icon} size={17} color={APP_CONFIG.brand.green} /></View>
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

function ConfigSection({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <View style={styles.section}>
      <Heading style={styles.sectionTitle}>{title}</Heading>
      <Card style={styles.sectionCard}>{children}</Card>
    </View>
  );
}

function ConfigRow({ icon, label, detail, rtl }: { icon: string; label: string; detail: string; rtl: boolean }) {
  return (
    <View style={[styles.configRow, rtl && styles.rowRTL]}>
      <Text style={styles.rowIcon}>{icon}</Text>
      <Text style={[styles.rowLabel, rtl && styles.textRight]}>{label}</Text>
      <Text style={styles.rowDetail}>{detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 14, paddingBottom: 38, gap: 18 },
  back: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 36 },
  rowRTL: { flexDirection: "row-reverse" },
  backText: { color: APP_CONFIG.brand.ink, fontSize: 14, fontWeight: "600" },
  headingGroup: { gap: 6 },
  subtitle: { color: APP_CONFIG.brand.muted, fontSize: 13, lineHeight: 19 },
  textRight: { textAlign: "right" },
  summaryCard: { padding: 13 },
  summaryRow: { flexDirection: "row", justifyContent: "space-around" },
  summaryItem: { alignItems: "center", gap: 4, minWidth: 76 },
  summaryIcon: { width: 33, height: 33, borderRadius: 11, backgroundColor: APP_CONFIG.brand.mint, alignItems: "center", justifyContent: "center" },
  summaryValue: { color: APP_CONFIG.brand.ink, fontSize: 15, fontWeight: "900" },
  summaryLabel: { color: APP_CONFIG.brand.muted, fontSize: 10 },
  section: { gap: 9 },
  sectionTitle: { fontSize: 16 },
  sectionCard: { paddingHorizontal: 13, paddingVertical: 5 },
  configRow: { minHeight: 42, flexDirection: "row", alignItems: "center", gap: 9, borderBottomWidth: 1, borderBottomColor: "#F0F3F0" },
  rowIcon: { width: 26, textAlign: "center", fontSize: 15 },
  rowLabel: { flex: 1, color: APP_CONFIG.brand.ink, fontSize: 12, fontWeight: "600" },
  rowDetail: { color: APP_CONFIG.brand.muted, fontSize: 10 },
  configNote: { color: APP_CONFIG.brand.muted, fontSize: 10, lineHeight: 16, paddingTop: 8, paddingBottom: 5 },
  warning: { flexDirection: "row", alignItems: "flex-start", gap: 9, backgroundColor: "#FFF5DF", borderRadius: 14, padding: 13 },
  warningText: { flex: 1, color: "#745820", fontSize: 11, lineHeight: 17 },
});
