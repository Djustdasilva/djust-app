import { useState } from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";

export default function SettingsScreen() {
  const [notif, setNotif] = useState(true);
  const [dark, setDark] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Push Notifications</Text>
        <Switch value={notif} onValueChange={setNotif} trackColor={{ true: "#FF6B35" }} />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Dark Mode</Text>
        <Switch value={dark} onValueChange={setDark} trackColor={{ true: "#FF6B35" }} />
      </View>

      <TouchableOpacity style={styles.logout} onPress={() => router.replace("/signin")}>
        <Text style={{ color: "white", fontWeight: "bold", fontSize: 16 }}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8F0", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  card: { backgroundColor: "white", padding: 18, borderRadius: 14, marginBottom: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  label: { fontSize: 16, fontWeight: "600" },
  logout: { backgroundColor: "#E53935", padding: 15, borderRadius: 14, alignItems: "center", marginTop: 20 },
});