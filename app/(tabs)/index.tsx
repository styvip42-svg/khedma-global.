import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { CATEGORIES, APP_CONFIG } from "@/config";
import { Card, Heading, PointsBadge, Screen } from "@/components/ui";
import { useApp } from "@/state/AppContext";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85";

export default function ExploreScreen() {
  const { t, isRTL, language, requests, points } = useApp();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const categories = CATEGORIES;
  const filteredRequests = useMemo(() => {
    const term = query.trim().toLowerCase();
    return requests.filter((request) => {
      const matchesCategory = !selectedCategory || request.categoryId === selectedCategory;
      const matchesSearch =
        !term ||
        request.title.toLowerCase().includes(term) ||
        request.location.toLowerCase().includes(term) ||
        request.description.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [query, requests, selectedCategory]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.topBar, isRTL && styles.rowRTL]}>
          <View style={[styles.brand, isRTL && styles.rowRTL]}>
            <View style={styles.logo}><Text style={styles.logoText}>خ</Text></View>
            <Text style={styles.brandName}>khedma</Text>
          </View>
          <PointsBadge points={points} />
        </View>

        <ImageBackground source={{ uri: HERO_IMAGE }} imageStyle={styles.heroImage} style={styles.hero}>
          <View style={styles.heroShade} />
          <View style={[styles.heroContent, isRTL && styles.alignRight]}>
            <View style={styles.heroPill}><Text style={styles.heroPillText}>✦  {t("freeClient")}</Text></View>
            <Text style={[styles.heroTitle, isRTL && styles.textRight]}>{t("greeting")}</Text>
            <Text style={[styles.heroSubtitle, isRTL && styles.textRight]}>{t("subtitle")}</Text>
            <Pressable onPress={() => router.push("/post")} style={[styles.heroAction, isRTL && styles.rowRTL]}>
              <Text style={styles.heroActionText}>{t("post")}</Text>
              <Ionicons name={isRTL ? "arrow-back" : "arrow-forward"} size={17} color="#fff" />
            </Pressable>
          </View>
          <View style={styles.heroIndex}><Text style={styles.heroIndexText}>01 / 03</Text></View>
        </ImageBackground>

        <View style={[styles.searchBox, isRTL && styles.rowRTL]}>
          <Ionicons name="search" size={19} color={APP_CONFIG.brand.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t("search")}
            placeholderTextColor="#97A29D"
            style={[styles.searchInput, { textAlign: isRTL ? "right" : "left" }]}
          />
          <Ionicons name="options-outline" size={19} color={APP_CONFIG.brand.green} />
        </View>

        <View style={[styles.sectionHeader, isRTL && styles.rowRTL]}>
          <Heading>{t("categories")}</Heading>
          <Pressable onPress={() => setSelectedCategory(null)}><Text style={styles.seeAll}>{t("seeAll")}</Text></Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
          {categories.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <Pressable
                key={category.id}
                onPress={() => setSelectedCategory(active ? null : category.id)}
                style={[styles.categoryItem, active && styles.categoryItemActive]}
              >
                <View style={[styles.categoryIcon, active && styles.categoryIconActive]}>
                  <Text style={styles.categoryEmoji}>{category.icon}</Text>
                </View>
                <Text numberOfLines={1} style={[styles.categoryName, active && styles.categoryNameActive]}>
                  {category.label[language]}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={[styles.sectionHeader, isRTL && styles.rowRTL]}>
          <View style={[styles.sectionTitleWrap, isRTL && styles.rowRTL]}>
            <Heading>{selectedCategory ? t("requests") : t("popular")}</Heading>
            <View style={styles.countBadge}><Text style={styles.countText}>{filteredRequests.length}</Text></View>
          </View>
          <Pressable onPress={() => router.push("/post")}><Text style={styles.seeAll}>+ {t("post")}</Text></Pressable>
        </View>

        {filteredRequests.length ? filteredRequests.map((request) => {
          const category = CATEGORIES.find((item) => item.id === request.categoryId);
          return (
            <Pressable key={request.id} onPress={() => router.push(`/request/${request.id}`)}>
              <Card style={styles.requestCard}>
                <View style={[styles.requestTop, isRTL && styles.rowRTL]}>
                  <View style={styles.requestIcon}><Text style={styles.requestEmoji}>{category?.icon ?? "🛠️"}</Text></View>
                  <View style={styles.requestMain}>
                    <Text numberOfLines={1} style={[styles.requestTitle, isRTL && styles.textRight]}>{request.title}</Text>
                    <Text style={[styles.requestCategory, isRTL && styles.textRight]}>
                      {category?.label[language] ?? request.categoryId}  ·  {request.location}
                    </Text>
                  </View>
                  <Ionicons name={isRTL ? "chevron-back" : "chevron-forward"} size={18} color="#9AA6A0" />
                </View>
                <View style={[styles.requestBottom, isRTL && styles.rowRTL]}>
                  <View style={[styles.clientChip, isRTL && styles.rowRTL]}>
                    <Ionicons name="person-circle-outline" size={16} color={APP_CONFIG.brand.muted} />
                    <Text style={styles.clientText}>{request.clientName}</Text>
                  </View>
                  <View style={[styles.timeChip, isRTL && styles.rowRTL]}>
                    <Ionicons name="time-outline" size={14} color={APP_CONFIG.brand.muted} />
                    <Text style={styles.timeText}>{t("recent")}</Text>
                  </View>
                </View>
              </Card>
            </Pressable>
          );
        }) : (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🔎</Text>
            <Text style={styles.emptyText}>{t("noRequests")}</Text>
          </Card>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 14, paddingBottom: 32, gap: 18 },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowRTL: { flexDirection: "row-reverse" },
  brand: { flexDirection: "row", gap: 9, alignItems: "center" },
  logo: { width: 36, height: 36, backgroundColor: APP_CONFIG.brand.green, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  logoText: { color: "#fff", fontSize: 22, fontWeight: "800" },
  brandName: { color: APP_CONFIG.brand.ink, fontSize: 20, fontWeight: "900", letterSpacing: -0.5 },
  hero: { height: 238, borderRadius: 24, overflow: "hidden", justifyContent: "center", backgroundColor: "#17483D" },
  heroImage: { borderRadius: 24 },
  heroShade: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(7, 37, 31, .62)" },
  heroContent: { padding: 21, alignItems: "flex-start", gap: 9 },
  alignRight: { alignItems: "flex-end" },
  heroPill: { backgroundColor: "rgba(255,255,255,.18)", borderRadius: 30, paddingVertical: 6, paddingHorizontal: 10 },
  heroPillText: { color: "#E8F7EF", fontSize: 11, fontWeight: "700" },
  heroTitle: { color: "#fff", fontSize: 29, lineHeight: 35, fontWeight: "800", maxWidth: 300 },
  textRight: { textAlign: "right" },
  heroSubtitle: { color: "#E6F2EE", fontSize: 13 },
  heroAction: { marginTop: 4, paddingVertical: 10, paddingHorizontal: 13, borderRadius: 12, backgroundColor: APP_CONFIG.brand.green, flexDirection: "row", alignItems: "center", gap: 7 },
  heroActionText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  heroIndex: { position: "absolute", bottom: 17, right: 18, backgroundColor: "rgba(0,0,0,.24)", paddingHorizontal: 9, paddingVertical: 5, borderRadius: 12 },
  heroIndexText: { color: "#fff", fontSize: 10, fontWeight: "700" },
  searchBox: { minHeight: 54, backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: APP_CONFIG.brand.border, alignItems: "center", paddingHorizontal: 15, gap: 11 },
  searchInput: { flex: 1, fontSize: 14, color: APP_CONFIG.brand.ink },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 3 },
  seeAll: { color: APP_CONFIG.brand.green, fontWeight: "700", fontSize: 13 },
  categoryRow: { gap: 13, paddingRight: 20 },
  categoryItem: { width: 74, alignItems: "center", gap: 7 },
  categoryItemActive: { opacity: 1 },
  categoryIcon: { width: 58, height: 58, borderRadius: 20, backgroundColor: "#E9F1EB", alignItems: "center", justifyContent: "center" },
  categoryIconActive: { backgroundColor: "#C9E7D7", borderWidth: 1, borderColor: APP_CONFIG.brand.green },
  categoryEmoji: { fontSize: 25 },
  categoryName: { fontSize: 11, color: APP_CONFIG.brand.muted, fontWeight: "600", textAlign: "center" },
  categoryNameActive: { color: APP_CONFIG.brand.green, fontWeight: "800" },
  sectionTitleWrap: { flexDirection: "row", alignItems: "center", gap: 8 },
  countBadge: { backgroundColor: APP_CONFIG.brand.mint, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3 },
  countText: { color: APP_CONFIG.brand.green, fontSize: 11, fontWeight: "800" },
  requestCard: { padding: 15, gap: 13, marginBottom: 10 },
  requestTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  requestIcon: { width: 50, height: 50, borderRadius: 16, backgroundColor: "#F0F5F0", alignItems: "center", justifyContent: "center" },
  requestEmoji: { fontSize: 23 },
  requestMain: { flex: 1, gap: 5 },
  requestTitle: { fontSize: 15, color: APP_CONFIG.brand.ink, fontWeight: "800" },
  requestCategory: { fontSize: 12, color: APP_CONFIG.brand.muted },
  requestBottom: { paddingTop: 11, borderTopColor: APP_CONFIG.brand.border, borderTopWidth: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  clientChip: { flexDirection: "row", alignItems: "center", gap: 4 },
  clientText: { color: APP_CONFIG.brand.muted, fontSize: 12 },
  timeChip: { flexDirection: "row", alignItems: "center", gap: 4 },
  timeText: { color: APP_CONFIG.brand.muted, fontSize: 11 },
  emptyCard: { alignItems: "center", gap: 9, paddingVertical: 25 },
  emptyIcon: { fontSize: 30 },
  emptyText: { color: APP_CONFIG.brand.muted, fontSize: 14 },
});
