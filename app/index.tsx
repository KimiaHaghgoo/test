import { router } from "expo-router";
import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Linking,
  ImageBackground,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* ================= UI HELPERS ================= */

function AccordionSection({
  title,
  subtitle,
  open,
  onToggle,
  children,
}: {
  title: string;
  subtitle?: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <View
      style={{
        backgroundColor: "rgba(255,255,255,0.92)",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        marginBottom: 10,
        overflow: "hidden",
      }}
    >
      <Pressable
        onPress={onToggle}
        style={{
          padding: 14,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: "800", fontSize: 15 }}>{title}</Text>
          {subtitle && (
            <Text style={{ marginTop: 4, color: "#6B7280", fontSize: 12 }}>
              {subtitle}
            </Text>
          )}
        </View>
        <Text style={{ fontWeight: "900", fontSize: 18 }}>
          {open ? "–" : "+"}
        </Text>
      </Pressable>

      {open && <View style={{ padding: 14 }}>{children}</View>}
    </View>
  );
}

type MenuItem = { label: string; id: string };

function SelectableList({
  items,
  selectedId,
  onSelect,
}: {
  items: MenuItem[];
  selectedId: string | null;
  onSelect: (item: MenuItem) => void;
}) {
  return (
    <View style={{ gap: 8 }}>
      {items.map((item) => {
        const isSelected = selectedId === item.id;
        return (
          <Pressable
            key={item.id}
            onPress={() => onSelect(item)}
            style={{
              padding: 12,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: isSelected ? "#111827" : "#E5E7EB",
              backgroundColor: isSelected ? "rgba(17,24,39,0.08)" : "white",
            }}
          >
            <Text style={{ fontWeight: "700" }}>
              {item.label}{" "}
              <Text style={{ color: "#6B7280" }}>(ID: {item.id})</Text>
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ================= API HELPERS ================= */

function getMealIngredients(meal: any) {
  const list: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal?.[`strIngredient${i}`];
    const measure = meal?.[`strMeasure${i}`];
    if (ing && ing.trim()) {
      list.push(`${measure ?? ""} ${ing}`.trim());
    }
  }
  return list;
}

/* ================= SCREEN ================= */

export default function HomeScreen() {
  const WEBSITE_URL = "https://www.orbitsoft.co.uk/Canteen.html";

  /* ✅ SINGLE SOURCE OF TRUTH (5 IDs only) */
  const MEAL_IDS = ["52772", "52874", "52819", "52785", "52802"];
  const lookupUrl = (id: string) =>
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;

  /* ---------- Menu data ---------- */
  const starters: MenuItem[] = [
    { label: "Soup", id: MEAL_IDS[0] },
    { label: "Pasta", id: MEAL_IDS[1] },
  ];

  const mains: MenuItem[] = [
    { label: "Chicken & rice", id: MEAL_IDS[2] },
    { label: "Vegetable dish", id: MEAL_IDS[3] },
  ];

  
    const desserts: MenuItem[] = [
    { label: "Pineapple", id: "pineapple" },
    { label: "Chocolate cake", id: "chocolate-cake" },
  ];
  

  const fruits = ["Apple", "Banana", "Strawberry"];

  /* ---------- State ---------- */
  const [openStarters, setOpenStarters] = useState(false);
  const [openMains, setOpenMains] = useState(false);
  const [openDesserts, setOpenDesserts] = useState(false);
  const [openFruits, setOpenFruits] = useState(false);

  const [starterId, setStarterId] = useState<string | null>(null);
  const [mainId, setMainId] = useState<string | null>(null);
  const [dessertId, setDessertId] = useState<string | null>(null);
  const [fruit, setFruit] = useState<string | null>(null);

  /* ---------- API State ---------- */
  const [apiVisible, setApiVisible] = useState(false);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiItems, setApiItems] = useState<any[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [jsonId, setJsonId] = useState<string | null>(null);
  const [jsonText, setJsonText] = useState("");
  const [showAllApi, setShowAllApi] = useState(false);

  /* ---------- Actions ---------- */

  async function openWebsite() {
    await Linking.openURL(WEBSITE_URL);
  }

  function chooseMeal() {
    if (!starterId || !mainId || !dessertId) {
      Alert.alert("Missing selection", "Please select starter, main, and dessert.");
      return;
    }

    const summary = `
  Starter: ${starters.find((x) => x.id === starterId)?.label} (ID: ${starterId})
  Main: ${mains.find((x) => x.id === mainId)?.label} (ID: ${mainId})
  Dessert: ${desserts[0].label} (ID: ${dessertId})
  ${fruit ? `Fruit: ${fruit}` : ""}
  `;

    // ✅ No message here — go directly to Parent Login
    router.push({
      pathname: "/parent-login",
      params: {
        summary,
        starterId,
        mainId,
        dessertId,
        fruit: fruit ?? "",
      },
    });
  }





  async function toggleApi() {
    if (apiVisible) {
      setApiVisible(false);
      setExpandedId(null);
      setJsonId(null);
      setJsonText("");
      setShowAllApi(false);
      return;
    }

    setApiVisible(true);
    setApiLoading(true);

    const results = await Promise.all(
      MEAL_IDS.map(async (id) => {
        const res = await fetch(lookupUrl(id));
        const data = await res.json();
        return data.meals?.[0];
      })
    );

    setApiItems(results.filter(Boolean));
    setApiLoading(false);
  }

  async function toggleJson(id: string) {
    if (jsonId === id) {
      setJsonId(null);
      setJsonText("");
      return;
    }

    const res = await fetch(lookupUrl(id));
    const data = await res.json();
    setJsonId(id);
    setJsonText(JSON.stringify(data, null, 2));
  }

  function toggleExpanded(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
    setJsonId((prev) => (prev === id ? prev : null));
    setJsonText((prev) => (expandedId === id ? prev : ""));
  }

  /* ================= RENDER ================= */

  return (
    <ImageBackground
      source={require("../assets/images/canteen.jpg")}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 18, paddingTop: 30 }}>
          <Text style={{ fontSize: 28, fontWeight: "800" }}>School Canteen</Text>

          <Text
            style={{
              color: "white",
              marginBottom: 12,
              fontWeight: "900",
              fontSize: 16,
            }}
          >
            Parents can choose and manage meals for their kids.
          </Text>

          {/* ✅ Website button (before menu) */}
          <Pressable
            onPress={openWebsite}
            style={{
              backgroundColor: "rgba(255,255,255,0.92)",
              borderRadius: 14,
              padding: 12,
              borderWidth: 1,
              borderColor: "#E5E7EB",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <Text style={{ fontWeight: "900" }}>Our Website</Text>
          </Pressable>

          {/* MENU */}
          <AccordionSection
            title="Starters"
            open={openStarters}
            onToggle={() => setOpenStarters(!openStarters)}
          >
            <SelectableList
              items={starters}
              selectedId={starterId}
              onSelect={(i) => setStarterId(i.id)}
            />
          </AccordionSection>

          <AccordionSection
            title="Main"
            open={openMains}
            onToggle={() => setOpenMains(!openMains)}
          >
            <SelectableList
              items={mains}
              selectedId={mainId}
              onSelect={(i) => setMainId(i.id)}
            />
          </AccordionSection>

          {/* ✅ Dessert only (fruit moved outside so dessert is clickable) */}
          <AccordionSection
            title="Dessert + Sides"
            open={openDesserts}
            onToggle={() => setOpenDesserts(!openDesserts)}
          >
            <SelectableList
              items={desserts}
              selectedId={dessertId}
              onSelect={(i) => setDessertId(i.id)}
            />
          </AccordionSection>

          {/* ✅ Fruit section (separate accordion) */}
          <AccordionSection
            title="Fruit (optional)"
            open={openFruits}
            onToggle={() => setOpenFruits(!openFruits)}
          >
            <View style={{ gap: 8 }}>
              {fruits.map((f) => {
                const isSelected = fruit === f;

                return (
                  <Pressable
                    key={f}
                    onPress={() => setFruit(f)}
                    style={{
                      padding: 12,
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: isSelected ? "#111827" : "#E5E7EB",
                      backgroundColor: isSelected
                        ? "rgba(17,24,39,0.08)"
                        : "white",
                    }}
                  >
                    <Text style={{ fontWeight: isSelected ? "900" : "700" }}>
                      {f}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </AccordionSection>

          <Pressable
            onPress={chooseMeal}
            style={{
              marginTop: 10,
              backgroundColor: "rgba(255,255,255,0.92)",
              borderRadius: 14,
              padding: 14,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <Text style={{ fontWeight: "900" }}>Choose your meal</Text>
          </Pressable>

          {/* API */}
          

          <View
            style={{
              marginTop: 20,
              backgroundColor: "rgba(255,255,255,0.92)",
              borderRadius: 16,
              borderWidth: 1,
              borderColor: "#E5E7EB",
              padding: 14,
            }}
          >
            <Text style={{ fontWeight: "900", fontSize: 15 }}>Foods ID</Text>
            <Text style={{ marginTop: 6, fontWeight: "900", color: "#111827" }}>
              Click here to see your food ingredients and allergens ⬇️
            </Text>
          </View>

          <Pressable
            onPress={toggleApi}
            style={{
              marginTop: 8,
              backgroundColor: "rgba(255,255,255,0.92)",
              borderRadius: 12,
              padding: 12,
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <Text style={{ fontWeight: "800" }}>
              {apiVisible ? "Hide API" : "Call API"}
            </Text>
          </Pressable>

          {apiLoading && <ActivityIndicator style={{ marginTop: 10 }} />}

          {apiVisible &&
            apiItems.map((meal) => (
              <View
                key={meal.idMeal}
                style={{
                  marginTop: 10,
                  padding: 12,
                  borderRadius: 14,
                  backgroundColor: "rgba(255,255,255,0.92)",
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                }}
              >
                <Pressable onPress={() => toggleExpanded(meal.idMeal)}>
                  <Text style={{ fontWeight: "900" }}>
                    {meal.strCategory ?? "Category"}{" "}
                    <Text style={{ color: "#6B7280" }}>(ID: {meal.idMeal})</Text>
                  </Text>
                  <Text style={{ color: "#6B7280", marginTop: 4 }}>
                    Tap to {expandedId === meal.idMeal ? "hide" : "view"}{" "}
                    ingredients
                  </Text>
                </Pressable>

                {expandedId === meal.idMeal && (
                  <View style={{ marginTop: 10 }}>
                    {getMealIngredients(meal).map((i) => (
                      <Text key={i} style={{ marginTop: 2 }}>
                        • {i}
                      </Text>
                    ))}

                    <Pressable
                      onPress={() => toggleJson(meal.idMeal)}
                      style={{ marginTop: 10 }}
                    >
                      <Text style={{ fontWeight: "800" }}>API (this ID)</Text>
                    </Pressable>

                    {/* ✅ JSON in white box */}
                    {jsonId === meal.idMeal && (
                      <View
                        style={{
                          marginTop: 8,
                          backgroundColor: "white",
                          borderRadius: 12,
                          padding: 12,
                          borderWidth: 1,
                          borderColor: "#E5E7EB",
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: "Menlo",
                            fontSize: 12,
                            color: "#111827",
                          }}
                        >
                          {jsonText}
                        </Text>
                      </View>
                    )}
                  </View>
                )}
              </View>
            ))}

          {/* ✅ Full API JSON for all meals */}
          <Pressable
            onPress={() => setShowAllApi(!showAllApi)}
            style={{
              marginTop: 14,
              backgroundColor: "rgba(255,255,255,0.92)",
              borderRadius: 12,
              padding: 12,
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <Text style={{ fontWeight: "800" }}>
              {showAllApi ? "Hide API Code (All IDs)" : "API Code (All IDs)"}
            </Text>
          </Pressable>

          {/* ✅ JSON in white box */}
          {showAllApi && (
            <View
              style={{
                marginTop: 8,
                backgroundColor: "white",
                borderRadius: 12,
                padding: 12,
                borderWidth: 1,
                borderColor: "#E5E7EB",
              }}
            >
              <Text
                style={{
                  fontFamily: "Menlo",
                  fontSize: 12,
                  color: "#111827",
                }}
              >
                {JSON.stringify({ ids: MEAL_IDS, meals: apiItems }, null, 2)}
              </Text>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
