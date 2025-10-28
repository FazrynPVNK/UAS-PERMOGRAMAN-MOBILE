import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const accessories = [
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

export default function AccessoriesCategory() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Accessories</Text>
      <FlatList
        data={accessories}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/produk/produkdetailacsecories?id=${item.id}`)}
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>Rp {item.price.toLocaleString("id-ID")}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 10 },
  card: {
    flex: 1,
    margin: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
  image: { width: 130, height: 130, resizeMode: "contain" },
  name: { fontSize: 14, fontWeight: "600", textAlign: "center", marginTop: 8 },
  price: { fontSize: 13, color: "#E91E63", marginTop: 4 },
  quantity: { fontSize: 12, color: "#555", marginTop: 2 },
});
