import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Alert, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Button, Card, Heading, Pill, Screen } from "@/components/ui";
import { APP_CONFIG, CATEGORIES } from "@/config";
import { useApp } from "@/state/AppContext";

export default function RequestDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, isRTL, language, requests, points, unlockedRequestIds, unlockRequest } = useApp();
  const request = requests.find((item) => item.id === id);
  const unlocked = request ? unlockedRequestIds.includes(request.id) : false;

  const openLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(language === "ar" ? "تعذر فتح التطبيق" : "Could not open app");
    }
  };

  if (!request) {
    return (
      <Screen style={styles.center}>
        <Text style={styles.notFound}>{t("noRequests")}</Text>
        <Button title={t("back")} onPress={() => router.back()} secondary />
      </Screen>
    );
  }

  const category = CATEGORIES.find((item) => item.id === request.categoryId);
  const reveal = () => unlockRequest(request.id);
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.back()} style={[styles.back, isRTL && styles.rowRTL]}>
          <Ionicons name={isRTL ? "arrow-forward" : "arrow-back"} size={20} color={APP_CONFIG.brand.ink} />
          <Text style={styles.backText}>{t("back")}</Text>
        </Pressable>

        <View style={styles.heroTile}>
          <Text style={styles.heroEmoji}>{category?.icon ?? "🛠️"}</Text>
          <View style={styles.tileDotOne} />
          <View style={styles.tileDotTwo} />
        </View>

        <View style={[styles.titleRow, isRTL && styles.rowRTL]}>
          <View style={styles.titleCopy}>
            <Pill>{category?.label[language] ?? request.categoryId}</Pill>
            <Heading style={[styles.title, isRTL && styles.textRight]}>{request.title}</Heading>
          </View>
          <Ionicons name="bookmark-outline" size={22} color={APP_CONFIG.brand.green} />
        </View>

        <Card style={styles.infoCard}>
          <View style={[styles.infoRow, isRTL && styles.rowRTL]}>
            <View style={styles.infoIcon}><Ionicons name="location-outline" size={18} color={APP_CONFIG.brand.green} /></View>
            <View style={styles.infoText}>
              <Text style={[styles.infoLabel, isRTL && styles.textRight]}>{t("location")}</Text>
              <Text style={[styles.infoValue, isRTL && styles.textRight]}>{request.location}</Text>
            </View>
          </View>
          <View style={[styles.infoRow, isRTL && styles.rowRTL]}>
            <View style={styles.infoIcon}><Ionicons name="person-outline" size={18} color={APP_CONFIG.brand.green} /></View>
            <View style={styles.infoText}>
              <Text style={[styles.infoLabel, isRTL && styles.textRight]}>{language === "ar" ? "نشر بواسطة" : "Posted by"}</Text>
              <Text style={[styles.infoValue, isRTL && styles.textRight]}>{request.clientName}</Text>
            </View>
          </View>
        </Card>

        <View style={styles.section}>
          <Heading>{language === "ar" ? "عن العمل" : "About the work"}</Heading>
          <Text style={[styles.description, isRTL && styles.textRight]}>{request.description}</Text>
        </View>

        {request.photos.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.photoRow}>
            {request.photos.map((uri) => <Image key={uri} source={{ uri }} style={styles.photo} />)}
          </ScrollView>
        )}

        <Card style={styles.unlockCard}>
          <View style={[styles.unlockHeader, isRTL && styles.rowRTL]}>
            <View style={styles.lockIcon}><Ionicons name={unlocked ? "lock-open-outline" : "lock-closed-outline"} size={20} color={APP_CONFIG.brand.green} /></View>
            <View style={styles.unlockCopy}>
              <Text style={[styles.unlockTitle, isRTL && styles.textRight]}>{unlocked ? t("unlocked") : t("requestInfo")}</Text>
              <Text style={[styles.unlockHint, isRTL && styles.textRight]}>{unlocked ? request.phone : t("unlockHint")}</Text>
            </View>
            {!unlocked && <View style={styles.costTag}><Text style={styles.costText}>20 ✦</Text></View>}
          </View>
          {unlocked ? (
            <View style={[styles.contactButtons, isRTL && styles.rowRTL]}>
              <Button
                title={t("call")}
                onPress={() => openLink(`tel:${request.phone.replace(/[^\d+]/g, "")}`)}
                icon="call-outline"
                style={styles.contactButton}
              />
              <Button
                title={t("whatsapp")}
                onPress={() => openLink(`https://wa.me/${request.whatsapp.replace(/\D/g, "")}`)}
                secondary
                icon="logo-whatsapp"
                style={styles.contactButton}
              />
            </View>
          ) : (
            <Button
              title={`${t("unlock")} · 20 ${t("points")}`}
              onPress={reveal}
              disabled={points < APP_CONFIG.unlockCost}
              icon="key-outline"
            />
          )}
        </Card>
        <Text style={[styles.privacyNote, isRTL && styles.textRight]}>
          {language === "ar"
            ? "يتم الخصم مرة واحدة فقط لكل طلب. يتطلب تأكيد الدفع وفتح المعلومات حماية من الخادم في النسخة الإنتاجية."
            : "Points are deducted once per request. Production unlocks and payment validation must be authorized by a server."}
        </Text>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 14, paddingBottom: 35, gap: 19 },
  center: { alignItems: "center", justifyContent: "center", gap: 16, padding: 24 },
  notFound: { color: APP_CONFIG.brand.muted, fontSize: 15 },
  back: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 36 },
  rowRTL: { flexDirection: "row-reverse" },
  backText: { color: APP_CONFIG.brand.ink, fontSize: 14, fontWeight: "600" },
  heroTile: { height: 158, backgroundColor: "#DDF0E4", borderRadius: 24, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  heroEmoji: { fontSize: 76 },
  tileDotOne: { position: "absolute", width: 130, height: 130, borderRadius: 70, backgroundColor: "rgba(255,255,255,.35)", top: -73, left: -20 },
  tileDotTwo: { position: "absolute", width: 110, height: 110, borderRadius: 60, backgroundColor: "rgba(11,93,75,.08)", bottom: -66, right: -9 },
  titleRow: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  titleCopy: { flex: 1, gap: 10 },
  title: { fontSize: 24, lineHeight: 31 },
  textRight: { textAlign: "right" },
  infoCard: { gap: 16 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  infoIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: "#EFF6F0", alignItems: "center", justifyContent: "center" },
  infoText: { flex: 1, gap: 3 },
  infoLabel: { color: APP_CONFIG.brand.muted, fontSize: 11 },
  infoValue: { color: APP_CONFIG.brand.ink, fontSize: 14, fontWeight: "700" },
  section: { gap: 10 },
  description: { color: "#596A64", fontSize: 14, lineHeight: 23 },
  photoRow: { gap: 10 },
  photo: { width: 145, height: 120, borderRadius: 16 },
  unlockCard: { gap: 17, backgroundColor: "#F4FAF5", borderColor: "#D5E9DB" },
  unlockHeader: { flexDirection: "row", alignItems: "center", gap: 11 },
  lockIcon: { width: 43, height: 43, borderRadius: 14, backgroundColor: APP_CONFIG.brand.mint, alignItems: "center", justifyContent: "center" },
  unlockCopy: { flex: 1, gap: 4 },
  unlockTitle: { color: APP_CONFIG.brand.ink, fontSize: 14, fontWeight: "800" },
  unlockHint: { color: APP_CONFIG.brand.muted, fontSize: 12, lineHeight: 18 },
  costTag: { backgroundColor: "#FFF0CE", paddingHorizontal: 9, paddingVertical: 6, borderRadius: 12 },
  costText: { color: "#80500D", fontWeight: "800", fontSize: 12 },
  contactButtons: { flexDirection: "row", gap: 9 },
  contactButton: { flex: 1 },
  privacyNote: { color: APP_CONFIG.brand.muted, fontSize: 11, lineHeight: 18 },
});
