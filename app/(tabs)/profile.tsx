import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Card, Heading, PointsBadge, Screen } from "@/components/ui";
import { APP_CONFIG } from "@/config";
import { useApp } from "@/state/AppContext";

export default function ProfileScreen() {
  const { t, isRTL, language, toggleLanguage, country, points, requests, topUps } = useApp();
  const menu = [
    { icon: "globe-outline" as const, label: t("language"), detail: language === "ar" ? "العربية" : "English", onPress: toggleLanguage },
    { icon: "location-outline" as const, label: t("country"), detail: country, onPress: () => router.push("/wallet") },
    {
      icon: "chatbubble-ellipses-outline" as const,
      label: t("help"),
      detail: "",
      onPress: () =>
        Linking.openURL(`https://wa.me/${APP_CONFIG.supportWhatsApp}`).catch(() =>
          Alert.alert(language === "ar" ? "تعذر فتح واتساب" : "Could not open WhatsApp"),
        ),
    },
  ];

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.pageHeader, isRTL && styles.rowRTL]}>
          <Heading>{t("profileTitle")}</Heading>
          <PointsBadge points={points} />
        </View>
        <Card style={styles.profileCard}>
          <View style={styles.avatar}><Text style={styles.avatarText}>K</Text></View>
          <Text style={styles.name}>{language === "ar" ? "مرحباً بك في خِدمة" : "Welcome to Khedma"}</Text>
          <Text style={styles.role}>{t("role")}</Text>
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{requests.length}</Text>
              <Text style={styles.statLabel}>{t("requests")}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{topUps.length}</Text>
              <Text style={styles.statLabel}>{language === "ar" ? "عمليات الشحن" : "Top-ups"}</Text>
            </View>
          </View>
        </Card>

        <View style={styles.menuSection}>
          <Text style={[styles.menuHeading, isRTL && styles.textRight]}>{language === "ar" ? "الإعدادات" : "Preferences"}</Text>
          <Card style={styles.menuCard}>
            {menu.map((item, index) => (
              <Pressable key={item.label} onPress={item.onPress} style={[styles.menuRow, isRTL && styles.rowRTL, index > 0 && styles.menuBorder]}>
                <View style={styles.menuIcon}><Ionicons name={item.icon} size={19} color={APP_CONFIG.brand.green} /></View>
                <Text style={[styles.menuLabel, isRTL && styles.textRight]}>{item.label}</Text>
                {item.detail ? <Text style={styles.menuDetail}>{item.detail}</Text> : null}
                <Ionicons name={isRTL ? "chevron-back" : "chevron-forward"} size={17} color="#9AA6A0" />
              </Pressable>
            ))}
          </Card>
        </View>

        <View style={styles.menuSection}>
          <Text style={[styles.menuHeading, isRTL && styles.textRight]}>{language === "ar" ? "إدارة التطبيق" : "App management"}</Text>
          <Pressable onPress={() => router.push("/admin")}>
            <Card style={styles.adminCard}>
              <View style={[styles.adminContent, isRTL && styles.rowRTL]}>
                <View style={styles.adminIcon}><Ionicons name="settings-outline" size={21} color={APP_CONFIG.brand.green} /></View>
                <View style={styles.adminCopy}>
                  <Text style={[styles.adminTitle, isRTL && styles.textRight]}>{t("admin")}</Text>
                  <Text style={[styles.adminSubtitle, isRTL && styles.textRight]}>
                    {language === "ar" ? "المهارات والحقول ووسائل الدفع" : "Skills, fields & payment methods"}
                  </Text>
                </View>
                <Ionicons name={isRTL ? "chevron-back" : "chevron-forward"} size={18} color="#9AA6A0" />
              </View>
            </Card>
          </Pressable>
        </View>

        <View style={styles.brandFooter}>
          <View style={styles.footerLogo}><Text style={styles.footerLogoText}>خ</Text></View>
          <Text style={styles.footerText}>Khedma · {language === "ar" ? "المهارة تلتقي بالفرصة" : "Skills meet opportunity"}</Text>
          <Text style={styles.version}>v1.0.0</Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 22, paddingBottom: 40, gap: 20 },
  pageHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowRTL: { flexDirection: "row-reverse" },
  textRight: { textAlign: "right" },
  profileCard: { alignItems: "center", paddingVertical: 23, gap: 7 },
  avatar: { width: 76, height: 76, borderRadius: 26, backgroundColor: APP_CONFIG.brand.mint, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  avatarText: { color: APP_CONFIG.brand.green, fontSize: 35, fontWeight: "900" },
  name: { color: APP_CONFIG.brand.ink, fontSize: 18, fontWeight: "800" },
  role: { color: APP_CONFIG.brand.muted, fontSize: 12 },
  stats: { flexDirection: "row", alignItems: "center", marginTop: 12, gap: 32 },
  stat: { alignItems: "center", gap: 3 },
  statNumber: { color: APP_CONFIG.brand.green, fontSize: 17, fontWeight: "900" },
  statLabel: { color: APP_CONFIG.brand.muted, fontSize: 10 },
  statDivider: { height: 30, width: 1, backgroundColor: APP_CONFIG.brand.border },
  menuSection: { gap: 10 },
  menuHeading: { color: APP_CONFIG.brand.muted, fontSize: 12, fontWeight: "700", paddingHorizontal: 3 },
  menuCard: { paddingVertical: 0, paddingHorizontal: 13 },
  menuRow: { minHeight: 57, flexDirection: "row", alignItems: "center", gap: 11 },
  menuBorder: { borderTopWidth: 1, borderTopColor: APP_CONFIG.brand.border },
  menuIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: "#EEF6F0", alignItems: "center", justifyContent: "center" },
  menuLabel: { flex: 1, color: APP_CONFIG.brand.ink, fontWeight: "600", fontSize: 13 },
  menuDetail: { color: APP_CONFIG.brand.muted, fontSize: 12 },
  adminCard: { borderColor: "#CFE4D5", backgroundColor: "#F5FAF6" },
  adminContent: { flexDirection: "row", alignItems: "center", gap: 11 },
  adminIcon: { width: 40, height: 40, borderRadius: 13, backgroundColor: APP_CONFIG.brand.mint, alignItems: "center", justifyContent: "center" },
  adminCopy: { flex: 1, gap: 4 },
  adminTitle: { color: APP_CONFIG.brand.ink, fontSize: 14, fontWeight: "800" },
  adminSubtitle: { color: APP_CONFIG.brand.muted, fontSize: 11 },
  brandFooter: { alignItems: "center", gap: 7, paddingVertical: 8 },
  footerLogo: { width: 32, height: 32, backgroundColor: APP_CONFIG.brand.green, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  footerLogoText: { color: "#fff", fontSize: 19, fontWeight: "800" },
  footerText: { color: APP_CONFIG.brand.muted, fontSize: 11, fontWeight: "600" },
  version: { color: "#A0AAA5", fontSize: 10 },
});
