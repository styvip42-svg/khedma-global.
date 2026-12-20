import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Modal,
  StatusBar,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { CATEGORIES, APP_CONFIG } from "@/config";
import { useApp } from "@/state/AppContext";

const COLORS = {
  primary: "#1769AA",
  dark: "#104B80",
  background: "#F3F7FC",
  white: "#FFFFFF",
  text: "#18324B",
  muted: "#7B8DA1",
  border: "#E5EDF5",
  lightBlue: "#E8F2FC",
  green: "#15966A",
};

export default function HomeScreen() {
  const {
    language,
    isRTL,
    toggleLanguage,
    points,
    requests,
  } = useApp();

  const isArabic = language === "ar";

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showDhikr, setShowDhikr] = useState(true);

  const words = {
    welcome: isArabic ? "مرحباً بك في" : "Welcome to",
    subtitle: isArabic
      ? "منصتك الشاملة للخدمات والمهنيين"
      : "Your complete services marketplace",
    search: isArabic ? "ابحث عن خدمة أو مهني..." : "Search for a service or professional...",
    categories: isArabic ? "اكتشف جميع الخدمات" : "Explore all services",
    all: isArabic ? "الكل" : "All",
    recent: isArabic ? "أحدث طلبات العمل" : "Latest job requests",
    post: isArabic ? "أضف طلب عمل" : "Post a job",
    wallet: isArabic ? "محفظتي" : "My wallet",
    balance: isArabic ? "رصيدك الحالي" : "Your balance",
    points: isArabic ? "نقطة" : "Points",
    empty: isArabic ? "لا توجد طلبات مطابقة" : "No matching requests",
    location: isArabic ? "الموقع غير محدد" : "Location not specified",
    details: isArabic ? "التفاصيل" : "Details",
    cost: isArabic ? "تكلفة كشف معلومات الاتصال" : "Contact unlock cost",
    dhikrTitle: isArabic ? "ذكر الله" : "Remember Allah",
    dhikr: isArabic
      ? "سُبْحَانَ اللهِ وَبِحَمْدِهِ، سُبْحَانَ اللهِ الْعَظِيمِ"
      : "Glory be to Allah and praise Him. Glory be to Allah, the Almighty.",
    dhikrMessage: isArabic
      ? "ابدأ يومك بذكر الله، واجعل عملك نافعاً ومباركاً."
      : "Start your day remembering Allah.",
    continue: isArabic ? "متابعة" : "Continue",
    join: isArabic ? "انضم إلينا كمهني" : "Join as a professional",
    customer: isArabic ? "هل تبحث عن مهني؟" : "Looking for a professional?",
    professional: isArabic ? "هل تريد الحصول على عمل؟" : "Looking for more jobs?",
    customerAction: isArabic ? "انشر طلبك الآن" : "Post your job",
    professionalAction: isArabic ? "اكتشف فرص العمل" : "Explore job opportunities",
    popular: isArabic ? "تخصصاتنا" : "Our categories",
    trust: isArabic ? "خدمات مهنية موثوقة" : "Trusted professional services",
    quality: isArabic ? "سرعة وجودة عالية" : "Fast and quality service",
    count: isArabic ? "تخصص متاح" : "Available categories",
  };

  const filteredRequests = useMemo(() => {
    const term = search.trim().toLowerCase();

    return requests.filter((request) => {
      const matchesCategory =
        selectedCategory === "all" ||
        request.categoryId === selectedCategory;

      const matchesSearch =
        !term ||
        request.title.toLowerCase().includes(term) ||
        request.description.toLowerCase().includes(term) ||
        request.location.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [requests, search, selectedCategory]);

  const getCategory = (categoryId: string) =>
    CATEGORIES.find((item) => item.id === categoryId);

  const openRequest = (requestId: string) => {
    router.push(`/request/${requestId}`);
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={[styles.header, isRTL && styles.rowReverse]}>
          <View style={[styles.brandArea, isRTL && styles.rowReverse]}>
            <View style={styles.logo}>
              <Ionicons name="home" size={25} color={COLORS.white} />
            </View>
            <View>
              <Text style={styles.brandName}>KHEDMA</Text>
              <Text style={styles.brandSubtitle}>
                {isArabic ? "خدماتك في مكان واحد" : "Services in one place"}
              </Text>
            </View>
          </View>

          <Pressable style={styles.languageButton} onPress={toggleLanguage}>
            <Ionicons name="language-outline" size={20} color={COLORS.primary} />
            <Text style={styles.languageText}>
              {isArabic ? "EN" : "ع"}
            </Text>
          </Pressable>
        </View>

        {/* WELCOME */}
        <View style={[styles.welcomeSection, isRTL && styles.alignRight]}>
          <Text style={styles.welcomeSmall}>{words.welcome}</Text>
          <Text style={styles.welcomeTitle}>KHEDMA 👋</Text>
          <Text style={styles.welcomeSubtitle}>{words.subtitle}</Text>
        </View>

        {/* MAIN ADVERTISEMENT */}
        <View style={styles.heroCard}>
          <Image
            source={require("../../assets/professionals-group.png")}
            style={styles.heroImage}
            resizeMode="contain"
          />
          <View style={styles.heroBottom}>
            <Text style={styles.heroTitle}>{words.trust}</Text>
            <Text style={styles.heroSubtitle}>{words.quality}</Text>
          </View>
        </View>

        {/* CUSTOMER AND PROFESSIONAL ACTIONS */}
        <View style={styles.roleCards}>
          <Pressable
            style={styles.roleCard}
            onPress={() => router.push("/post")}
          >
            <View style={styles.roleIconBlue}>
              <Ionicons name="search-outline" size={25} color={COLORS.white} />
            </View>
            <Text style={styles.roleTitle}>{words.customer}</Text>
            <Text style={styles.roleDescription}>{words.customerAction}</Text>
            <View style={styles.roleArrow}>
              <Ionicons name="arrow-forward" size={17} color={COLORS.primary} />
            </View>
          </Pressable>

          <Pressable
            style={[styles.roleCard, styles.roleCardGreen]}
            onPress={() => router.push("/profile")}
          >
            <View style={styles.roleIconGreen}>
              <Ionicons name="construct-outline" size={25} color={COLORS.white} />
            </View>
            <Text style={styles.roleTitle}>{words.professional}</Text>
            <Text style={styles.roleDescription}>{words.join}</Text>
            <View style={styles.roleArrow}>
              <Ionicons name="arrow-forward" size={17} color={COLORS.green} />
            </View>
          </Pressable>
        </View>

        {/* WALLET */}
        <Pressable
          style={styles.balanceCard}
          onPress={() => router.push("/wallet")}
        >
          <View style={[styles.balanceTop, isRTL && styles.rowReverse]}>
            <View style={styles.balanceIcon}>
              <Ionicons name="wallet-outline" size={25} color={COLORS.white} />
            </View>
            <Ionicons name="arrow-up-right" size={22} color={COLORS.white} />
          </View>

          <Text style={[styles.balanceLabel, isRTL && styles.alignRight]}>
            {words.balance}
          </Text>

          <View style={[styles.pointsRow, isRTL && styles.rowReverse]}>
            <Text style={styles.pointsNumber}>{points}</Text>
            <Text style={styles.pointsLabel}>{words.points}</Text>
          </View>

          <View style={[styles.balanceBottom, isRTL && styles.rowReverse]}>
            <Text style={styles.balanceAction}>{words.wallet}</Text>
            <Ionicons
              name={isRTL ? "arrow-back" : "arrow-forward"}
              size={18}
              color={COLORS.white}
            />
          </View>
        </Pressable>

        {/* QUICK ACTION */}
        <Pressable
          style={styles.primaryAction}
          onPress={() => router.push("/post")}
        >
          <Ionicons name="add-circle-outline" size={23} color={COLORS.white} />
          <Text style={styles.primaryActionText}>{words.post}</Text>
        </Pressable>

        {/* SEARCH */}
        <View style={styles.searchSection}>
          <Text style={[styles.sectionTitle, isRTL && styles.alignRight]}>
            {isArabic ? "ابحث عن الخدمة المناسبة" : "Find the right service"}
          </Text>

          <View style={[styles.searchBox, isRTL && styles.rowReverse]}>
            <Ionicons name="search-outline" size={21} color={COLORS.muted} />
            <TextInput
              style={[styles.searchInput, isRTL && styles.inputRTL]}
              placeholder={words.search}
              placeholderTextColor={COLORS.muted}
              value={search}
              onChangeText={setSearch}
              textAlign={isRTL ? "right" : "left"}
              returnKeyType="search"
            />
            {search.length > 0 && (
              <Pressable onPress={() => setSearch("")}>
                <Ionicons name="close-circle" size={20} color={COLORS.muted} />
              </Pressable>
            )}
          </View>
        </View>

        {/* CATEGORIES */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, isRTL && styles.rowReverse]}>
            <Text style={styles.sectionTitle}>{words.popular}</Text>
            <Text style={styles.categoryCount}>
              {CATEGORIES.length} {words.count}
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            <Pressable
              style={[
                styles.categoryCard,
                selectedCategory === "all" && styles.categorySelected,
              ]}
              onPress={() => setSelectedCategory("all")}
            >
              <Text style={styles.categoryIcon}>✨</Text>
              <Text style={styles.categoryName}>{words.all}</Text>
            </Pressable>

            {CATEGORIES.map((category) => (
              <Pressable
                key={category.id}
                style={[
                  styles.categoryCard,
                  selectedCategory === category.id && styles.categorySelected,
                ]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text
                  numberOfLines={1}
                  style={[
                    styles.categoryName,
                    selectedCategory === category.id &&
                      styles.categoryNameSelected,
                  ]}
                >
                  {category.label[language]}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* LATEST REQUESTS */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, isRTL && styles.rowReverse]}>
            <Text style={styles.sectionTitle}>{words.recent}</Text>
            <Text style={styles.requestCount}>{filteredRequests.length}</Text>
          </View>

          {filteredRequests.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons name="file-tray-outline" size={42} color={COLORS.muted} />
              <Text style={styles.emptyText}>{words.empty}</Text>
            </View>
          ) : (
            filteredRequests.map((request) => {
              const category = getCategory(request.categoryId);

              return (
                <Pressable
                  key={request.id}
                  style={styles.requestCard}
                  onPress={() => openRequest(request.id)}
                >
                  <View style={[styles.requestTop, isRTL && styles.rowReverse]}>
                    <View style={styles.requestIcon}>
                      <Text style={styles.requestEmoji}>
                        {category?.icon ?? "🛠️"}
                      </Text>
                    </View>

                    <View style={styles.requestHeading}>
                      <Text
                        style={[styles.requestTitle, isRTL && styles.alignRight]}
                        numberOfLines={2}
                      >
                        {request.title}
                      </Text>
                      <Text
                        style={[styles.requestCategory, isRTL && styles.alignRight]}
                      >
                        {category?.label[language] ?? request.categoryId}
                      </Text>
                    </View>

                    <Ionicons
                      name={isRTL ? "chevron-back" : "chevron-forward"}
                      size={20}
                      color={COLORS.muted}
                    />
                  </View>

                  <Text
                    style={[
                      styles.requestDescription,
                      isRTL && styles.alignRight,
                    ]}
                    numberOfLines={2}
                  >
                    {request.description}
                  </Text>

                  <View style={[styles.requestFooter, isRTL && styles.rowReverse]}>
                    <View style={[styles.locationRow, isRTL && styles.rowReverse]}>
                      <Ionicons
                        name="location-outline"
                        size={16}
                        color={COLORS.muted}
                      />
                      <Text style={styles.locationText} numberOfLines={1}>
                        {request.location || words.location}
                      </Text>
                    </View>
                    <Text style={styles.detailsText}>{words.details}</Text>
                  </View>
                </Pressable>
              );
            })
          )}
        </View>

        {/* CONTACT COST */}
        <View style={[styles.infoCard, isRTL && styles.rowReverse]}>
          <View style={styles.infoIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={23}
              color={COLORS.primary}
            />
          </View>
          <View style={styles.infoContent}>
            <Text style={[styles.infoTitle, isRTL && styles.alignRight]}>
              {words.cost}
            </Text>
            <Text style={[styles.infoDescription, isRTL && styles.alignRight]}>
              {APP_CONFIG.unlockCost} {words.points}
            </Text>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>KHEDMA</Text>
          <Text style={styles.footerText}>
            {isArabic
              ? "نربط الناس بالخدمات التي يحتاجونها"
              : "Connecting people with the services they need"}
          </Text>
          <Text style={styles.footerCopyright}>© KHEDMA GLOBAL</Text>
        </View>
      </ScrollView>

      {/* DHIKR MODAL */}
      <Modal
        visible={showDhikr}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDhikr(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.dhikrCard}>
            <View style={styles.dhikrIcon}>
              <Ionicons name="moon-outline" size={30} color={COLORS.primary} />
            </View>

            <Text style={styles.dhikrTitle}>{words.dhikrTitle}</Text>
            <Text style={styles.dhikrText}>{words.dhikr}</Text>
            <Text style={styles.dhikrMessage}>{words.dhikrMessage}</Text>

            <Pressable
              style={styles.dhikrButton}
              onPress={() => setShowDhikr(false)}
            >
              <Text style={styles.dhikrButtonText}>{words.continue}</Text>
            </Pressable>

            <Pressable
              style={styles.closeButton}
              onPress={() => setShowDhikr(false)}
            >
              <Ionicons name="close" size={22} color={COLORS.muted} />
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 35,
  },
  rowReverse: { flexDirection: "row-reverse" },
  alignRight: { textAlign: "right" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 23,
  },
  brandArea: { flexDirection: "row", alignItems: "center", gap: 10 },
  logo: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  brandName: {
    fontSize: 20,
    fontWeight: "900",
    color: COLORS.dark,
    letterSpacing: 1,
  },
  brandSubtitle: { fontSize: 11, color: COLORS.muted, marginTop: 2 },
  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 13,
    paddingVertical: 9,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  languageText: { color: COLORS.primary, fontWeight: "800", fontSize: 13 },

  welcomeSection: { marginBottom: 17 },
  welcomeSmall: { color: COLORS.muted, fontSize: 14 },
  welcomeTitle: {
    color: COLORS.dark,
    fontSize: 29,
    fontWeight: "900",
    marginTop: 4,
  },
  welcomeSubtitle: { color: COLORS.muted, fontSize: 13, marginTop: 6 },

  heroCard: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    overflow: "hidden",
    marginBottom: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  heroImage: {
    width: "100%",
    height: 290,
    backgroundColor: COLORS.white,
  },
  heroBottom: {
    backgroundColor: COLORS.lightBlue,
    paddingVertical: 13,
    alignItems: "center",
  },
  heroTitle: { color: COLORS.dark, fontSize: 16, fontWeight: "900" },
  heroSubtitle: { color: COLORS.primary, fontSize: 12, marginTop: 4, fontWeight: "700" },

  roleCards: { flexDirection: "row", gap: 10, marginBottom: 17 },
  roleCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 160,
  },
  roleCardGreen: { backgroundColor: "#F0FAF6" },
  roleIconBlue: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  roleIconGreen: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.green,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  roleTitle: { color: COLORS.dark, fontSize: 12, fontWeight: "900" },
  roleDescription: { color: COLORS.muted, fontSize: 11, marginTop: 6 },
  roleArrow: { alignSelf: "flex-end", marginTop: 8 },

  balanceCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 23,
    padding: 20,
    marginBottom: 15,
  },
  balanceTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
  },
  balanceIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  balanceLabel: { color: "#DCEEFF", fontSize: 13 },
  pointsRow: { flexDirection: "row", alignItems: "baseline", gap: 9, marginTop: 5 },
  pointsNumber: { color: COLORS.white, fontSize: 36, fontWeight: "900" },
  pointsLabel: { color: "#DCEEFF", fontSize: 14 },
  balanceBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.22)",
    paddingTop: 13,
    marginTop: 13,
  },
  balanceAction: { color: COLORS.white, fontWeight: "700", fontSize: 14 },

  primaryAction: {
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 26,
  },
  primaryActionText: { color: COLORS.white, fontWeight: "900", fontSize: 14 },

  searchSection: { marginBottom: 25 },
  section: { marginBottom: 25 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: { color: COLORS.text, fontSize: 17, fontWeight: "900" },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    height: 53,
    gap: 10,
    marginTop: 12,
  },
  searchInput: { flex: 1, color: COLORS.text, fontSize: 13, height: "100%" },
  inputRTL: { textAlign: "right" },
  categoryCount: {
    color: COLORS.primary,
    backgroundColor: COLORS.lightBlue,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    fontSize: 10,
    fontWeight: "800",
  },
  categoryList: { gap: 10, paddingBottom: 3 },
  categoryCard: {
    width: 100,
    height: 105,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    padding: 9,
  },
  categorySelected: { backgroundColor: COLORS.lightBlue, borderColor: COLORS.primary, borderWidth: 1.5 },
  categoryIcon: { fontSize: 27, marginBottom: 8 },
  categoryName: { color: COLORS.text, fontSize: 11, fontWeight: "700", textAlign: "center" },
  categoryNameSelected: { color: COLORS.primary },
  requestCount: { color: COLORS.primary, fontSize: 13, fontWeight: "800" },

  requestCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  requestTop: { flexDirection: "row", alignItems: "center", gap: 11 },
  requestIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.lightBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  requestEmoji: { fontSize: 25 },
  requestHeading: { flex: 1 },
  requestTitle: { color: COLORS.text, fontWeight: "800", fontSize: 14 },
  requestCategory: { color: COLORS.primary, fontSize: 11, fontWeight: "700", marginTop: 5 },
  requestDescription: { color: COLORS.muted, fontSize: 12, lineHeight: 19, marginTop: 13 },
  requestFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
    marginTop: 12,
  },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 4, flex: 1 },
  locationText: { color: COLORS.muted, fontSize: 11, flexShrink: 1 },
  detailsText: { color: COLORS.primary, fontSize: 11, fontWeight: "800", marginLeft: 8 },
  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyText: { color: COLORS.muted, fontSize: 13, marginTop: 12 },

  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.lightBlue,
    borderRadius: 15,
    padding: 14,
    gap: 12,
    marginBottom: 25,
  },
  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  infoContent: { flex: 1 },
  infoTitle: { color: COLORS.text, fontSize: 12, fontWeight: "700" },
  infoDescription: { color: COLORS.primary, fontSize: 13, fontWeight: "900", marginTop: 4 },

  footer: { alignItems: "center", paddingVertical: 15 },
  footerBrand: { color: COLORS.primary, fontSize: 19, fontWeight: "900", letterSpacing: 2 },
  footerText: { color: COLORS.muted, fontSize: 11, marginTop: 5, textAlign: "center" },
  footerCopyright: { color: COLORS.muted, fontSize: 9, marginTop: 9 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(13,35,57,0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  dhikrCard: {
    width: "100%",
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 25,
    alignItems: "center",
    position: "relative",
  },
  dhikrIcon: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: COLORS.lightBlue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  dhikrTitle: { color: COLORS.dark, fontSize: 21, fontWeight: "900", marginBottom: 18 },
  dhikrText: {
    color: COLORS.primary,
    fontSize: 19,
    fontWeight: "800",
    lineHeight: 34,
    textAlign: "center",
    marginBottom: 15,
  },
  dhikrMessage: {
    color: COLORS.muted,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 22,
  },
  dhikrButton: {
    width: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  dhikrButtonText: { color: COLORS.white, fontSize: 14, fontWeight: "900" },
  closeButton: { position: "absolute", top: 13, right: 13, padding: 5 },
});
