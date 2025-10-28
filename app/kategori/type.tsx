import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { featured, onSale } from "../produk/dataproduk";

export default function KategoriDetail() {
  const router = useRouter();
  const { id, type } = useLocalSearchParams();

  // Gabungkan semua produk
  const allProducts = [...featured, ...onSale];
  const product = allProducts.find((p) => p.id === id && p.type === type);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "gray" }}>Produk tidak ditemukan</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={product.image} style={styles.image} resizeMode="contain" />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>Rp {product.price.toLocaleString("id-ID")}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => alert("Ditambahkan ke keranjang")}
      >
        <Text style={styles.buttonText}>Tambah ke Keranjang</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Kembali</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: {
    width: "100%",
    height: 300,
    borderRadius: 12,
    marginBottom: 20,
  },
  name: { fontSize: 24, fontWeight: "bold", color: "#222", textAlign: "center" },
  price: {
    fontSize: 18,
    color: "#E91E63",
    marginVertical: 10,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  backBtn: { marginTop: 30, alignItems: "center" },
  backText: { color: "#2b29a6ff", fontSize: 14 },
});
