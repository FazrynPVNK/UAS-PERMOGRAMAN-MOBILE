import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export const vinyls = [
  { id: "201", name: "DEEP PURPLE", price: 700000, image: require("../../assets/images/DPVINYL.png"), quantity: 25 },
  { id: "202", name: "IGGY POP", price: 700000, image: require("../../assets/images/IPVINYL.png"), quantity: 25 },
  { id: "203", name: "MY CHEMICAL ROMANCE", price: 700000, image: require("../../assets/images/MCRVINYL.png"), quantity: 25 },
  { id: "204", name: "ROLING STONES", price: 900000, image: require("../../assets/images/RLVINYL.png"), quantity: 25 },
  { id: "205", name: "LED ZEPPELIN", price: 1500000, image: require("../../assets/images/LZVINYL.png"), quantity: 25 },
  { id: "206", name: "IRON MAIDEN", price: 600000, image: require("../../assets/images/IMVINYL.png"), quantity: 25 },
  { id: "207", name: "RAMONES", price: 1200000, image: require("../../assets/images/RAMONSVINYL.png"), quantity: 25 },
  { id: "208", name: "BLACK SABBATH", price: 1000000, image: require("../../assets/images/SABBATH.png"), quantity: 25 },
  { id: "209", name: "RED HOT CHILLI PEPPERS", price: 1500000, image: require("../../assets/images/RHCPVINYL.png"), quantity: 25 },
  { id: "210", name: "VAN HALEN", price: 1500000, image: require("../../assets/images/VHVINYL.png"), quantity: 25 },
  { id: "211", name: "THE SMITHS", price: 1200000, image: require("../../assets/images/TSVINYL.png"), quantity: 25 },
  { id: "212", name: "SEX PISTOLS", price: 1000000, image: require("../../assets/images/SPVINYL.png"), quantity: 25 },
  { id: "213", name: "PINK FLOYD EXCLUSIVE VINYL", price: 10000000, image: require("../../assets/images/PFVINYL.png"), quantity: 25 },
];


export default function VinylCategory() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vinyl Collection</Text>
      <FlatList
        data={vinyls}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/produk/produkdetailvinyl?id=${item.id}`)}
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
