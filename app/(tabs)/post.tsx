import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Button, Card, Field, Heading, Label, Pill, Screen } from "@/components/ui";
import { APP_CONFIG, CATEGORIES } from "@/config";
import { POST_REQUEST_FIELDS } from "@/config/requestFields";
import { useApp } from "@/state/AppContext";
import { JobRequest } from "@/types";

type RequestForm = Pick<JobRequest, "title" | "description" | "location" | "phone" | "whatsapp">;
const emptyForm: RequestForm = { title: "", description: "", location: "", phone: "", whatsapp: "" };

export default function PostRequestScreen() {
  const { t, isRTL, language, addRequest } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const [clientName, setClientName] = useState("");

  const pickPhotos = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        language === "ar" ? "إذن الصور مطلوب" : "Photo access needed",
        language === "ar" ? "اسمح بالوصول إلى الصور لإرفاق صور بطلبك." : "Allow photo access to attach images to your request.",
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      selectionLimit: 5,
      quality: 0.8,
    });
    if (!result.canceled) setPhotos(result.assets.slice(0, 5).map((asset) => asset.uri));
  };

  const submit = () => {
    if (!categoryId || !clientName.trim() || Object.values(form).some((value) => !value.trim())) {
      Alert.alert(t("required"));
      return;
    }
    addRequest({
      ...form,
      categoryId,
      photos,
      clientName: clientName.trim(),
    });
    setForm(emptyForm);
    setClientName("");
    setCategoryId(null);
    setPhotos([]);
    Alert.alert(t("requestPosted"), undefined, [{ text: "OK", onPress: () => router.replace("/") }]);
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={[styles.pageHeading, isRTL && styles.rowRTL]}>
          <View style={styles.headingText}>
            <Heading>{t("post")}</Heading>
            <Text style={[styles.subtitle, isRTL && styles.textRight]}>{t("emptyBody")}</Text>
          </View>
          <Pill>✦ {t("freeClient")}</Pill>
        </View>

        <Card style={styles.formCard}>
          <Field
            label={language === "ar" ? "اسمك" : "Your name"}
            value={clientName}
            onChangeText={setClientName}
            placeholder={language === "ar" ? "الاسم الذي سيظهر للمهنيين" : "Name shown to workers"}
            autoCapitalize="words"
          />

          <View style={styles.fieldWrap}>
            <Label>{t("category")}</Label>
            <View style={[styles.categoryGrid, isRTL && styles.rowRTL]}>
              {CATEGORIES.map((category) => {
                const active = categoryId === category.id;
                return (
                  <Pressable
                    key={category.id}
                    onPress={() => setCategoryId(category.id)}
                    style={[styles.categoryOption, active && styles.categorySelected, isRTL && styles.rowRTL]}
                  >
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <Text numberOfLines={1} style={[styles.categoryLabel, active && styles.categoryLabelSelected]}>
                      {category.label[language]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {POST_REQUEST_FIELDS.map((field) => (
            <Field
              key={field.key}
              label={field.label[language]}
              placeholder={field.placeholder[language]}
              value={form[field.key]}
              onChangeText={(value) => setForm((current) => ({ ...current, [field.key]: value }))}
              multiline={field.multiline}
              keyboardType={field.keyboardType}
              autoCapitalize={field.key === "phone" || field.key === "whatsapp" ? "none" : "sentences"}
            />
          ))}

          <View style={styles.fieldWrap}>
            <Label>{t("photos")}</Label>
            <View style={[styles.photoRow, isRTL && styles.rowRTL]}>
              {photos.map((uri) => <Image key={uri} source={{ uri }} style={styles.photo} />)}
              {photos.length < 5 && (
                <Pressable onPress={pickPhotos} style={styles.addPhoto}>
                  <Ionicons name="camera-outline" size={23} color={APP_CONFIG.brand.green} />
                  <Text style={styles.addPhotoText}>{language === "ar" ? "إضافة" : "Add"}</Text>
                </Pressable>
              )}
            </View>
          </View>
          <Button title={t("publish")} onPress={submit} icon="paper-plane-outline" />
          <Text style={[styles.privacyNote, isRTL && styles.textRight]}>
            {language === "ar"
              ? "ستبقى معلومات الاتصال مخفية عن المهنيين حتى فتحها باستخدام النقاط."
              : "Your contact details stay hidden from workers until unlocked with points."}
          </Text>
        </Card>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 22, paddingBottom: 36, gap: 18 },
  pageHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 12 },
  headingText: { flex: 1, gap: 6 },
  subtitle: { color: APP_CONFIG.brand.muted, fontSize: 13, lineHeight: 19 },
  textRight: { textAlign: "right" },
  rowRTL: { flexDirection: "row-reverse" },
  formCard: { padding: 17 },
  fieldWrap: { gap: 9, marginBottom: 17 },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  categoryOption: { width: "48%", minHeight: 47, borderRadius: 13, paddingHorizontal: 10, borderWidth: 1, borderColor: APP_CONFIG.brand.border, backgroundColor: "#fff", flexDirection: "row", alignItems: "center", gap: 8 },
  categorySelected: { backgroundColor: APP_CONFIG.brand.mint, borderColor: APP_CONFIG.brand.green },
  categoryIcon: { fontSize: 18 },
  categoryLabel: { flex: 1, fontSize: 12, color: APP_CONFIG.brand.ink },
  categoryLabelSelected: { color: APP_CONFIG.brand.green, fontWeight: "700" },
  photoRow: { flexDirection: "row", gap: 9, flexWrap: "wrap" },
  photo: { width: 68, height: 68, borderRadius: 13 },
  addPhoto: { width: 68, height: 68, borderRadius: 13, borderWidth: 1, borderStyle: "dashed", borderColor: "#A8C8B7", backgroundColor: "#F4FAF6", alignItems: "center", justifyContent: "center", gap: 3 },
  addPhotoText: { color: APP_CONFIG.brand.green, fontSize: 10, fontWeight: "600" },
  privacyNote: { color: APP_CONFIG.brand.muted, fontSize: 11, lineHeight: 17, textAlign: "center" },
});
