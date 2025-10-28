import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useShoppingListStore } from "../useShoppingListStore";
import { nanoid } from "nanoid/non-secure";

export default function AddItemScreen() {
  const router = useRouter();
  const addItem = useShoppingListStore((s) => s.addItem);
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleAdd = () => {
    if (!nama || !kategori || !quantity) {
      Alert.alert("Error", "Semua field harus diisi!");
      return;
    }
    addItem({
      id: nanoid(),
      nama,
      kategori,
      quantity: parseInt(quantity),
      sudahDibeli: false,
    });
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Tambah Item</Text>
      <TextInput
        placeholder="Nama item"
        value={nama}
        onChangeText={setNama}
        style={{ borderWidth: 1, marginTop: 8, padding: 8 }}
      />
      <TextInput
        placeholder="Kategori"
        value={kategori}
        onChangeText={setKategori}
        style={{ borderWidth: 1, marginTop: 8, padding: 8 }}
      />
      <TextInput
        placeholder="Jumlah"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
        style={{ borderWidth: 1, marginTop: 8, padding: 8 }}
      />
      <Button title="Simpan" onPress={handleAdd} />
    </View>
  );
}
