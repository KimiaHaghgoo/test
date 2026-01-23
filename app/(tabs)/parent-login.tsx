import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert, ScrollView } from "react-native";
import { router } from "expo-router";

export default function ParentLogin() {
  const [name, setName] = useState("");
  const [childId, setChildId] = useState("");

  function submit() {
    if (!name.trim() || !childId.trim()) {
      Alert.alert("Missing info", "Please enter your name and your child ID.");
      return;
    }
    Alert.alert("Success", `Welcome ${name}! (Child ID: ${childId})`);
  }

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, backgroundColor: "#F6F7FB" }}>
      <View style={{ padding: 18, flex: 1 }}>
        {/* Header */}
        <View style={{ marginBottom: 14 }}>
          <Text style={{ fontSize: 26, fontWeight: "800" }}>Parent Login</Text>
          <Text style={{ marginTop: 6, color: "#4B5563" }}>
            Enter your details to manage meals for your child.
          </Text>
        </View>

        {/* Card */}
        <View
          style={{
            backgroundColor: "white",
            borderRadius: 16,
            padding: 16,
            borderWidth: 1,
            borderColor: "#E5E7EB",
          }}
        >
          <Text style={{ fontWeight: "800", marginBottom: 8 }}>Your details</Text>

          <Text style={{ fontSize: 12, color: "#6B7280", marginBottom: 6 }}>Parent name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. Kimia"
            autoCapitalize="words"
            style={{
              backgroundColor: "#F9FAFB",
              borderWidth: 1,
              borderColor: "#E5E7EB",
              borderRadius: 12,
              padding: 12,
              marginBottom: 12,
            }}
          />

          <Text style={{ fontSize: 12, color: "#6B7280", marginBottom: 6 }}>Child ID</Text>
          <TextInput
            value={childId}
            onChangeText={setChildId}
            placeholder="e.g. 12345"
            keyboardType="number-pad"
            style={{
              backgroundColor: "#F9FAFB",
              borderWidth: 1,
              borderColor: "#E5E7EB",
              borderRadius: 12,
              padding: 12,
              marginBottom: 12,
            }}
          />

          <Pressable
            onPress={submit}
            style={{
              backgroundColor: "#111827",
              paddingVertical: 12,
              borderRadius: 12,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "800" }}>Continue</Text>
          </Pressable>

          <Pressable onPress={() => router.back()} style={{ marginTop: 12, alignItems: "center" }}>
            <Text style={{ color: "#2563EB", fontWeight: "700" }}>Back</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
