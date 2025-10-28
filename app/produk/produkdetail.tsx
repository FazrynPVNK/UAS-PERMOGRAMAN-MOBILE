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
import { useCartStore } from "../useCartstore"; // 🛒 penting

export default function ProductDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addToCart } = useCartStore();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showBack, setShowBack] = useState(false);

  // ✅ id dari route bisa number/string — pastikan string agar cocok dengan data
  const productId = Array.isArray(id) ? id[0] : id?.toString();

  const products = [
    {
      id: "101",
      name: "Stevie ray Vaughan Black Tee",
      price: 150000,
      frontImage: require("../../assets/images/SRVBLACKTEE.png"),
      backImage: require("../../assets/images/SRVBLACKTEE.png"),
      description:
        "Official Stevie Ray Vaughan merchandise. 100% cotton black T-shirt with premium vintage print and soft classic fit. Dibuat untuk para penggemar blues rock sejati.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "102",
      name: "The Strokes Black Tee",
      price: 250000,
      frontImage: require("../../assets/images/TSBLACKTEE.png"),
      backImage: require("../../assets/images/TSBLACKTEE.png"),
      description:
        "T-shirt eksklusif The Strokes dengan desain minimalis khas era 2000-an. Terbuat dari bahan lembut yang nyaman untuk gaya kasual harian.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "103",
      name: "Led Zeppelin Black Tee",
      price: 120000,
      frontImage: require("../../assets/images/LZBLACKTEE.png"),
      backImage: require("../../assets/images/LZBLACKTEE.png"),
      description:
        "Kaos resmi Led Zeppelin berwarna hitam dengan cetakan simbolik klasik. Cocok untuk pecinta musik rock legendaris sepanjang masa.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "104",
      name: "Pink Floyd Exclusive Tee",
      price: 300000,
      frontImage: require("../../assets/images/PFTOURTEE.png"),
      backImage: require("../../assets/images/PFTOURTEE.png"),
      description:
        "T-shirt eksklusif Pink Floyd bertema tur ‘The Dark Side of the Moon’. Bahan premium, desain futuristik dengan vibe psychedelic yang khas.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "105",
      name: "Acdc White Tee",
      price: 150000,
      frontImage: require("../../assets/images/ACDCWHITETEE.png"),
      backImage: require("../../assets/images/ACDCWHITETEE.png"),
      description:
        "Kaos putih ACDC dengan logo petir ikonik. Simple tapi powerful, cocok untuk tampil santai dengan energi rock n’ roll.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "106",
      name: "The Rolling Stone Tee",
      price: 250000,
      frontImage: require("../../assets/images/TRSBLACKTEE.png"),
      backImage: require("../../assets/images/TRSBLACKTEE.png"),
      description:
        "T-shirt klasik The Rolling Stones dengan logo ‘Tongue & Lips’ legendaris. Terbuat dari katun berkualitas tinggi dengan nuansa retro.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "107",
      name: "Acdc Black Tee",
      price: 120000,
      frontImage: require("../../assets/images/ACDCBLACKTEE.png"),
      backImage: require("../../assets/images/ACDCBLACKTEE.png"),
      description:
        "Kaos hitam ACDC dengan desain petir bold. Didesain untuk pecinta musik keras yang ingin tampil energik dan berani.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "108",
      name: "Deep Purple Exclusive Tee",
      price: 300000,
      frontImage: require("../../assets/images/DPBLACKTEE.png"),
      backImage: require("../../assets/images/DPBLACKTEE.png"),
      description:
        "Kaos eksklusif Deep Purple dengan desain tur 1980-an. Bahan lembut, potongan modern, dan grafis yang menggugah nostalgia.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "109",
      name: "The Smashing Pumpkins Tee",
      price: 150000,
      frontImage: require("../../assets/images/TSPWHITETEE.png"),
      backImage: require("../../assets/images/TSPWHITETEE.png"),
      description:
        "T-shirt The Smashing Pumpkins dengan desain minimal dan sentuhan grunge 90-an. Nyaman untuk dipakai di konser atau sehari-hari.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "110",
      name: "Queen Black Tee",
      price: 250000,
      frontImage: require("../../assets/images/QUEENBLACKTEE.png"),
      backImage: require("../../assets/images/QUEENBLACKTEE.png"),
      description:
        "Kaos hitam Queen bergaya klasik dengan logo band megah. Terinspirasi dari era ‘Bohemian Rhapsody’. Must-have untuk fans sejati.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "111",
      name: "Kiss Vintage Tee",
      price: 120000,
      frontImage: require("../../assets/images/KISSTOURTEE.png"),
      backImage: require("../../assets/images/KISSTOURTEE.png"),
      description:
        "Kaos vintage KISS dengan desain tur jadul dan efek faded print. Membawa semangat glam rock ke gaya kasualmu.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "112",
      name: "Jimi Hendrix Black Tee",
      price: 300000,
      frontImage: require("../../assets/images/JHBLACKTEE.png"),
      backImage: require("../../assets/images/JHBLACKTEE.png"),
      description:
        "T-shirt resmi Jimi Hendrix dengan ilustrasi artistik khas psychedelic. Dibuat untuk menghormati sang legenda gitar dunia.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "113",
      name: "Bon Jovi Tour Tee",
      price: 250000,
      frontImage: require("../../assets/images/BJTOURTEE.png"),
      backImage: require("../../assets/images/BJTOURTEE.png"),
      description:
        "Kaos Bon Jovi edisi tur dengan cetakan grafis penuh warna. Ideal untuk menemani kamu saat road trip atau konser live.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "114",
      name: "Nirvana Black Tee",
      price: 300000,
      frontImage: require("../../assets/images/NVBLACKTEE.png"),
      backImage: require("../../assets/images/NVBLACKTEE.png"),
      description:
        "Kaos Nirvana dengan logo senyum ikonik. Hadir dalam bahan lembut dan potongan modern untuk penggemar grunge sejati.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
    {
      id: "115",
      name: "Queen Tour Tee",
      price: 275000,
      frontImage: require("../../assets/images/QUEENBLACKTEE.png"),
      backImage: require("../../assets/images/QUEENBLACKTEE.png"),
      description:
        "Kaos tur resmi Queen dengan gaya bold dan elegan. Cocok untuk menemani aktivitas santai atau tampil di acara musik.",
      sizes: ["S", "M", "L", "XL", "2XL"],
      quantity: 25,
    },
  ];

  // ✅ Cari produk
  const product = products.find((p) => p.id === productId);

  // ✅ Simpan stok sementara (tidak ubah database)
  const [stock, setStock] = useState(product?.quantity || 0);

  if (!product) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Produk tidak ditemukan 😢</Text>
      </View>
    );
  }

  const recommended = products.filter((p) => p.id !== product.id);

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

    if (stock <= 0) {
      Toast.show({
        type: "error",
        text1: "Stok Habis 😢",
        text2: "Maaf, stok produk ini sudah tidak tersedia.",
        position: "bottom",
      });
      return;
    }

    addToCart({
      id: product.id,
      name: `${product.name} - ${selectedSize}`,
      price: product.price,
      quantity: 1,
      image: product.frontImage,
    });

    // ✅ Kurangi stok lokal (tidak ubah database)
    setStock((prev) => prev - 1);

    Toast.show({
      type: "success",
      text1: "Berhasil ditambahkan 🛒",
      text2: `${product.name} berhasil masuk keranjang.`,
      position: "bottom",
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={showBack ? product.backImage : product.frontImage}
          style={styles.image}
          resizeMode="contain"
        />
        <View style={styles.imageSwitch}>
          <TouchableOpacity
            onPress={() => setShowBack(false)}
            style={[styles.thumbWrap, !showBack && styles.thumbActive]}
          >
            <Image source={product.frontImage} style={styles.thumb} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowBack(true)}
            style={[styles.thumbWrap, showBack && styles.thumbActive]}
          >
            <Image source={product.backImage} style={styles.thumb} />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>
        IDR {product.price.toLocaleString("id-ID")}
      </Text>
      <Text style={styles.stock}>
        Stok: {stock > 0 ? stock : "Habis"}
      </Text>

      <Text style={styles.sectionTitle}>Size</Text>
      <View style={styles.sizeContainer}>
        {product.sizes.map((size) => (
          <TouchableOpacity
            key={size}
            onPress={() => setSelectedSize(size)}
            style={[
              styles.sizeBox,
              selectedSize === size && styles.sizeBoxActive,
            ]}
          >
            <Text
              style={[
                styles.sizeText,
                selectedSize === size && styles.sizeTextActive,
              ]}
            >
              {size}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[
          styles.cartButton,
          stock <= 0 && { backgroundColor: "#888" },
        ]}
        onPress={handleAddToCart}
        disabled={stock <= 0}
      >
        <Text style={styles.cartText}>
          {stock > 0 ? "Add To Cart" : "Out of Stock"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Product Description</Text>
      <Text style={styles.description}>{product.description}</Text>

      <Text style={styles.sectionTitle}>Merch You Might Like</Text>
      <FlatList
        horizontal
        data={recommended}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.recommendCard}
            onPress={() => router.push(`../produk/produkdetail?id=${item.id}`)}
          >
            <Image source={item.frontImage} style={styles.recommendImage} />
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
  imageSwitch: { flexDirection: "row", marginTop: 10 },
  thumbWrap: {
    marginHorizontal: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 4,
  },
  thumb: { width: 50, height: 50, borderRadius: 6 },
  thumbActive: { borderColor: "#000" },
  title: { fontSize: 20, fontWeight: "600", marginTop: 12, textAlign: "center" },
  price: { fontSize: 18, color: "#222", marginTop: 4, textAlign: "center" },
  stock: { fontSize: 13, color: "#888", textAlign: "center", marginTop: 2 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 18,
    marginBottom: 8,
  },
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
  recommendText: {
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 6,
  },
  recommendPrice: { fontSize: 12, color: "#444", marginTop: 2 },
});
