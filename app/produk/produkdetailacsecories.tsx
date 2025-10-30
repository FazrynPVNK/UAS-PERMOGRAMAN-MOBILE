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

export default function ProductDetailAccessories() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addToCart } = useCartStore();

  // ✅ Database Accessories (dengan quantity)
  const initialAccessories = [
    { id: "401", name: "White Snake Pick", price: 50000, quantity: 25, image: require("../../assets/images/WSPICK.png"), description: "Pick gitar eksklusif dari White Snake. Nyaman digunakan dan tahan lama." },
    { id: "402", name: "ACDC Pick", price: 50000, quantity: 25, image: require("../../assets/images/ACDCPICK.png"), description: "Pick gitar bergaya AC/DC, dibuat dari bahan premium." },
    { id: "403", name: "Elvis Presley Pick", price: 60000, quantity: 25, image: require("../../assets/images/ELVISPICK.png"), description: "Pick klasik dengan desain Elvis Presley retro." },
    { id: "404", name: "Queen Bandana", price: 100000, quantity: 25, image: require("../../assets/images/QUEENBANDANA.png"), description: "Bandana eksklusif Queen dengan desain timeless." },
    { id: "405", name: "The Rolling Stones Bandana", price: 120000, quantity: 25, image: require("../../assets/images/TRSBANDANA.png"), description: "Bandana edisi khusus The Rolling Stones dengan ikon lidah legendaris." },
    { id: "406", name: "Slipknot Bandana", price: 110000, quantity: 25, image: require("../../assets/images/SLIPKNOTBANDANA.png"), description: "Bandana Slipknot untuk tampilan rock yang berani." },
    { id: "407", name: "Metallica Bandana", price: 130000, quantity: 25, image: require("../../assets/images/METALLICABANDANA.png"), description: "Bandana Metallica dengan desain petir khas band." },
    { id: "408", name: "Black Sabbath Bandana", price: 90000, quantity: 25, image: require("../../assets/images/BSBANDANA.png"), description: "Bandana klasik Black Sabbath untuk penggemar old-school metal." },
    { id: "409", name: "Judas Priest Necklace", price: 200000, quantity: 25, image: require("../../assets/images/JPNECKKLACE.png"), description: "Kalung bergaya Judas Priest dengan logo khas metal." },
    { id: "410", name: "David Boowie Necklace", price: 220000, quantity: 25, image: require("../../assets/images/BOOWIENECKKLACE.png"), description: "Kalung David Bowie yang elegan dengan desain glam rock." },
    { id: "411", name: "Elvis Presley Necklace", price: 250000, quantity: 25, image: require("../../assets/images/ELVISNECKKLACE.png"), description: "Kalung retro dari koleksi Elvis Presley." },
    { id: "412", name: "ACDC Bracelet", price: 150000, quantity: 25, image: require("../../assets/images/ACDCBRACELET.png"), description: "Gelang kulit hitam elegan dengan logo AC/DC." },
    { id: "413", name: "Motor Head Bracelet", price: 180000, quantity: 25, image: require("../../assets/images/MHBRACELET.png"), description: "Gelang kulit tebal Motorhead yang tangguh dan keren." },
    { id: "414", name: "Red Hot Chilli Papers Bracelet", price: 160000, quantity: 25, image: require("../../assets/images/RHCPBRACELET.png"), description: "Gelang simpel bergaya RHCP dengan warna gelap elegan." },
    { id: "415", name: "Tour Black Belt", price: 250000, quantity: 25, image: require("../../assets/images/TBBELT.png"), description: "Ikat pinggang kulit hitam berkualitas tinggi edisi Tour Series." },
  ];

  // ✅ Gunakan state agar stok bisa berkurang dinamis
  const [accessories, setAccessories] = useState(initialAccessories);

  // ✅ Ambil produk berdasarkan ID
  const product = accessories.find((p) => p.id === id) || accessories[0];
  const recommended = accessories.filter((p) => p.id !== product.id);

  // ✅ Fungsi tambah ke keranjang + kurangi stok
  const handleAddToCart = () => {
    if (product.quantity > 0) {
      // kurangi stok
      setAccessories((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );

      // tambahkan ke keranjang
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
        stock: 25,
      });

      Toast.show({
        type: "success",
        text1: "Berhasil ditambahkan 🛒",
        text2: `${product.name} berhasil masuk ke keranjang.`,
        position: "bottom",
      });
    } else {
      Toast.show({
        type: "error",
        text1: "Stok Habis ❌",
        text2: `${product.name} tidak tersedia lagi.`,
        position: "bottom",
      });
    }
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
      <Text style={styles.quantity}>
        Stok: {product.quantity > 0 ? product.quantity : "Habis"}
      </Text>

      {/* Tombol Add to Cart */}
      <TouchableOpacity
        style={[
          styles.cartButton,
          product.quantity === 0 && { backgroundColor: "gray" },
        ]}
        onPress={handleAddToCart}
        disabled={product.quantity === 0}
      >
        <Text style={styles.cartText}>
          {product.quantity === 0 ? "Sold Out" : "Add To Cart"}
        </Text>
      </TouchableOpacity>

      {/* Deskripsi Produk */}
      <Text style={styles.sectionTitle}>Product Description</Text>
      <Text style={styles.description}>{product.description}</Text>

      {/* Produk Rekomendasi */}
      <Text style={styles.sectionTitle}>More Accessories You Might Like</Text>
      <FlatList
        horizontal
        data={recommended}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.recommendCard}
            onPress={() =>
              router.push(`../produk/produkdetailacsecories?id=${item.id}`)
            }
          >
            <Image source={item.image} style={styles.recommendImage} />
            <Text numberOfLines={2} style={styles.recommendText}>
              {item.name}
            </Text>
            <Text style={styles.recommendPrice}>
              IDR {item.price.toLocaleString("id-ID")}
            </Text>
            <Text style={styles.recommendQty}>
              Stok: {item.quantity > 0 ? item.quantity : "Habis"}
            </Text>
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}

// ✅ Styling
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  imageContainer: { alignItems: "center" },
  image: { width: 280, height: 280, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: "600", marginTop: 12, textAlign: "center" },
  price: { fontSize: 18, color: "#222", marginTop: 4, textAlign: "center" },
  quantity: { fontSize: 13, color: "gray", textAlign: "center", marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginTop: 18, marginBottom: 8 },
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
  recommendQty: { fontSize: 11, color: "gray", marginTop: 1 },
});
