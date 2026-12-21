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
  primary: "#1456C0",
  dark: "#103B73",
  background: "#F3F7FD",
  white: "#FFFFFF",
  text: "#18324F",
  muted: "#788BA4",
  border: "#E1EAF5",
  lightBlue: "#EAF2FD",
  blueSoft: "#F2F7FF",
  blueAccent: "#2878E5",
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
      <StatusBar backgroundColor={COLORS.background} barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={[styles.header, isRTL && styles.rowReverse]}>
          <View style={[styles.brandArea, isRTL && styles.rowReverse]}>
            <View style={styles.logo}>
              <Ionicons name="home" size={27} color={COLORS.white} />
            </View>
            <View>
              <Text style={styles.brandName}>KHEDMA</Text>
              <Text style={styles.brandSubtitle}>
                {isArabic ? "خدماتك في مكان واحد" : "Services in one place"}
              </Text>
            </View>
          </View>

          <Pressable style={styles.languageButton} onPress={toggleLanguage}>
            <Ionicons name="language-outline" size={21} color={COLORS.primary} />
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
            <View style={styles.roleIcon}>
              <Ionicons name="search-outline" size={26} color={COLORS.white} />
            </View>
            <Text style={styles.roleTitle}>{words.customer}</Text>
            <Text style={styles.roleDescription}>{words.customerAction}</Text>
            <View style={styles.roleArrow}>
              <Ionicons name="arrow-forward" size={19} color={COLORS.primary} />
            </View>
          </Pressable>

          <Pressable
            style={styles.roleCard}
            onPress={() => router.push("/profile")}
          >
            <View style={styles.roleIcon}>
              <Ionicons name="construct-outline" size={26} color={COLORS.white} />
            </View>
            <Text style={styles.roleTitle}>{words.professional}</Text>
            <Text style={styles.roleDescription}>{words.join}</Text>
            <View style={styles.roleArrow}>
              <Ionicons name="arrow-forward" size={19} color={COLORS.primary} />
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
              <Ionicons name="wallet-outline" size={26} color={COLORS.white} />
            </View>
            <Ionicons name="arrow-up-right" size={23} color={COLORS.white} />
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
              size={19}
              color={COLORS.white}
            />
          </View>
        </Pressable>

        {/* QUICK ACTION */}
        <Pressable
          style={styles.primaryAction}
          onPress={() => router.push("/post")}
        >
          <Ionicons name="add-circle-outline" size={24} color={COLORS.white} />
          <Text style={styles.primaryActionText}>{words.post}</Text>
        </Pressable>

        {/* SEARCH */}
        <View style={styles.searchSection}>
          <Text style={[styles.sectionTitle, isRTL && styles.alignRight]}>
            {isArabic ? "ابحث عن الخدمة المناسبة" : "Find the right service"}
          </Text>

          <View style={[styles.searchBox, isRTL && styles.rowReverse]}>
            <Ionicons name="search-outline" size={22} color={COLORS.muted} />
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
                <Ionicons name="close-circle" size={21} color={COLORS.muted} />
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
              <Text style={[
                styles.categoryName,
                selectedCategory === "all" && styles.categoryNameSelected,
              ]}>
                {words.all}
              </Text>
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
              <Ionicons name="file-tray-outline" size={43} color={COLORS.muted} />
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
                      size={21}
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
                        size={17}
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
              size={25}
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
              <Ionicons name="moon-outline" size={31} color={COLORS.primary} />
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
              <Ionicons name="close" size={23} color={COLORS.muted} />
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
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
    marginBottom: 25,
  },
  brandArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  logo: {
    width: 53,
    height: 53,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  brandName: {
    fontSize: 22,
    fontWeight: "900",
    color: COLORS.dark,
    letterSpacing: 1.2,
  },
  brandSubtitle: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 3,
  },
  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 11,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  languageText: {
    color: COLORS.primary,
    fontWeight: "900",
    fontSize: 14,
  },

  welcomeSection: { marginBottom: 19 },
  welcomeSmall: { color: COLORS.muted, fontSize: 15 },
  welcomeTitle: {
    color: COLORS.dark,
    fontSize: 30,
    fontWeight: "900",
    marginTop: 5,
    letterSpacing: 0.3,
  },
  welcomeSubtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 7,
  },

  heroCard: {
    backgroundColor: COLORS.white,
    borderRadius: 23,
    overflow: "hidden",
    marginBottom: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 3,
    shadowColor: "#174B86",
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  heroImage: {
    width: "100%",
    height: 300,
    backgroundColor: COLORS.white,
  },
  heroBottom: {
    backgroundColor: COLORS.lightBlue,
    paddingVertical: 15,
    alignItems: "center",
  },
  heroTitle: {
    color: COLORS.dark,
    fontSize: 17,
    fontWeight: "900",
  },
  heroSubtitle: {
    color: COLORS.primary,
    fontSize: 13,
    marginTop: 5,
    fontWeight: "800",
  },

  roleCards: {
    flexDirection: "row",
    gap: 11,
    marginBottom: 19,
  },
  roleCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 19,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 165,
    elevation: 2,
    shadowColor: "#174B86",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
  },
  roleIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  roleTitle: {
    color: COLORS.dark,
    fontSize: 13,
    fontWeight: "900",
    lineHeight: 19,
  },
  roleDescription: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 7,
    lineHeight: 17,
  },
  roleArrow: {
    alignSelf: "flex-end",
    marginTop: 9,
  },

  balanceCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 21,
    marginBottom: 16,
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  balanceTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  balanceIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  balanceLabel: { color: "#DCEAFF", fontSize: 13 },
  pointsRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 9,
    marginTop: 6,
  },
  pointsNumber: {
    color: COLORS.white,
    fontSize: 38,
    fontWeight: "900",
  },
  pointsLabel: { color: "#DCEAFF", fontSize: 14 },
  balanceBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.22)",
    paddingTop: 14,
    marginTop: 14,
  },
  balanceAction: {
    color: COLORS.white,
    fontWeight: "800",
    fontSize: 14,
  },

  primaryAction: {
    backgroundColor: COLORS.dark,
    borderRadius: 17,
    paddingVertical: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginBottom: 27,
    elevation: 2,
  },
  primaryActionText: {
    color: COLORS.white,
    fontWeight: "900",
    fontSize: 15,
  },

  searchSection: { marginBottom: 26 },
  section: { marginBottom: 26 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "900",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    height: 55,
    gap: 11,
    marginTop: 13,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13,
    height: "100%",
  },
  inputRTL: { textAlign: "right" },
  categoryCount: {
    color: COLORS.primary,
    backgroundColor: COLORS.lightBlue,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 11,
    fontSize: 10,
    fontWeight: "900",
    overflow: "hidden",
  },
  categoryList: { gap: 11, paddingBottom: 4 },
  categoryCard: {
    width: 101,
    height: 108,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    padding: 9,
  },
  categorySelected: {
    backgroundColor: COLORS.lightBlue,
    borderColor: COLORS.primary,
    borderWidth: 1.7,
  },
  categoryIcon: { fontSize: 27, marginBottom: 8 },
  categoryName: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
  },
  categoryNameSelected: { color: COLORS.primary, fontWeight: "900" },
  requestCount: {
    color: COLORS.primary,
    backgroundColor: COLORS.lightBlue,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    fontSize: 13,
    fontWeight: "900",
    overflow: "hidden",
  },

  requestCard: {
    backgroundColor: COLORS.white,
    borderRadius: 19,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 2,
    shadowColor: "#174B86",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  requestTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  requestIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    backgroundColor: COLORS.lightBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  requestEmoji: { fontSize: 25 },
  requestHeading: { flex: 1 },
  requestTitle: {
    color: COLORS.text,
    fontWeight: "900",
    fontSize: 14,
  },
  requestCategory: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "800",
    marginTop: 5,
  },
  requestDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 14,
  },
  requestFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 13,
    marginTop: 13,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    flex: 1,
  },
  locationText: {
    color: COLORS.muted,
    fontSize: 11,
    flexShrink: 1,
  },
  detailsText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "900",
    marginLeft: 8,
  },
  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 19,
    padding: 31,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 13,
  },

  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.lightBlue,
    borderRadius: 17,
    padding: 15,
    gap: 13,
    marginBottom: 26,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  infoContent: { flex: 1 },
  infoTitle: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "800",
  },
  infoDescription: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "900",
    marginTop: 5,
  },

  footer: { alignItems: "center", paddingVertical: 17 },
  footerBrand: {
    color: COLORS.primary,
    fontSize: 21,
    fontWeight: "900",
    letterSpacing: 2,
  },
  footerText: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 6,
    textAlign: "center",
  },
  footerCopyright: {
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 10,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(13,35,57,0.58)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  dhikrCard: {
    width: "100%",
    backgroundColor: COLORS.white,
    borderRadius: 25,
    padding: 26,
    alignItems: "center",
    position: "relative",
  },
  dhikrIcon: {
    width: 66,
    height: 66,
    borderRadius: 22,
    backgroundColor: COLORS.lightBlue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  dhikrTitle: {
    color: COLORS.dark,
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 19,
  },
  dhikrText: {
    color: COLORS.primary,
    fontSize: 19,
    fontWeight: "800",
    lineHeight: 35,
    textAlign: "center",
    marginBottom: 16,
  },
  dhikrMessage: {
    color: COLORS.muted,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 23,
    marginBottom: 23,
  },
  dhikrButton: {
    width: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    paddingVertical: 16,
    alignItems: "center",
  },
  dhikrButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "900",
  },
  closeButton: {
    position: "absolute",
    top: 13,
    right: 13,
    padding: 6,
  },
});
