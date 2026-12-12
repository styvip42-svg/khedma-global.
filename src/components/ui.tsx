import { Ionicons } from "@expo/vector-icons";
import React, { PropsWithChildren } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { APP_CONFIG } from "@/config";
import { useApp } from "@/state/AppContext";

export function Screen({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <View style={[styles.screen, style]}>{children}</View>;
}

export function Label({ children, style }: PropsWithChildren<{ style?: StyleProp<TextStyle> }>) {
  const { isRTL } = useApp();
  return <Text style={[styles.label, { textAlign: isRTL ? "right" : "left" }, style]}>{children}</Text>;
}

export function Heading({ children, style }: PropsWithChildren<{ style?: StyleProp<TextStyle> }>) {
  const { isRTL } = useApp();
  return <Text style={[styles.heading, { textAlign: isRTL ? "right" : "left" }, style]}>{children}</Text>;
}

export function Button({
  title,
  onPress,
  secondary = false,
  disabled = false,
  icon,
  style,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
}) {
  const { isRTL } = useApp();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondaryButton,
        disabled && styles.disabledButton,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      {icon && <Ionicons name={icon} size={19} color={secondary ? APP_CONFIG.brand.green : "#fff"} />}
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>
        {title}
      </Text>
      {isRTL && icon && <View style={styles.hiddenIcon} />}
    </Pressable>
  );
}

export function Field({
  label,
  multiline,
  ...props
}: TextInputProps & { label: string }) {
  const { isRTL } = useApp();
  return (
    <View style={styles.fieldWrap}>
      <Label style={styles.fieldLabel}>{label}</Label>
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor="#9AA6A0"
        textAlign={isRTL ? "right" : "left"}
        style={[styles.input, multiline && styles.multiline, props.style]}
      />
    </View>
  );
}

export function Pill({
  children,
  color = APP_CONFIG.brand.mint,
}: PropsWithChildren<{ color?: string }>) {
  return (
    <View style={[styles.pill, { backgroundColor: color }]}>
      <Text style={styles.pillText}>{children}</Text>
    </View>
  );
}

export function Card({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function PointsBadge({ points }: { points: number }) {
  return (
    <View style={styles.pointsBadge}>
      <Ionicons name="sparkles" size={16} color="#A36616" />
      <Text style={styles.pointsText}>{points}</Text>
    </View>
  );
}

export function Loading() {
  return (
    <View style={styles.loading}>
      <ActivityIndicator color={APP_CONFIG.brand.green} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: APP_CONFIG.brand.canvas },
  label: { color: APP_CONFIG.brand.ink, fontSize: 14, fontWeight: "600" },
  heading: { color: APP_CONFIG.brand.ink, fontSize: 21, fontWeight: "800", letterSpacing: -0.3 },
  button: {
    minHeight: 52,
    borderRadius: 16,
    paddingHorizontal: 18,
    backgroundColor: APP_CONFIG.brand.green,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
  },
  buttonText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  secondaryButton: { backgroundColor: APP_CONFIG.brand.mint },
  secondaryButtonText: { color: APP_CONFIG.brand.green },
  disabledButton: { opacity: 0.5 },
  pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  fieldWrap: { gap: 8, marginBottom: 16 },
  fieldLabel: { fontSize: 13, marginHorizontal: 2 },
  input: {
    minHeight: 52,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: APP_CONFIG.brand.border,
    borderRadius: 14,
    backgroundColor: "#fff",
    color: APP_CONFIG.brand.ink,
    fontSize: 15,
  },
  multiline: { minHeight: 108, paddingTop: 14, textAlignVertical: "top" },
  pill: { alignSelf: "flex-start", borderRadius: 20, paddingHorizontal: 11, paddingVertical: 6 },
  pillText: { color: APP_CONFIG.brand.green, fontWeight: "700", fontSize: 12 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: APP_CONFIG.brand.border,
    padding: 16,
  },
  pointsBadge: {
    backgroundColor: "#FFF2D8",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  pointsText: { color: "#80500D", fontWeight: "800", fontSize: 14 },
  hiddenIcon: { display: "none" },
  loading: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: APP_CONFIG.brand.canvas },
});
