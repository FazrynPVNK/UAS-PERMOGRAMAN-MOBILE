import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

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

export default function HoodiesCategory() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hoodies</Text>
      <FlatList
        data={hoodies}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/produk/produkdetailhoodie?id=${item.id}`)}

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
  // ✅ Tambahkan ini
  quantity: { fontSize: 12, color: "#555", marginTop: 2 },
});
