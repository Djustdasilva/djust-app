import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={{ fontSize: 50 }}>👨‍🍳</Text>
      </View>
      <Text style={styles.name}>Chidiebere Justice</Text>
      <Text style={styles.email}>DjustRichy22@gmail.com</Text>

      <View style={styles.statsRow}>
        <View style={styles.stat}><Text style={styles.statNum}>12</Text><Text>Orders</Text></View>
        <View style={styles.stat}><Text style={styles.statNum}>4.8</Text><Text>Rating</Text></View>
        <View style={styles.stat}><Text style={styles.statNum}>3</Text><Text>Favorites</Text></View>
      </View>

      <TouchableOpacity style={styles.btn}><Text style={styles.btnText}>Edit Profile</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.btn, styles.btnOutline]}><Text style={{ fontWeight: "bold" }}>My Orders</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", alignItems: "center", padding: 20, paddingTop: 50 },
  avatar: { width: 110, height: 110, borderRadius: 55, backgroundColor: "#FFF0E8", justifyContent: "center", alignItems: "center" },
  name: { fontSize: 24, fontWeight: "bold", marginTop: 16 },
  email: { color: "#888", marginTop: 4 },
  statsRow: { flexDirection: "row", gap: 12, marginVertical: 24 },
  stat: { backgroundColor: "#FFF8F0", padding: 16, borderRadius: 14, alignItems: "center", width: 100 },
  statNum: { fontSize: 20, fontWeight: "bold" },
  btn: { backgroundColor: "#FF6B35", width: "100%", padding: 15, borderRadius: 14, alignItems: "center", marginTop: 10 },
  btnText: { color: "white", fontWeight: "bold", fontSize: 16 },
  btnOutline: { backgroundColor: "white", borderWidth: 1, borderColor: "#ddd" },
});