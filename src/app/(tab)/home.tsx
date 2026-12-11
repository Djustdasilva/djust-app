import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const foods = [
  { id: 1, name: "Jollof Rice", price: "₦3,500", emoji: "🍛", tag: "Popular" },
  { id: 2, name: "Pepper Soup", price: "₦4,000", emoji: "🍲", tag: "Hot" },
  { id: 3, name: "Shawarma", price: "₦2,800", emoji: "🌯", tag: "New" },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.hello}>Hello, Chidiebere 👋</Text>
      <Text style={styles.title}>What are you{"\n"}craving today?</Text>

      <View style={styles.search}>
        <Text style={{ color: "#888" }}>🔍  Search Jollof, Shawarma...</Text>
      </View>

      <View style={styles.row}>
        {["All", "Rice", "Soup", "Snacks"].map((c, i) => (
          <TouchableOpacity key={c} style={[styles.chip, i === 0 && styles.chipActive]}>
            <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {foods.map((f) => (
        <View key={f.id} style={styles.card}>
          <Text style={styles.emoji}>{f.emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.foodName}>{f.name}</Text>
            <Text style={styles.tag}>{f.tag}</Text>
            <Text style={styles.price}>{f.price}</Text>
          </View>
          <TouchableOpacity style={styles.addBtn}>
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 18 }}>+</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8F0", padding: 20 },
  hello: { fontSize: 16, color: "#888" },
  title: { fontSize: 30, fontWeight: "bold", marginTop: 4, lineHeight: 36 },
  search: { backgroundColor: "white", padding: 15, borderRadius: 14, marginTop: 20 },
  row: { flexDirection: "row", gap: 10, marginVertical: 20 },
  chip: { backgroundColor: "white", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  chipActive: { backgroundColor: "#FF6B35" },
  chipText: { fontWeight: "600" },
  chipTextActive: { color: "white" },
  card: { backgroundColor: "white", borderRadius: 18, padding: 16, marginBottom: 14, flexDirection: "row", alignItems: "center", gap: 14 },
  emoji: { fontSize: 42 },
  foodName: { fontSize: 18, fontWeight: "bold" },
  tag: { color: "#FF6B35", fontSize: 12, fontWeight: "600", marginVertical: 2 },
  price: { fontSize: 16, fontWeight: "bold" },
  addBtn: { backgroundColor: "#FF6B35", width: 38, height: 38, borderRadius: 19, justifyContent: "center", alignItems: "center" },
});