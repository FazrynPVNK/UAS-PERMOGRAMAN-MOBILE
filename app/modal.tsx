import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function ModalScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modal Screen</Text>
      <Text style={styles.text}>Kamu bisa tampilkan info promo atau notifikasi di sini.</Text>
      <Button title="Tutup" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 10 },
  text: { fontSize: 16, textAlign: "center", color: "#333" },
});
