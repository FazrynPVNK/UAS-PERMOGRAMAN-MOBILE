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

export default function ProductDetailEvent() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addToCart } = useCartStore();

  // ✅ Database Event Posters (TIDAK DIUBAH)
  const events = [
    {
      id: "501",
      name: "EXCLUSIVE POSTER ROCK FEST 1990",
      price: 500000,
      quantity: 25,
      image: require("../../assets/images/POSTERAS.png"),
      description:
        "Sebuah artefak visual dari Rock Fest 1990, di mana distorsi gitar dan sorakan massa berpadu dalam satu malam yang tak terlupakan. Poster ini menangkap semangat pemberontakan dan euforia era rock klasik, cocok untuk kolektor yang ingin menyimpan denyut sejarah musik.",
    },
    {
      id: "502",
      name: "EXCLUSIVE POSTER SUMMER JAM 1980",
      price: 400000,
      quantity: 25,
      image: require("../../assets/images/POSTERBS.png"),
      description:
        "Dengan warna-warna hangat dan desain vintage, poster Summer Jam 1980 membawa kita kembali ke festival musim panas yang dipenuhi funk, soul, dan kebebasan. Sebuah memorabilia dari era di mana musik adalah pelarian dan perayaan hidup.",
    },
    {
      id: "503",
      name: "EXCLUSIVE POSTER HOTEL CALIFORNIA TOUR 1987",
      price: 350000,
      quantity: 25,
      image: require("../../assets/images/POSTEREAGLES.png"),
      description:
        "Menampilkan visual ikonik dari tur Hotel California, poster ini adalah penghormatan bagi The Eagles dan lirik-lirik yang membentuk generasi. Cocok untuk penggemar yang ingin merasakan kembali misteri dan melankolia dari lagu legendaris itu.",
    },
    {
      id: "504",
      name: "EXCLUSIVE POSTER CLASSIC ROCK LIVE 1986",
      price: 300000,
      quantity: 25,
      image: require("../../assets/images/POSTERJH.png"),
      description:
        "Retro, autentik, dan penuh energi—poster ini menangkap atmosfer panggung Classic Rock Live 1986. Dari riff gitar yang membakar hingga crowd yang bergoyang, ini adalah potret malam di mana rock menjadi ritual.",
    },
    {
      id: "505",
      name: "EXCLUSIVE POSTER ACOUSTIC EVENING 1986",
      price: 250000,
      quantity: 25,
      image: require("../../assets/images/POSTERLZ.png"),
      description:
        "Dalam nuansa senja dan lampu temaram, Acoustic Evening 1986 menghadirkan keintiman musik tanpa distorsi. Poster ini adalah simbol ketenangan dan kedalaman, cocok untuk mereka yang menghargai keindahan dalam kesederhanaan.",
    },
    {
      id: "506",
      name: "EXCLUSIVE POSTER METAL CHARITY SHOW 1987",
      price: 450000,
      quantity: 25,
      image: require("../../assets/images/POSTERMD.png"),
      description:
        "Sebuah malam amal yang dibalut dengan dentuman drum dan scream vokal—poster ini adalah bukti bahwa metal bisa mengguncang sekaligus menyentuh hati. Koleksi langka untuk penggemar genre yang tak kenal kompromi.",
    },
    {
      id: "507",
      name: "EXCLUSIVE POSTER NEW YEAR 1980",
      price: 400000,
      quantity: 25,
      image: require("../../assets/images/POSTERML.png"),
      description:
        "Tahun baru, semangat baru. Poster ini menangkap euforia malam pergantian tahun 1980 dengan nuansa disko, glam, dan harapan. Cocok untuk mereka yang ingin mengenang era di mana musik adalah janji masa depan.",
    },
    {
      id: "508",
      name: "EXCLUSIVE POSTER METAL NIGHT 1987",
      price: 350000,
      quantity: 25,
      image: require("../../assets/images/POSTERTD.png"),
      description:
        "Gelap, intens, dan penuh energi—Metal Night 1987 adalah malam di mana panggung menjadi medan perang riff dan growl. Poster ini adalah simbol kekuatan dan solidaritas komunitas metal sejati.",
    },
    {
      id: "509",
      name: "EXCLUSIVE POSTER AMERICAN EXPERIENCE LIVE 1986",
      price: 300000,
      quantity: 25,
      image: require("../../assets/images/POSTERTRS.png"),
      description:
        "Sebuah malam yang merayakan keragaman musik Amerika, dari blues hingga rock. Poster ini membawa nuansa patriotik dan musikal yang menyatu dalam satu panggung megah. Cocok untuk kolektor yang mencari makna di balik melodi.",
    },
    {
      id: "5010",
      name: "EXCLUSIVE POSTER ACDC EVENING 1986",
      price: 250000,
      quantity: 25,
      image: require("../../assets/images/POSTERACDC.png"),
      description:
        "Dengan petir dan api sebagai latar, poster ACDC Evening 1986 adalah penghormatan bagi band yang mengubah panggung menjadi medan listrik. Edisi langka ini cocok untuk kolektor yang ingin menyimpan semangat 'High Voltage'.",
    },
  ];

  // ✅ Ambil produk berdasarkan ID
  const selected = events.find((p) => p.id === id) || events[0];
  const [product, setProduct] = useState(selected);
  const recommended = events.filter((p) => p.id !== product.id);

  // ✅ Tambah ke keranjang dan kurangi stok lokal
  const handleAddToCart = () => {
    if (product.quantity > 0) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
                stock: 25,

      });

      // Kurangi quantity di tampilan lokal (bukan database)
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
      <View style={styles.imageContainer}>
        <Image source={product.image} style={styles.image} resizeMode="contain" />
      </View>

      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>IDR {product.price.toLocaleString("id-ID")}</Text>
      <Text style={styles.stock}>
        Stok Tersisa: {product.quantity}
      </Text>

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

      <Text style={styles.sectionTitle}>Product Description</Text>
      <Text style={styles.description}>{product.description}</Text>

      <Text style={styles.sectionTitle}>More Event Posters You Might Like</Text>
      <FlatList
        horizontal
        data={recommended}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.recommendCard}
            onPress={() => router.push(`/produk/produkdetailevent?id=${item.id}`)}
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

// ✅ Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  imageContainer: { alignItems: "center" },
  image: { width: 280, height: 280, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: "600", marginTop: 12, textAlign: "center" },
  price: { fontSize: 18, color: "#222", marginTop: 4, textAlign: "center" },
  stock: {
    fontSize: 14,
    color: "#444",
    textAlign: "center",
    marginTop: 6,
  },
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
