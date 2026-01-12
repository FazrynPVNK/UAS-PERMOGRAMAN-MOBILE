import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getImageUrl } from "@/lib/utils/image";
import { supabase } from "../supabaseClient";

type Hoodie = {
  id: number;
  name: string;
  price: number;
  stock: number;
  image: string;
  Categori: string;
};

export default function HoodiesCategory() {
  const router = useRouter();
  const [hoodies, setHoodies] = useState<Hoodie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHoodies();
  }, []);

  const fetchHoodies = async () => {
    const { data, error } = await supabase
      .from("Categories")
      .select("*")
      .eq("Categori", "Hoodie");

    if (!error && data) setHoodies(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hoodies</Text>

      <FlatList
        data={hoodies}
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

            <Text style={styles.stock}>Stock: {item.stock}</Text>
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
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    backgroundColor: "#fafafa",
    elevation: 2,
  },
  image: { width: 130, height: 130, resizeMode: "contain" },
  name: { fontSize: 14, fontWeight: "600", textAlign: "center", marginTop: 8 },
  price: { fontSize: 13, color: "#E91E63", marginTop: 4 },
  stock: { fontSize: 12, color: "#666", marginTop: 2 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
