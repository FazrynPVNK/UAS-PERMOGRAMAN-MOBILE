import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import Toast from "react-native-toast-message";
import { useCartStore } from "../useCartstore";

export default function ProductDetailVinyl() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addToCart } = useCartStore();

  // ✅ Database Vinyl (tidak diubah secara permanen)
  const [vinyls, setVinyls] = useState([
    { id: "201", name: "DEEP PURPLE", price: 700000, image: require("../../assets/images/DPVINYL.png"), description: "Vinyl legendaris dari Deep Purple untuk kolektor sejati.", quantity: 25 },
    { id: "202", name: "IGGY POP", price: 700000, image: require("../../assets/images/IPVINYL.png"), description: "Vinyl klasik Iggy Pop dengan kualitas suara yang jernih.", quantity: 25 },
    { id: "203", name: "MY CHEMICAL ROMANCE", price: 700000, image: require("../../assets/images/MCRVINYL.png"), description: "Album vinyl MCR dengan desain khas emo-rock.", quantity: 25 },
    { id: "204", name: "ROLING STONES", price: 900000, image: require("../../assets/images/RLVINYL.png"), description: "Vinyl ikonik dari The Rolling Stones, wajib bagi penggemar musik klasik.", quantity: 25 },
    { id: "205", name: "LED ZEPPELIN", price: 1500000, image: require("../../assets/images/LZVINYL.png"), description: "Koleksi eksklusif vinyl Led Zeppelin, kualitas premium.", quantity: 25 },
    { id: "206", name: "IRON MAIDEN", price: 600000, image: require("../../assets/images/IMVINYL.png"), description: "Vinyl album klasik Iron Maiden dengan sound metal autentik.", quantity: 25 },
    { id: "207", name: "RAMONES", price: 1200000, image: require("../../assets/images/RAMONSVINYL.png"), description: "Vinyl Ramones untuk pecinta punk rock sejati.", quantity: 25 },
    { id: "208", name: "BLACK SABBATH", price: 1000000, image: require("../../assets/images/SABBATH.png"), description: "Vinyl Black Sabbath dengan kualitas rekaman terbaik.", quantity: 25 },
    { id: "209", name: "RED HOT CHILLI PEPPERS", price: 1500000, image: require("../../assets/images/RHCPVINYL.png"), description: "Vinyl RHCP dengan desain album ikonik dan audio tajam.", quantity: 25 },
    { id: "210", name: "VAN HALEN", price: 1500000, image: require("../../assets/images/VHVINYL.png"), description: "Vinyl Van Halen dengan nuansa rock khas era 80-an.", quantity: 25 },
    { id: "211", name: "THE SMITHS", price: 1200000, image: require("../../assets/images/TSVINYL.png"), description: "Vinyl The Smiths, menghadirkan nostalgia musik indie klasik.", quantity: 25 },
    { id: "212", name: "SEX PISTOLS", price: 1000000, image: require("../../assets/images/SPVINYL.png"), description: "Vinyl Sex Pistols, simbol kebangkitan punk rock Inggris.", quantity: 25 },
    { id: "213", name: "PINK FLOYD EXCLUSIVE VINYL", price: 10000000, image: require("../../assets/images/PFVINYL.png"), description: "Pink Floyd exclusive vinyl.", quantity: 25 },
  ]);

  const currentId = Array.isArray(id) ? id[0] : id;
  const product = vinyls.find((p) => p.id === String(currentId)) || vinyls[0];
  const recommended = vinyls.filter((p) => p.id !== product.id);

  // ✅ Fungsi tambah ke keranjang dan kurangi stok lokal
  const handleAddToCart = () => {
    if (product.quantity <= 0) {
      Toast.show({
        type: "error",
        text1: "Stok Habis ⚠️",
        text2: `${product.name} sedang kehabisan stok.`,
        position: "bottom",
      });
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      stock: 25,

    });

    // Kurangi stok lokal
    setVinyls((prev) =>
      prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );

    Toast.show({
      type: "success",
      text1: "Berhasil ditambahkan 🛒",
      text2: `${product.name} berhasil masuk keranjang.`,
      position: "bottom",
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Gambar Produk */}
      <View style={styles.imageContainer}>
        <Image source={product.image} style={styles.image} resizeMode="contain" />
      </View>

      {/* Info Produk */}
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>IDR {product.price.toLocaleString("id-ID")}</Text>
      <Text style={styles.stock}>Stok: {product.quantity}</Text>

      {/* Tombol Add to Cart */}
      <TouchableOpacity
        style={[styles.cartButton, product.quantity <= 0 && { backgroundColor: "#888" }]}
        onPress={handleAddToCart}
        disabled={product.quantity <= 0}
      >
        <Text style={styles.cartText}>
          {product.quantity > 0 ? "Add To Cart" : "Out of Stock"}
        </Text>
      </TouchableOpacity>

      {/* Deskripsi Produk */}
      <Text style={styles.sectionTitle}>Product Description</Text>
      <Text style={styles.description}>{product.description}</Text>

      {/* Produk Rekomendasi */}
      <Text style={styles.sectionTitle}>More Vinyls You Might Like</Text>
      <FlatList
        horizontal
        data={recommended}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.recommendCard}
            onPress={() => router.push(`../produk/produkdetailvinyl?id=${item.id}`)}
          >
            <Image source={item.image} style={styles.recommendImage} />
            <Text numberOfLines={2} style={styles.recommendText}>
              {item.name}
            </Text>
            <Text style={styles.recommendPrice}>
              IDR {item.price.toLocaleString("id-ID")}
            </Text>
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  imageContainer: { alignItems: "center" },
  image: { width: 280, height: 280, borderRadius: 12 },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 12,
    textAlign: "center",
  },
  price: { fontSize: 18, color: "#222", marginTop: 4, textAlign: "center" },
  stock: { fontSize: 13, color: "gray", textAlign: "center", marginTop: 2 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 18,
    marginBottom: 8,
  },
  description: { color: "#555", lineHeight: 20 },
  cartButton: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 14,
    alignItems: "center",
  },
  cartText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  recommendCard: { marginRight: 12, width: 150, alignItems: "center" },
  recommendImage: { width: 130, height: 130, borderRadius: 10 },
  recommendText: {
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 6,
  },
  recommendPrice: { fontSize: 12, color: "#444", marginTop: 2 },
});
