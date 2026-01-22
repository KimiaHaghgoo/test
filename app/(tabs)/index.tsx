import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  // “API name” in the URL: running-test
  const API_URL = "https://httpbin.org/anything/running-test";

  async function callApi() {
    try {
      setLoading(true);
      setResult("");

      const res = await fetch(API_URL);
      const data = await res.json();

      setResult(JSON.stringify(data, null, 2));
    } catch (e: any) {
      setResult("Error: " + (e?.message ?? String(e)));
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 8 }}>
        Running Test (Mobile)
      </Text>

      <Text style={{ marginBottom: 16 }}>
        Press the button to call the API and show the response.
      </Text>

      <Pressable
        onPress={callApi}
        style={{
          backgroundColor: "#111",
          paddingVertical: 12,
          paddingHorizontal: 16,
          borderRadius: 10,
          alignSelf: "flex-start",
          opacity: loading ? 0.6 : 1,
        }}
        disabled={loading}
      >
        <Text style={{ color: "white", fontWeight: "600" }}>
          {loading ? "Calling API..." : "Call API"}
        </Text>
      </Pressable>

      <View style={{ marginTop: 16 }}>
        {loading ? <ActivityIndicator /> : null}
        <Text
          style={{
            marginTop: 12,
            fontFamily: "Courier",
            fontSize: 12,
            backgroundColor: "#f3f3f3",
            padding: 12,
            borderRadius: 10,
          }}
        >
          {result || "Result will appear here..."}
        </Text>
      </View>
    </ScrollView>
  );
}
