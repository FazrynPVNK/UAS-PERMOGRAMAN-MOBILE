import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useShoppingListStore } from "../useShoppingListStore";

export default function EditItemScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { items, editItem } = useShoppingListStore();

  const item = items.find((i) => i.id === id);
  const [nama, setNama] = useState(item?.nama || "");
  const [kategori, setKategori] = useState(item?.kategori || "");
  const [quantity, setQuantity] = useState(String(item?.quantity || 0));

  if (!item) return <Text>Item tidak ditemukan.</Text>;

  const handleEdit = () => {
    if (!nama || !kategori || !quantity) {
      Alert.alert("Error", "Semua field harus diisi!");
      return;
    }
    editItem(item.id, {
      nama,
      kategori,
      quantity: parseInt(quantity),
    });
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Edit Item</Text>
      <TextInput
        value={nama}
        onChangeText={setNama}
        style={{ borderWidth: 1, marginTop: 8, padding: 8 }}
      />
      <TextInput
        value={kategori}
        onChangeText={setKategori}
        style={{ borderWidth: 1, marginTop: 8, padding: 8 }}
      />
      <TextInput
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginTop: 8, padding: 8 }}
      />
      <Button title="Simpan Perubahan" onPress={handleEdit} />
    </View>
  );
}
