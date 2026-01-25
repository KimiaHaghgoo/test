import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ParentLogin() {
  const params = useLocalSearchParams<{
    summary?: string;
    starterId?: string;
    mainId?: string;
    dessertId?: string;
    fruit?: string;
  }>();

  const summary = useMemo(() => String(params.summary ?? ""), [params.summary]);

  const [parentName, setParentName] = useState("");
  const [childId, setChildId] = useState("");

  function onSave() {
    if (!parentName.trim() || !childId.trim()) {
      Alert.alert("Missing info", "Please enter parent name and child ID.");
      return;
    }

    // ✅ Success message you asked for
    Alert.alert("Saved ✅", "Your food has been saved.", [
      {
        text: "OK",
        onPress: () => router.replace("/"),
      },
    ]);
  }

  return (
    <ImageBackground
      // ✅ IMPORTANT: correct relative path from app/parent-login.tsx
      source={require("../../assets/images/parent-bg-food.jpg")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 18, paddingTop: 24 }}>
          {/* ✅ Soft overlay so text is always readable */}
          <View
            style={{
              backgroundColor: "rgba(255,255,255,0.92)",
              borderRadius: 22,
              padding: 16,
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <Text style={{ fontSize: 22, fontWeight: "900" }}>
              👩‍👧 Parent Details
            </Text>

            <Text style={{ marginTop: 8, color: "#374151" }}>
              Enter your details to confirm today’s meal selection.
            </Text>

            <View style={{ marginTop: 14 }}>
              <Text style={{ fontWeight: "800", marginBottom: 8 }}>
                Selected Meal
              </Text>

              <View
                style={{
                  backgroundColor: "rgba(17,24,39,0.06)",
                  borderRadius: 14,
                  padding: 12,
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                }}
              >
                <Text style={{ color: "#111827" }}>
                  {summary
                    ? summary
                    : "No selection received. Go back and choose a meal first."}
                </Text>
              </View>
            </View>

            <TextInput
              value={parentName}
              onChangeText={setParentName}
              placeholder="Parent name"
              placeholderTextColor="#9CA3AF"
              style={{
                marginTop: 14,
                backgroundColor: "white",
                borderWidth: 1,
                borderColor: "#E5E7EB",
                borderRadius: 14,
                padding: 12,
              }}
            />

            <TextInput
              value={childId}
              onChangeText={setChildId}
              placeholder="Child ID"
              placeholderTextColor="#9CA3AF"
              keyboardType="number-pad"
              style={{
                marginTop: 10,
                backgroundColor: "white",
                borderWidth: 1,
                borderColor: "#E5E7EB",
                borderRadius: 14,
                padding: 12,
              }}
            />

            <Pressable
              onPress={onSave}
              style={{
                marginTop: 14,
                backgroundColor: "#111827",
                paddingVertical: 12,
                borderRadius: 14,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "white", fontWeight: "900" }}>
                Continue
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.back()}
              style={{ marginTop: 10, alignItems: "center" }}
            >
              <Text style={{ color: "#2563EB", fontWeight: "900" }}>Back</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
