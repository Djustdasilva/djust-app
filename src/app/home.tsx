import { View, Text, StyleSheet } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Djust App 🍔</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FF6B00', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold' },
});