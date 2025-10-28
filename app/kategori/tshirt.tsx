import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export const tshirts = [
  { id: "101", name: "Stevie ray Vaughan Black Tee", price: 150000, image: require("../../assets/images/SRVBLACKTEE.png"), quantity: 25 },
  { id: "102", name: "The Strokes Black Tee", price: 250000, image: require("../../assets/images/TSBLACKTEE.png"), quantity: 25 },
  { id: "103", name: "Led Zeppelin Black Tee", price: 120000, image: require("../../assets/images/LZBLACKTEE.png"), quantity: 25 },
  { id: "104", name: "Pink Floyd Exclusive Tee", price: 300000, image: require("../../assets/images/PFTOURTEE.png"), quantity: 25 },
  { id: "105", name: "Acdc White Tee", price: 150000, image: require("../../assets/images/ACDCWHITETEE.png"), quantity: 25 },
  { id: "106", name: "The Rolling Stone Tee", price: 250000, image: require("../../assets/images/TRSBLACKTEE.png"), quantity: 25 },
  { id: "107", name: "Acdc Black Tee", price: 120000, image: require("../../assets/images/ACDCBLACKTEE.png"), quantity: 25 },
  { id: "108", name: "Deep Purple Exclusive Tee", price: 300000, image: require("../../assets/images/DPBLACKTEE.png"), quantity: 25 },
  { id: "109", name: "The Smashing Pumpkins Tee", price: 150000, image: require("../../assets/images/TSPWHITETEE.png"), quantity: 25 },
  { id: "110", name: "Queen Black Tee", price: 250000, image: require("../../assets/images/QUEENBLACKTEE.png"), quantity: 25 },
  { id: "111", name: "Kiss Vintage Tee", price: 120000, image: require("../../assets/images/KISSTOURTEE.png"), quantity: 25 },
  { id: "112", name: "Jimi Hendrix Black Tee", price: 300000, image: require("../../assets/images/JHBLACKTEE.png"), quantity: 25 },
  { id: "113", name: "Bon Jovi Tour Tee", price: 250000, image: require("../../assets/images/BJTOURTEE.png"), quantity: 25 },
  { id: "114", name: "Nirvana Black Tee", price: 300000, image: require("../../assets/images/NVBLACKTEE.png"), quantity: 25 },
  { id: "115", name: "Queen Tour Tee", price: 275000, image: require("../../assets/images/QUEENBLACKTEE.png"), quantity: 25 },
];

export default function TshirtCategory() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>T-Shirts</Text>
      <FlatList
        data={tshirts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: "../produk/produkdetail", params: { id: item.id } })}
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