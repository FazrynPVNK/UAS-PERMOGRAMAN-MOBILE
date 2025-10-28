import React from "react";
import { View, Text, FlatList, TouchableOpacity, Pressable, StyleSheet } from "react-native";
import Checkbox from "expo-checkbox";
import { useRouter } from "expo-router";
import { useShoppingListStore } from "../useShoppingListStore";

export default function ShoppingListScreen() {
  const router = useRouter();
  const { items, removeItem, toggleStatus } = useShoppingListStore();

  const renderItem = ({ item }: any) => (
    <Pressable
      style={[styles.card, item.sudahDibeli && styles.cardDone]}
      onLongPress={() => removeItem(item.id)}
    >
      <View style={styles.cardLeft}>
        <Checkbox
          value={item.sudahDibeli}
          onValueChange={() => toggleStatus(item.id)}
          color={item.sudahDibeli ? "#4CAF50" : undefined}
        />
        <View style={{ marginLeft: 10 }}>
          <Text style={[styles.itemName, item.sudahDibeli && styles.textDone]}>
            {item.nama}
          </Text>
          <Text style={styles.itemMeta}>Kategori: {item.kategori}</Text>
          <Text style={styles.itemMeta}>Jumlah: {item.quantity}</Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() =>
          router.push({ pathname: "../shoppinglist/edit-item/[id]", params: { id: item.id } })
        }
      >
        <Text style={styles.editButton}>✎</Text>
      </TouchableOpacity>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧾 Daftar Belanja</Text>

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Belum ada item. Yuk tambah dulu!</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/shoppinglist/add-item")}
      >
        <Text style={styles.addButtonText}>＋ Tambah Item</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f6f6",
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 12,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardDone: {
    backgroundColor: "#e8f5e9",
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
  },
  itemMeta: {
    color: "#777",
    fontSize: 13,
  },
  textDone: {
    textDecorationLine: "line-through",
    color: "#4CAF50",
  },
  editButton: {
    fontSize: 20,
    color: "#2196F3",
  },
  separator: {
    height: 10,
  },
  addButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#000",
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#999",
    fontSize: 16,
  },
});
