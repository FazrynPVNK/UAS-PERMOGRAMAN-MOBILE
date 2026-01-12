import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getImageUrl } from "@/lib/utils/image";
import { supabase } from "../supabaseClient";

export default function TshirtCategory() {
  const [products, setProducts] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchTshirt();
  }, []);

  const fetchTshirt = async () => {
    const { data, error } = await supabase
      .from("Categories")
      .select("*")
      .eq("Categori", "Tshirt");

    if (!error && data) setProducts(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>T-Shirt</Text>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/produk/${item.id}`)} // ✅ FIX
          >
            <Image
              source={{ uri: getImageUrl(item.image) }}
              style={styles.image}
            />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>
              Rp {item.price.toLocaleString("id-ID")}
            </Text>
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
  price: { fontSize: 13, color: "#E91E63", marginTop: 4 },
});
