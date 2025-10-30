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

export default function ProductDetailHoodie() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addToCart } = useCartStore();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  // ✅ Database hoodie (tidak diubah)
  const hoodies = [
    { id: "301", name: "ACDC BLACK HOODIE", price: 350000, quantity: 25, image: require("../../assets/images/ACDCBLACKHOODIE.png"), description: "Official AC/DC black hoodie made from soft cotton fleece with bold chest print.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "302", name: "MOTLEY CRUE BLACK HOODIE", price: 340000, quantity: 25, image: require("../../assets/images/MCBLACKHOODIE.png"), description: "Motley Crue classic black hoodie with vintage rock design.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "303", name: "PINK FLOYD BLACK HOODIE", price: 360000, quantity: 25, image: require("../../assets/images/PFBLACKHOODIE.png"), description: "Exclusive Pink Floyd hoodie with iconic prism logo. Warm and stylish.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "304", name: "DAVID BOOWIE BLACK HOODIE", price: 370000, quantity: 25, image: require("../../assets/images/BOOWIEBLACKHOODIE.png"), description: "David Bowie tribute hoodie featuring Ziggy Stardust print.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "305", name: "GENESIS WHITE HOODIE", price: 340000, quantity: 25, image: require("../../assets/images/GENESIZWHITEHOODIE.png"), description: "Genesis white hoodie with minimalist logo and soft fleece interior.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "306", name: "MUSE BLACK HOODIE", price: 380000, quantity: 25, image: require("../../assets/images/MUSEBLACKHOODIE.png"), description: "Official Muse hoodie with modern tour artwork print.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "307", name: "THE STROKES BLACK HOODIE", price: 390000, quantity: 25, image: require("../../assets/images/TSBLACKHOODIE.png"), description: "The Strokes black hoodie with tour logo. Soft and durable fabric.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "308", name: "GREEN DAY BLACK HOODIE", price: 360000, quantity: 25, image: require("../../assets/images/GDBLACKHOODIE.png"), description: "Official Green Day hoodie with Dookie album-inspired print.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "309", name: "JENIS JOPLIN BLUE HOODIE", price: 370000, quantity: 25, image: require("../../assets/images/JJBLUEHOODIE.png"), description: "Janis Joplin blue hoodie with classic portrait artwork.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "310", name: "DAVID BOOWIE WHITE HOODIE", price: 360000, quantity: 25, image: require("../../assets/images/BOOWIEWHITEHOODIE.png"), description: "White David Bowie hoodie with minimalist lightning print.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "311", name: "PINK FLOYD WHITE HOODIE", price: 360000, quantity: 25, image: require("../../assets/images/PFWHITEHOODIE.png"), description: "Pink Floyd white hoodie with The Wall album print.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "312", name: "THE POLICE WHITE HOODIE", price: 350000, quantity: 25, image: require("../../assets/images/TPWHITEHOODIE.png"), description: "The Police white hoodie featuring the iconic Synchronicity design.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "313", name: "SYD BARRET WHITE HOODIE", price: 350000, quantity: 25, image: require("../../assets/images/SYDWHITEHOODIE.png"), description: "Syd Barrett tribute hoodie with subtle pastel tone print.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "314", name: "DAVID GILMOUR WHITE HOODIE", price: 370000, quantity: 25, image: require("../../assets/images/DGWHITEHOODIE.png"), description: "David Gilmour white hoodie with guitar silhouette design.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "315", name: "ELVIS PRASLEY BLACK HOODIE", price: 400000, quantity: 25, image: require("../../assets/images/ELVISBLACKHOODIE.png"), description: "Elvis Presley black hoodie featuring iconic stage print.", sizes: ["S", "M", "L", "XL", "2XL"] },
    { id: "316", name: "ELVIS PRASLEY WHITE HOODIE", price: 400000, quantity: 25, image: require("../../assets/images/ELVISWHITEHOODIE.png"), description: "White Elvis Presley hoodie with retro photo design.", sizes: ["S", "M", "L", "XL", "2XL"] },
  ];

  // ✅ Ambil produk sesuai ID dan buat stok lokal
  const selected = hoodies.find((p) => p.id === id) || hoodies[0];
  const [product, setProduct] = useState(selected);
  const recommended = hoodies.filter((p) => p.id !== product.id);

  // ✅ Fungsi Add to Cart + Kurangi stok
  const handleAddToCart = () => {
    if (!selectedSize) {
      Toast.show({
        type: "error",
        text1: "Pilih ukuran dulu ⚠️",
        text2: "Kamu harus memilih size sebelum menambahkan ke keranjang.",
        position: "bottom",
      });
      return;
    }

    if (product.quantity > 0) {
      addToCart({
        id: `${product.id}-${selectedSize}`,
        name: `${product.name} - ${selectedSize}`,
        price: product.price,
        image: product.image,
        quantity: 1,
        stock: 25,

      });

      // kurangi quantity di state lokal
      setProduct((prev) => ({ ...prev, quantity: prev.quantity - 1 }));

      Toast.show({
        type: "success",
        text1: "Berhasil ditambahkan 🛒",
        text2: `${product.name} berhasil masuk keranjang.`,
        position: "bottom",
      });
    } else {
      Toast.show({
        type: "error",
        text1: "Stok Habis ❌",
        text2: "Maaf, stok produk ini sudah habis.",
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
      <Text style={styles.stock}>Stok Tersisa: {product.quantity}</Text>

      {/* Pilihan Ukuran */}
      <Text style={styles.sectionTitle}>Size</Text>
      <View style={styles.sizeContainer}>
        {product.sizes.map((size) => (
          <TouchableOpacity
            key={size}
            onPress={() => setSelectedSize(size)}
            style={[styles.sizeBox, selectedSize === size && styles.sizeBoxActive]}
          >
            <Text
              style={[styles.sizeText, selectedSize === size && styles.sizeTextActive]}
            >
              {size}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tombol Add to Cart */}
      <TouchableOpacity
        style={[
          styles.cartButton,
          product.quantity === 0 && { backgroundColor: "#888" },
        ]}
        disabled={product.quantity === 0}
        onPress={handleAddToCart}
      >
        <Text style={styles.cartText}>
          {product.quantity === 0 ? "Out of Stock" : "Add To Cart"}
        </Text>
      </TouchableOpacity>

      {/* Deskripsi Produk */}
      <Text style={styles.sectionTitle}>Product Description</Text>
      <Text style={styles.description}>{product.description}</Text>

      {/* Produk Rekomendasi */}
      <Text style={styles.sectionTitle}>More Hoodies You Might Like</Text>
      <FlatList
        horizontal
        data={recommended}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.recommendCard}
            onPress={() => router.push(`../produk/produkdetailhoodie?id=${item.id}`)}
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

// ✅ Styling
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  imageContainer: { alignItems: "center" },
  image: { width: 280, height: 280, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: "600", marginTop: 12, textAlign: "center" },
  price: { fontSize: 18, color: "#222", marginTop: 4, textAlign: "center" },
  stock: { fontSize: 14, color: "#444", textAlign: "center", marginTop: 6 },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginTop: 18, marginBottom: 8 },
  description: { color: "#555", lineHeight: 20 },
  sizeContainer: { flexDirection: "row", flexWrap: "wrap" },
  sizeBox: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  sizeBoxActive: { backgroundColor: "#111", borderColor: "#111" },
  sizeText: { color: "#111" },
  sizeTextActive: { color: "#fff" },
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
  recommendText: { fontSize: 13, fontWeight: "500", textAlign: "center", marginTop: 6 },
  recommendPrice: { fontSize: 12, color: "#444", marginTop: 2 },
});
