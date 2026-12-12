import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Button, Card, Field, Heading, Label, PointsBadge, Screen } from "@/components/ui";
import {
  APP_CONFIG,
  COUNTRIES,
  getPaymentMethods,
  PAYMENT_METHODS,
  POINT_PACKAGES,
} from "@/config";
import { useApp } from "@/state/AppContext";

const CCP_ACCOUNT = "00799999004020146291";

export default function WalletScreen() {
  const { t, isRTL, language, country, setCountry, points, topUps, addTopUp } = useApp();
  const [packageId, setPackageId] = useState(POINT_PACKAGES[0].id);
  const methods = useMemo(() => getPaymentMethods(country), [country]);
  const [methodId, setMethodId] = useState(methods[0]?.id ?? "bank-transfer");
  const [receipt, setReceipt] = useState("");
  const activeMethod = methods.find((method) => method.id === methodId) ?? methods[0];
  const selectedPackage = POINT_PACKAGES.find((item) => item.id === packageId) ?? POINT_PACKAGES[0];
  const isManualPayment = activeMethod?.kind === "manual";

  const chooseCountry = (code: string) => {
    setCountry(code);
    const newMethods = getPaymentMethods(code);
    setMethodId(newMethods[0]?.id ?? "bank-transfer");
  };

  const submit = () => {
    if (!activeMethod || activeMethod.kind !== "manual") {
      Alert.alert(
        language === "ar" ? "الدفع غير متاح حالياً" : "Checkout not configured",
        language === "ar"
          ? "لم يتم ربط بوابة الدفع بعد. يرجى اختيار طريقة تحويل يدوية."
          : "This provider has no connected checkout yet. Choose a manual transfer method.",
      );
      return;
    }
    if (!receipt.trim()) {
      Alert.alert(t("required"));
      return;
    }
    addTopUp({ packageId, methodId: activeMethod.id, receipt: receipt.trim() });
    setReceipt("");
    Alert.alert(t("paymentQueued"));
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.pageHeader, isRTL && styles.rowRTL]}>
          <View style={styles.headingCopy}>
            <Heading>{t("wallet")}</Heading>
            <Text style={[styles.subtitle, isRTL && styles.textRight]}>{t("topUp")}</Text>
          </View>
          <PointsBadge points={points} />
        </View>

        <View style={styles.balanceCard}>
          <View style={[styles.balanceTop, isRTL && styles.rowRTL]}>
            <Text style={styles.balanceLabel}>{language === "ar" ? "رصيدك الحالي" : "Available balance"}</Text>
            <View style={styles.sparkle}><Ionicons name="sparkles" size={18} color="#FFE7A6" /></View>
          </View>
          <View style={[styles.balanceLine, isRTL && styles.rowRTL]}>
            <Text style={styles.balanceNumber}>{points}</Text>
            <Text style={styles.balanceUnit}>{t("points")}</Text>
          </View>
          <Text style={[styles.balanceFoot, isRTL && styles.textRight]}>
            {language === "ar" ? "تحتاج 20 نقطة لفتح معلومات طلب واحد." : "Unlock a client's contact details for 20 points."}
          </Text>
        </View>

        <View style={styles.section}>
          <View style={[styles.sectionHeader, isRTL && styles.rowRTL]}>
            <Heading>{t("packages")}</Heading>
            <Text style={styles.rate}>{language === "ar" ? "200 نقطة = 2,000 دج" : "200 points = 2,000 DZD"}</Text>
          </View>
          {POINT_PACKAGES.map((item) => {
            const active = packageId === item.id;
            return (
              <Pressable key={item.id} onPress={() => setPackageId(item.id)}>
                <Card style={[styles.packageCard, active && styles.packageActive]}>
                  <View style={[styles.packageRow, isRTL && styles.rowRTL]}>
                    <View style={[styles.radio, active && styles.radioActive]}>
                      {active && <View style={styles.radioDot} />}
                    </View>
                    <View style={styles.packageInfo}>
                      <View style={[styles.packageNameRow, isRTL && styles.rowRTL]}>
                        <Text style={styles.packagePoints}>{item.points} {t("points")}</Text>
                        {item.popular && <Text style={styles.popular}>{language === "ar" ? "الأكثر طلباً" : "POPULAR"}</Text>}
                      </View>
                      <Text style={styles.packageRate}>
                        {language === "ar" ? "سعر أساسي: 10 دج لكل نقطة" : `DZD ${Math.round(item.priceDzd / item.points)} per point`}
                      </Text>
                    </View>
                    <Text style={styles.price}>{item.priceDzd.toLocaleString()} <Text style={styles.priceUnit}>{t("dzd")}</Text></Text>
                  </View>
                </Card>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.section}>
          <Heading>{t("country")}</Heading>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.countryRow}>
            {COUNTRIES.map((item) => {
              const active = item.code === country;
              return (
                <Pressable key={item.code} onPress={() => chooseCountry(item.code)} style={[styles.countryChip, active && styles.countryActive]}>
                  <Text style={[styles.countryText, active && styles.countryTextActive]}>{item.name[language]}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Heading>{t("payment")}</Heading>
          <View style={styles.methodList}>
            {methods.map((method) => {
              const active = methodId === method.id;
              return (
                <Pressable key={method.id} onPress={() => setMethodId(method.id)}>
                  <Card style={[styles.methodCard, active && styles.methodActive]}>
                    <View style={[styles.methodRow, isRTL && styles.rowRTL]}>
                      <View style={styles.methodIcon}>
                        <Ionicons
                          name={method.id === "paypal" ? "logo-paypal" : method.id === "redotpay" ? "card-outline" : "business-outline"}
                          size={20}
                          color={APP_CONFIG.brand.green}
                        />
                      </View>
                      <Text style={styles.methodName}>{method.label[language]}</Text>
                      <View style={[styles.radio, active && styles.radioActive]}>{active && <View style={styles.radioDot} />}</View>
                    </View>
                  </Card>
                </Pressable>
              );
            })}
          </View>
        </View>

        {activeMethod && (
          <Card style={styles.instructionsCard}>
            <View style={[styles.instructionsHeader, isRTL && styles.rowRTL]}>
              <Ionicons name="information-circle-outline" size={20} color={APP_CONFIG.brand.green} />
              <Text style={[styles.instructionsTitle, isRTL && styles.textRight]}>{activeMethod.label[language]}</Text>
            </View>
            <Text style={[styles.instructions, isRTL && styles.textRight]}>{activeMethod.instructions[language]}</Text>
            {country === "DZ" && (activeMethod.id === "ccp" || activeMethod.id === "edahabia") && (
              <View style={styles.accountBox}>
                <Text style={[styles.accountLabel, isRTL && styles.textRight]}>{t("account")}</Text>
                <Text selectable style={styles.accountNumber}>{CCP_ACCOUNT}</Text>
              </View>
            )}
            {isManualPayment ? (
              <>
                <Field
                  label={t("receipt")}
                  value={receipt}
                  onChangeText={setReceipt}
                  placeholder={language === "ar" ? "رقم العملية أو مرجع الإيصال" : "Transfer ID or receipt reference"}
                  autoCapitalize="none"
                />
                <Button
                  title={`${t("submitPayment")} · ${selectedPackage.points} ${t("points")}`}
                  onPress={submit}
                  icon="receipt-outline"
                />
              </>
            ) : (
              <View style={[styles.notConfigured, isRTL && styles.rowRTL]}>
                <Ionicons name="time-outline" size={17} color="#8C6925" />
                <Text style={[styles.notConfiguredText, isRTL && styles.textRight]}>
                  {language === "ar" ? "سيتم تفعيل الدفع الإلكتروني بعد إعداد حساب رسمي." : "Online checkout will be enabled once an official payment account is configured."}
                </Text>
              </View>
            )}
          </Card>
        )}

        <Text style={[styles.reviewNote, isRTL && styles.textRight]}>{t("reviewNote")}</Text>

        {topUps.length > 0 && (
          <View style={styles.section}>
            <Heading>{language === "ar" ? "سجل الشحن" : "Top-up history"}</Heading>
            {topUps.slice(0, 5).map((topUp) => {
              const pack = POINT_PACKAGES.find((item) => item.id === topUp.packageId);
              const method = PAYMENT_METHODS.find((item) => item.id === topUp.methodId);
              return (
                <Card key={topUp.id} style={styles.historyCard}>
                  <View style={[styles.historyRow, isRTL && styles.rowRTL]}>
                    <View style={styles.historyIcon}><Ionicons name="receipt-outline" size={18} color={APP_CONFIG.brand.green} /></View>
                    <View style={styles.historyInfo}>
                      <Text style={styles.historyTitle}>{pack?.points ?? 0} {t("points")}</Text>
                      <Text style={styles.historyMethod}>{method?.label[language]} · {topUp.receipt}</Text>
                    </View>
                    <Text style={styles.pending}>{t("pending")}</Text>
                  </View>
                </Card>
              );
            })}
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 22, paddingBottom: 38, gap: 20 },
  pageHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  headingCopy: { gap: 5 },
  subtitle: { color: APP_CONFIG.brand.muted, fontSize: 13 },
  textRight: { textAlign: "right" },
  rowRTL: { flexDirection: "row-reverse" },
  balanceCard: { backgroundColor: APP_CONFIG.brand.green, borderRadius: 23, padding: 21, gap: 9, overflow: "hidden" },
  balanceTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  balanceLabel: { color: "#E2F2EB", fontSize: 13, fontWeight: "600" },
  sparkle: { width: 35, height: 35, borderRadius: 12, backgroundColor: "rgba(255,255,255,.16)", alignItems: "center", justifyContent: "center" },
  balanceLine: { flexDirection: "row", alignItems: "baseline", gap: 8 },
  balanceNumber: { color: "#fff", fontSize: 42, fontWeight: "900", letterSpacing: -1 },
  balanceUnit: { color: "#D6EBE2", fontSize: 14, fontWeight: "700" },
  balanceFoot: { color: "#D6EBE2", fontSize: 12 },
  section: { gap: 11 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10 },
  rate: { color: APP_CONFIG.brand.muted, fontSize: 10, fontWeight: "600" },
  packageCard: { padding: 14 },
  packageActive: { borderColor: APP_CONFIG.brand.green, backgroundColor: "#F5FAF6", borderWidth: 1.5 },
  packageRow: { flexDirection: "row", alignItems: "center", gap: 11 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: "#B7C3BD", alignItems: "center", justifyContent: "center" },
  radioActive: { borderColor: APP_CONFIG.brand.green },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: APP_CONFIG.brand.green },
  packageInfo: { flex: 1, gap: 4 },
  packageNameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  packagePoints: { color: APP_CONFIG.brand.ink, fontWeight: "800", fontSize: 14 },
  popular: { backgroundColor: "#FFF0CE", color: "#80500D", fontSize: 8, fontWeight: "900", borderRadius: 5, overflow: "hidden", paddingHorizontal: 5, paddingVertical: 3 },
  packageRate: { color: APP_CONFIG.brand.muted, fontSize: 10 },
  price: { color: APP_CONFIG.brand.green, fontWeight: "900", fontSize: 15 },
  priceUnit: { fontSize: 10 },
  countryRow: { gap: 8, paddingRight: 20 },
  countryChip: { paddingHorizontal: 13, paddingVertical: 9, borderRadius: 13, borderWidth: 1, borderColor: APP_CONFIG.brand.border, backgroundColor: "#fff" },
  countryActive: { borderColor: APP_CONFIG.brand.green, backgroundColor: APP_CONFIG.brand.mint },
  countryText: { color: APP_CONFIG.brand.muted, fontSize: 12, fontWeight: "600" },
  countryTextActive: { color: APP_CONFIG.brand.green, fontWeight: "800" },
  methodList: { gap: 8 },
  methodCard: { padding: 12 },
  methodActive: { borderColor: APP_CONFIG.brand.green, backgroundColor: "#F8FCF9" },
  methodRow: { flexDirection: "row", alignItems: "center", gap: 11 },
  methodIcon: { width: 37, height: 37, borderRadius: 12, backgroundColor: APP_CONFIG.brand.mint, alignItems: "center", justifyContent: "center" },
  methodName: { flex: 1, color: APP_CONFIG.brand.ink, fontSize: 14, fontWeight: "700" },
  instructionsCard: { gap: 13, padding: 16 },
  instructionsHeader: { flexDirection: "row", alignItems: "center", gap: 7 },
  instructionsTitle: { flex: 1, color: APP_CONFIG.brand.ink, fontWeight: "800", fontSize: 14 },
  instructions: { color: APP_CONFIG.brand.muted, fontSize: 12, lineHeight: 19 },
  accountBox: { backgroundColor: "#F5F8F5", borderRadius: 13, padding: 12, gap: 5 },
  accountLabel: { color: APP_CONFIG.brand.muted, fontSize: 11 },
  accountNumber: { color: APP_CONFIG.brand.ink, fontSize: 18, fontWeight: "800", letterSpacing: 0.6 },
  notConfigured: { backgroundColor: "#FFF7E5", borderRadius: 12, padding: 12, flexDirection: "row", gap: 8, alignItems: "flex-start" },
  notConfiguredText: { flex: 1, color: "#73561D", fontSize: 12, lineHeight: 18 },
  reviewNote: { color: APP_CONFIG.brand.muted, fontSize: 11, lineHeight: 18 },
  historyCard: { padding: 12 },
  historyRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  historyIcon: { width: 35, height: 35, borderRadius: 12, backgroundColor: APP_CONFIG.brand.mint, alignItems: "center", justifyContent: "center" },
  historyInfo: { flex: 1, gap: 3 },
  historyTitle: { color: APP_CONFIG.brand.ink, fontSize: 13, fontWeight: "700" },
  historyMethod: { color: APP_CONFIG.brand.muted, fontSize: 10 },
  pending: { color: "#A36B11", fontSize: 10, fontWeight: "800" },
});
