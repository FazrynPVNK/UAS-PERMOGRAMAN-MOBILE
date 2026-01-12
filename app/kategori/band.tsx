import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const bands = [
  { id: "601", name: "RAGE AGAINT THE MACHINE", price: 0, image: require("../../assets/images/RATMLOGO.png") },
  { id: "602", name: "BLACK SABBATH", price: 0, image: require("../../assets/images/SABBATHLOGO.png") },
  { id: "603", name: "RADIOHEAD", price: 0, image: require("../../assets/images/RHLOGO.png") },
  { id: "604", name: "SLANK", price: 0, image: require("../../assets/images/SLANKLOGO.png") },
  { id: "605", name: "THE SIGIT", price: 0, image: require("../../assets/images/THESIGITLOGO.png") },
  { id: "606", name: "SUKSES LANCAR REJEKI", price: 0, image: require("../../assets/images/SLRLOGO.png") },
  { id: "603", name: "THE BLACK CROWSES", price: 0, image: require("../../assets/images/TBCLOGO.png") },
  { id: "604", name: "THE FLOWERS", price: 0, image: require("../../assets/images/TFLOGO.png") },
  { id: "605", name: "ALICE IN CHAINS", price: 0, image: require("../../assets/images/AICLOGO.png") },
  { id: "606", name: "GLEDEG", price: 0, image: require("../../assets/images/GLEDEGLOGO.png") },
];

export default function BandCategory() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Recomendation Bands</Text>
      <FlatList
        data={bands}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`../merch/${item.id}`)}
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 10, alignSelf: "center", },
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
});
