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

export default function EventCategory() {
  const [events, setEvents] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from("Categories")
      .select("*")
      .eq("Categori", "Event");

    if (!error) setEvents(data || []);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Events</Text>

      <FlatList
        data={events}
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
              Rp {item.price?.toLocaleString("id-ID")}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, alignSelf: "center", },
  card: {
    flex: 1,
    margin: 8,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#fafafa",
    alignItems: "center",
  },
  image: { width: 120, height: 120, resizeMode: "contain" },
  name: { marginTop: 8, fontSize: 14, fontWeight: "600", textAlign: "center" },
  price: { fontSize: 13, color: "#E91E63", marginTop: 4 },
});
