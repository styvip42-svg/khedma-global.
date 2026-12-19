
                    <View style={styles.countBadge}>
              <Text style={styles.countText}>
                {filtere<View style={[styles.quickActions, isRTL && styles.rowRTL]}>
          <Pressable
            style={styles.quickimport { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ImageBackground,
  Modal,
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

const BLUE = "#1769AA";
const NAVY = "#123B63";
const LIGHT_BLUE = "#EAF4FC";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85";

export default function ExploreScreen() {
  const { t, isRTL, language, requests, points } = useApp();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showDhikr, setShowDhikr] = useState(true);

  const filteredRequests = useMemo(() => {
    const term = query.trim().toLowerCase();

    return requests.filter((request) => {
      const matchesCategory =
        !selectedCategory || request.categoryId === selectedCategory;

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
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.topBar, isRTL && styles.rowRTL]}>
          <View style={[styles.brand, isRTL && styles.rowRTL]}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>خ</Text>
            </View>
            <View>
              <Text style={styles.brandName}>KHEDMA</Text>
              <Text style={styles.brandSubtitle}>خدماتك أقرب إليك</Text>
            </View>
          </View>

          <PointsBadge points={points} />
        </View>

        {/* Welcome */}
        <View style={[styles.welcome, isRTL && styles.alignRight]}>
          <Text style={[styles.welcomeTitle, isRTL && styles.textRight]}>
            {t("greeting")}
          </Text>
          <Text style={[styles.welcomeSubtitle, isRTL && styles.textRight]}>
            {t("subtitle")}
          </Text>
        </View>

        {/* Hero */}
        <ImageBackground
          source={{ uri: HERO_IMAGE }}
          imageStyle={styles.heroImage}
          style={styles.hero}
        >
          <View style={styles.heroShade} />

          <View style={[styles.heroContent, isRTL && styles.alignRight]}>
            <View style={styles.heroPill}>
              <Text style={styles.heroPillText}>
                ✦  KHEDMA
              </Text>
            </View>

            <Text style={[styles.heroTitle, isRTL && styles.textRight]}>
              اعثر على الخدمة التي تحتاجها بسهولة
            </Text>

            <Text style={[styles.heroSubtitle, isRTL && styles.textRight]}>
              تواصل مع أصحاب الخدمات واطلب ما تحتاجه.
            </Text>

            <Pressable
              onPress={() => router.push("/post")}
              style={[styles.heroAction, isRTL && styles.rowRTL]}
            >
              <Text style={styles.heroActionText}>{t("post")}</Text>
              <Ionicons
                name={isRTL ? "arrow-back" : "arrow-forward"}
                size={18}
                color="#fff"
              />
            </Pressable>
          </View>
        </ImageBackground>

        {/* Search */}
        <View style={[styles.searchBox, isRTL && styles.rowRTL]}>
          <Ionicons name="search" size={20} color={BLUE} />

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t("search")}
            placeholderTextColor="#8297AA"
            style={[
              styles.searchInput,
              { textAlign: isRTL ? "right" : "left" },
            ]}
          />

          <Ionicons name="options-outline" size={21} color={BLUE} />
        </View>

        {/* Quick actions */}
Card}
            onPress={() => router.push("/post")}
          >
            <View style={styles.quickIcon}>
              <Ionicons name="add-circle-outline" size={25} color={BLUE} />
            </View>
            <Text style={styles.quickTitle}>طلب خدمة</Text>
            <Text style={styles.quickSubtitle}>انشر طلبك الآن</Text>
          </Pressable>

          <Pressable
            style={styles.quickCard}
            onPress={() => router.push("/wallet")}
          >
            <View style={styles.quickIcon}>
              <Ionicons name="wallet-outline" size={25} color={BLUE} />
            </View>
            <Text style={styles.quickTitle}>محفظتي</Text>
            <Text style={styles.quickSubtitle}>رصيد ونقاط</Text>
          </Pressable>
        </View>

        {/* Categories */}
        <View style={[styles.sectionHeader, isRTL && styles.rowRTL]}>
          <Heading>{t("categories")}</Heading>

          <Pressable onPress={() => setSelectedCategory(null)}>
            <Text style={styles.seeAll}>{t("seeAll")}</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;

            return (
              <Pressable
                key={category.id}
                onPress={() =>
                  setSelectedCategory(active ? null : category.id)
                }
                style={styles.categoryItem}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    active && styles.categoryIconActive,
                  ]}
                >
                  <Text style={styles.categoryEmoji}>
                    {category.icon}
                  </Text>
                </View>

                <Text
                  numberOfLines={1}
                  style={[
                    styles.categoryName,
                    active && styles.categoryNameActive,
                  ]}
                >
                  {category.label[language]}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Requests */}
        <View style={[styles.sectionHeader, isRTL && styles.rowRTL]}>
          <View style={[styles.sectionTitleWrap, isRTL && styles.rowRTL]}>
            <Heading>
              {selectedCategory ? t("requests") : t("popular")}
            </Heading>

dRequests.length}
              </Text>
            </View>
          </View>

          <Pressable onPress={() => router.push("/post")}>
            <Text style={styles.seeAll}>+ {t("post")}</Text>
          </Pressable>
        </View>

        {filteredRequests.length ? (
          filteredRequests.map((request) => {
            const category = CATEGORIES.find(
              (item) => item.id === request.categoryId
            );

            return (
              <Pressable
                key={request.id}
                onPress={() => router.push(`/request/${request.id}`)}
              >
                <Card style={styles.requestCard}>
                  <View style={[styles.requestTop, isRTL && styles.rowRTL]}>
                    <View style={styles.requestIcon}>
                      <Text style={styles.requestEmoji}>
                        {category?.icon ?? "🛠️"}
                      </Text>
                    </View>

                    <View style={styles.requestMain}>
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.requestTitle,
                          isRTL && styles.textRight,
                        ]}
                      >
                        {request.title}
                      </Text>

                      <Text
                        style={[
                          styles.requestCategory,
                          isRTL && styles.textRight,
                        ]}
                      >
                        {category?.label[language] ?? request.categoryId}
                        {" · "}
                        {request.location}
                      </Text>
                    </View>

                    <Ionicons
                      name={isRTL ? "chevron-back" : "chevron-forward"}
                      size={20}
                      color="#8297AA"
                    />
                  </View>

                  <View
                    style={[
                      styles.requestBottom,
                      isRTL && styles.rowRTL,
                    ]}
                  >
                    <View style={[styles.clientChip, isRTL && styles.rowRTL]}>
                      <Ionicons
                        name="person-circle-outline"
                        size={17}
                        color={BLUE}
                      />
                      <Text style={styles.clientText}>
                        {request.clientName}
                      </Text>
                    </View>

                    <View style={[styles.timeChip, isRTL && styles.rowRTL]}>
                      <Ionicons
                        name="time-outline"
                        size={15}
                        color={BLUE}
                      />
                      <Text style={styles.timeText}>{t("recent")}</Text>
                    </View>
                  </View>
                </Card>
              </Pressable>
            );
          })
        ) : (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🔎</Text>
            <Text style={styles.emptyText}>{t("noRequests")}</Text>
          </Card>
        )}
      </ScrollView>

      {/* Dhikr welcome popup */}
      <Modal
        visible={showDhikr}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDhikr(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.dhikrCard}>
            <View style={styles.dhikrIcon}>
              <Ionicons name="moon-outline" size={32} color={BLUE} />
            </View>

            <Text style={styles.dhikrTitle}>ذكر الله يطمئن القلوب</Text>

            <Text style={styles.dhikrText}>
              سُبْحَانَ اللَّهِ وَبِحَمْدِهِ،
              سُبْحَانَ اللَّهِ الْعَظِيمِ
            </Text>

            <Text style={styles.dhikrDescription}>
              ابدأ يومك بذكر الله، واجعل عملك نافعاً ومباركاً.
            </Text>

            <Pressable
              style={styles.dhikrButton}
              onPress={() => setShowDhikr(false)}
            >
              <Text style={styles.dhikrButtonText}>ابدأ الاستخدام</Text>
            </Pressable>

            <Pressable onPress={() => setShowDhikr(false)}>
              <Text style={styles.closeText}>إغلاق</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 18,
    paddingTop: 14,
    paddingBottom: 35,
    gap: 19,
  },
  rowRTL: {
    flexDirection: "row-reverse",
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  logo: {
    width: 43,
    height: 43,
    backgroundColor: BLUE,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "900",
  },
  brandName: {
    color: NAVY,
    fontSize: 19,
    fontWeight: "900",
  },
  brandSubtitle: {
    color: "#8297AA",
    fontSize: 10,
  },
  welcome: {
    gap: 5,
    alignItems: "flex-start",
  },
  alignRight: {
    alignItems: "flex-end",
  },
  textRight: {
    textAlign: "right",
  },
  welcomeTitle: {
    color: NAVY,
    fontSize: 23,
    fontWeight: "900",
  },
  welcomeSubtitle: {
    color: "#8297AA",
    fontSize: 13,
  },
  hero: {
    height: 240,
    borderRadius: 23,
    overflow: "hidden",
    justifyContent: "center",
    backgroundColor: NAVY,
  },
  heroImage: {
    borderRadius: 23,
  },
  heroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(8,37,69,0.72)",
  },
  heroContent: {
    padding: 20,
    alignItems: "flex-start",
    gap: 10,
  },
  heroPill: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  heroPillText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "800",
  },
  heroTitle: {
    color: "#fff",
    fontSize: 23,
    lineHeight: 32,
    fontWeight: "900",
    maxWidth: 300,
  },
  heroSubtitle: {
    color: "#E5F1FC",
    fontSize: 12,
  },
  heroAction: {
    marginTop: 5,
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: BLUE,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  heroActionText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "800",
  },
  searchBox: {
    minHeight: 54,
    backgroundColor: "#fff",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#DCEAF6",
    alignItems: "center",
    paddingHorizontal: 15,
    gap: 11,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: NAVY,
  },
  quickActions: {
    flexDirection: "row",
    gap: 12,
  },
  quickCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 17,
    padding: 13,
    borderWidth: 1,
    borderColor: "#E0ECF6",
    gap: 6,
  },
  quickIcon: {
    width: 43,
    height: 43,
    backgroundColor: LIGHT_BLUE,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },
  quickTitle: {
    color: NAVY,
    fontSize: 14,
    fontWeight: "900",
  },
  quickSubtitle: {
    color: "#8297AA",
    fontSize: 11,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 3,
  },
  seeAll: {
    color: BLUE,
    fontWeight: "800",
    fontSize: 13,
  },
  categoryRow: {
    gap: 13,
    paddingRight: 15,
  },
  categoryItem: {
    width: 75,
    alignItems: "center",
    gap: 7,
  },
  categoryIcon: {
    width: 58,
    height: 58,
    borderRadius: 19,
    backgroundColor: LIGHT_BLUE,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryIconActive: {
    backgroundColor: "#CDE6FA",
    borderWidth: 1.5,
    borderColor: BLUE,
  },
  categoryEmoji: {
    fontSize: 25,
  },
  categoryName: {
    fontSize: 11,
    color: "#8297AA",
    fontWeight: "700",
    textAlign: "center",
  },
  categoryNameActive: {
    color: BLUE,
    fontWeight: "900",
  },
  sectionTitleWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  countBadge: {
    backgroundColor: LIGHT_BLUE,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  countText: {
    color: BLUE,
    fontSize: 11,
    fontWeight: "900",
  },
  requestCard: {
    padding: 15,
    gap: 13,
    marginBottom: 10,
  },
  requestTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  requestIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: LIGHT_BLUE,
    alignItems: "center",
    justifyContent: "center",
  },
  requestEmoji: {
    fontSize: 23,
  },
  requestMain: {
    flex: 1,
    gap: 5,
  },
  requestTitle: {
    fontSize: 15,
    color: NAVY,
    fontWeight: "900",
  },
  requestCategory: {
    fontSize: 12,
    color: "#8297AA",
  },
  requestBottom: {
    paddingTop: 11,
    borderTopColor: "#E5EDF5",
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  clientChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  clientText: {
    color: "#8297AA",
    fontSize: 12,
  },
  timeChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  timeText: {
    color: "#8297AA",
    fontSize: 11,
  },
  emptyCard: {
    alignItems: "center",
    gap: 9,
    paddingVertical: 25,
  },
  emptyIcon: {
    fontSize: 30,
  },
  emptyText: {
    color: "#8297AA",
    fontSize: 14,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(8,30,53,0.65)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  dhikrCard: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
    gap: 17,
  },
  dhikrIcon: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: LIGHT_BLUE,
    alignItems: "center",
    justifyContent: "center",
  },
  dhikrTitle: {
    color: NAVY,
    fontSize: 20,
    fontWeight: "900",
  },
  dhikrText: {
    color: BLUE,
    fontSize: 20,
    lineHeight: 36,
    fontWeight: "800",
    textAlign: "center",
  },
  dhikrDescription: {
    color: "#8297AA",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 23,
  },
  dhikrButton: {
    width: "100%",
    backgroundColor: BLUE,
    padding: 15,
    borderRadius: 14,
    alignItems: "center",
  },
  dhikrButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "900",
  },
  closeText: {
    color: "#8297AA",
    fontSize: 13,
  },
});
