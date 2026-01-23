import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Linking,
  ImageBackground,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const API_URL = "https://httpbin.org/anything/running-test";
  const WEBSITE_URL = "https://www.orbitsoft.co.uk/Canteen.html";

  const [loading, setLoading] = useState(false);
  const [apiVisible, setApiVisible] = useState(false);
  const [result, setResult] = useState("");

  async function toggleApi() {
    // If visible -> hide it
    if (apiVisible) {
      setApiVisible(false);
      return;
    }

    // If hidden -> show + fetch
    try {
      setLoading(true);
      setResult("");
      setApiVisible(true);

      const res = await fetch(API_URL);
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (e: any) {
      setResult("Error: " + (e?.message ?? String(e)));
    } finally {
      setLoading(false);
    }
  }

  async function openWebsite() {
    try {
      const url = WEBSITE_URL.startsWith("http") ? WEBSITE_URL : `https://${WEBSITE_URL}`;
      const canOpen = await Linking.canOpenURL(url);
      if (!canOpen) {
        alert("Couldn't open the website link.");
        return;
      }
      await Linking.openURL(url);
    } catch {
      alert("Something went wrong opening the website.");
    }
  }

  const todayMenu = useMemo(
    () => [
      { name: "Chicken & rice", tag: "Hot meal" },
      { name: "Veggie pasta", tag: "Vegetarian" },
      { name: "Fruit pot", tag: "Snack" },
    ],
    []
  );

  return (
    <ImageBackground
   
  source={require("../../assets/images/canteen.jpg")}

    
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            padding: 18,
            paddingTop: 24, // moves everything slightly down
            
           
          }}
        >
          {/* Header */}
          <View style={{ marginBottom: 14 }}>
            <Text style={{ fontSize: 28, fontWeight: "800" }}>School Canteen</Text>
            <Text style={{ marginTop: 6, color: "white" , fontWeight:"500"}}>
              Parents can choose and manage meals for their kids.
            </Text>
          </View>

          {/* Quick actions */}
          <View style={{ flexDirection: "row", gap: 10, marginBottom: 14 }}>
            <Pressable
              onPress={openWebsite}
              style={{
                flex: 1,
                backgroundColor: "rgba(255,255,255,0.92)",
                padding: 14,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: "#E5E7EB",
              }}
            >
              <Text style={{ fontWeight: "700", fontSize: 16 }}>Our Website</Text>
              <Text style={{ marginTop: 4, color: "#6B7280", fontSize: 12 }}>
                Tap to learn more
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.push("/parent-login")}
              style={{
                flex: 1,
                backgroundColor: "rgba(255,255,255,0.92)",
                padding: 14,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: "#E5E7EB",
              }}
            >
              <Text style={{ fontWeight: "700", fontSize: 16 }}>Parent Login</Text>
              <Text style={{ marginTop: 4, color: "#6B7280", fontSize: 12 }}>
                Enter name + child ID
              </Text>
            </Pressable>
          </View>

          {/* Menu card */}
          <View
            style={{
              backgroundColor: "rgba(255,255,255,0.92)",
              borderRadius: 16,
              padding: 16,
              borderWidth: 1,
              borderColor: "#E5E7EB",
              marginBottom: 14,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "800", marginBottom: 10 }}>
              Today’s Menu
            </Text>

            {todayMenu.map((item, idx) => (
              <View
                key={idx}
                style={{
                  paddingVertical: 10,
                  borderTopWidth: idx === 0 ? 0 : 1,
                  borderTopColor: "#F1F5F9",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text style={{ fontWeight: "600" }}>{item.name}</Text>
                <Text style={{ color: "#6B7280", fontSize: 12 }}>{item.tag}</Text>
              </View>
            ))}

            <Pressable
              onPress={() => alert("Coming soon: choose meals for the week")}
              style={{
                marginTop: 12,
                backgroundColor: "#111827",
                paddingVertical: 12,
                borderRadius: 12,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "white", fontWeight: "700" }}>
                Choose meals for the week
              </Text>
            </Pressable>
          </View>

          {/* API section */}
          <View
            style={{
              backgroundColor: "rgba(255,255,255,0.92)",
              borderRadius: 16,
              padding: 16,
              borderWidth: 1,
              borderColor: "#E5E7EB",
              marginBottom: 40,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "800" }}>API Demo</Text>
            <Text style={{ marginTop: 6, color: "#6B7280" }}>
              Tap the button to {apiVisible ? "hide" : "fetch"} the API response.
            </Text>

            <Pressable
              onPress={toggleApi}
              disabled={loading}
              style={{
                marginTop: 12,
                backgroundColor: apiVisible ? "#374151" : "#2563EB",
                paddingVertical: 12,
                borderRadius: 12,
                alignItems: "center",
                opacity: loading ? 0.6 : 1,
              }}
            >
              <Text style={{ color: "white", fontWeight: "800" }}>
                {apiVisible ? "Hide API" : "Call API"}
              </Text>
            </Pressable>

            {/* Only show result when visible */}
            {apiVisible ? (
              <View
                style={{
                  marginTop: 12,
                  backgroundColor: "rgba(249,250,251,0.95)",
                  borderRadius: 12,
                  padding: 12,
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                }}
              >
                {loading ? (
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                    <ActivityIndicator />
                    <Text style={{ color: "#6B7280" }}>Loading...</Text>
                  </View>
                ) : (
                  <Text style={{ fontFamily: "Courier", fontSize: 12 }}>
                    {result || "No result yet."}
                  </Text>
                )}
              </View>
            ) : null}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
