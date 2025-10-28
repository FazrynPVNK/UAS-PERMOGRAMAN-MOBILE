import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import Toast from "react-native-toast-message";
import { allProducts } from "../produk/dataproduk";
import { useCartStore } from "../useCartstore"; // ✅ pastikan nama file & path sesuai

type Product = {
  id: string;
  name: string;
  image: any;
  price: number;
};

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const addToCart = useCartStore((state) => state.addToCart);
  const product = allProducts.find((p: Product) => p.id === id);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Produk tidak ditemukan.</Text>
      </View>
    );
  }

  const recommended = allProducts
    .filter((p: Product) => p.id !== id)
    .slice(0, 6);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity: 1 });

    Toast.show({
      type: "success",
      text1: "Berhasil 🎉",
      text2: `${product.name} telah ditambahkan ke keranjang.`,
      position: "bottom",
      visibilityTime: 2000,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Gambar Produk */}
      <Image source={product.image} style={styles.image} />

      {/* Nama dan Harga */}
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>Rp {product.price.toLocaleString()}</Text>

      {/* Pilihan Ukuran */}
      <View style={styles.sizeContainer}>
        <Text style={styles.sizeLabel}>Ukuran</Text>
        <View style={styles.sizeButtons}>
          {["S", "M", "L", "XL", "2XL"].map((size) => (
            <TouchableOpacity key={size} style={styles.sizeButton}>
              <Text style={styles.sizeText}>{size}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Tombol Add to Cart */}
      <TouchableOpacity style={styles.addToCart} onPress={handleAddToCart}>
        <Text style={styles.addToCartText}>Add to Cart</Text>
      </TouchableOpacity>

      {/* Deskripsi Produk */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
        <Text style={styles.sectionText}>
          {product.name} adalah merchandise eksklusif untuk penggemar musik
          sejati. Bahan berkualitas tinggi, nyaman dipakai, dan cocok untuk gaya
          kasual harian. Dibuat dengan detail yang menonjolkan karakter rock n’
          roll khas Mallorcastudios.
        </Text>
      </View>

      {/* Rekomendasi Produk */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Merch yang Mungkin Kamu Suka</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {recommended.map((item: Product) => (
            <View key={item.id} style={styles.recommendItem}>
              <Image source={item.image} style={styles.recommendImage} />
              <Text style={styles.recommendName}>{item.name}</Text>
              <Text style={styles.recommendPrice}>
                Rp {item.price.toLocaleString()}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f7f7f7",
  },
  image: {
    width: 280,
    height: 280,
    resizeMode: "contain",
    marginBottom: 15,
  },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center" },
  price: { fontSize: 18, color: "#E91E63", marginBottom: 15 },
  sizeContainer: { width: "100%", alignItems: "center", marginBottom: 20 },
  sizeLabel: { fontSize: 16, marginBottom: 8, fontWeight: "500" },
  sizeButtons: { flexDirection: "row", justifyContent: "center", gap: 10 },
  sizeButton: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  sizeText: { fontSize: 15, color: "#333" },
  addToCart: {
    backgroundColor: "#000",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginBottom: 30,
  },
  addToCartText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  section: { width: "100%", marginBottom: 25 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  sectionText: { fontSize: 15, color: "#555", lineHeight: 22 },
  recommendItem: { alignItems: "center", marginRight: 15 },
  recommendImage: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    borderRadius: 8,
  },
  recommendName: { fontSize: 14, textAlign: "center", marginTop: 6 },
  recommendPrice: { fontSize: 13, color: "#E91E63" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  notFound: { fontSize: 16, color: "#999" },
});
