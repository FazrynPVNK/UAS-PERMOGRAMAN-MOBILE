import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import Toast from "react-native-toast-message";
import { useRouter } from "expo-router";
import { useCartStore, CartItem } from "../useCartstore";

export default function Cart() {
  const { cart, removeFromCart, totalPrice, updateQuantity, updateVariant } =
    useCartStore();
  const router = useRouter();

  // 🔹 Hapus item dari keranjang
  const handleRemove = (id: string) => {
    removeFromCart(id);
    Toast.show({
      type: "info",
      text1: "Item dihapus",
      text2: "Barang telah dihapus dari keranjang 🗑️",
      position: "bottom",
    });
  };

  // 🔹 Navigasi ke halaman checkout
  const handleGoToCheckout = () => {
    if (cart.length === 0) {
      Toast.show({
        type: "error",
        text1: "Keranjang kosong!",
        text2: "Tambahkan barang dulu sebelum checkout.",
        position: "bottom",
      });
      return;
    }
    router.push("../checkout");
  };

  // 🔹 Update quantity secara real-time
  const handleQuantityChange = (item: CartItem, change: number) => {
    const newQty = item.quantity + change;
    if (newQty < 1) return;
    if (item.stock !== undefined && newQty > item.stock) {
      Toast.show({
        type: "error",
        text1: "Stok tidak cukup",
        text2: `Hanya tersisa ${item.stock} barang`,
        position: "bottom",
      });
      return;
    }
    updateQuantity(item.id, newQty);
  };

  // 🔹 Ganti varian (size, warna, catatan)
  const handleVariantChange = (
    id: string,
    field: "size" | "warna" | "catatan",
    value: string
  ) => {
    updateVariant(id, { [field]: value });
  };

  // 🔹 Fungsi bantu untuk cek apakah produk punya varian
  const hasVariant = (name: string) => {
    const lower = name.toLowerCase();
    return lower.includes("t-shirt") || lower.includes("tee") || lower.includes("hoodie");
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.itemContainer}>
      <Image source={item.image} style={styles.image} />

      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>Rp {item.price.toLocaleString("id-ID")}</Text>

        {/* 🔹 Varian hanya muncul untuk T-shirt & Hoodie */}
        {hasVariant(item.name) && (
          <>
            {/* Warna */}
            <View style={{ marginTop: 8 }}>
              <Text style={styles.label}>Pilih Warna:</Text>
              <View style={styles.colorOptions}>
                {["Biru", "Putih", "Hitam", "Merah", "Kuning"].map((color) => (
                  <TouchableOpacity
                    key={color}
                    style={[
                      styles.colorButton,
                      item.warna === color && styles.colorSelected,
                    ]}
                    onPress={() => handleVariantChange(item.id, "warna", color)}
                  >
                    <Text
                      style={[
                        styles.colorText,
                        item.warna === color && styles.colorTextSelected,
                      ]}
                    >
                      {color}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Size */}
            <View style={{ marginTop: 8 }}>
              <Text style={styles.label}>Pilih Ukuran:</Text>
              <View style={styles.colorOptions}>
                {["S", "M", "L", "XL"].map((size) => (
                  <TouchableOpacity
                    key={size}
                    style={[
                      styles.colorButton,
                      item.size === size && styles.colorSelected,
                    ]}
                    onPress={() => handleVariantChange(item.id, "size", size)}
                  >
                    <Text
                      style={[
                        styles.colorText,
                        item.size === size && styles.colorTextSelected,
                      ]}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </>
        )}

        {/* 🔹 Catatan pembeli */}
        <TextInput
          style={[styles.input, { height: 40 }]}
          placeholder="Catatan pembeli (opsional)"
          value={item.catatan || ""}
          onChangeText={(text) => handleVariantChange(item.id, "catatan", text)}
        />

        {/* 🔹 Badge stok */}
        {item.stock !== undefined && (
          <View
            style={[
              styles.stockBadge,
              item.stock <= 5 ? styles.stockLow : styles.stockOk,
            ]}
          >
            <Text
              style={[
                styles.stockText,
                item.stock <= 5 ? styles.stockTextLow : styles.stockTextOk,
              ]}
            >
              {item.stock <= 5 ? `Sisa ${item.stock}` : `Stok: ${item.stock}`}
            </Text>
          </View>
        )}

        {/* 🔹 Quantity Section */}
        <View style={styles.quantityBox}>
          <TouchableOpacity
            style={[styles.qtyBtn, { backgroundColor: "#e0e0e0" }]}
            onPress={() => handleQuantityChange(item, -1)}
          >
            <Text style={styles.qtyText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.qtyNumber}>{item.quantity}</Text>

          <TouchableOpacity
            style={[styles.qtyBtn, { backgroundColor: "#000" }]}
            onPress={() => handleQuantityChange(item, 1)}
          >
            <Text style={[styles.qtyText, { color: "#fff" }]}>＋</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity onPress={() => handleRemove(item.id)}>
        <Text style={styles.delete}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Keranjang Masih Kosong 😢</Text>
        }
      />

      {/* 🔹 Total & Checkout */}
      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>
          Total: Rp {totalPrice().toLocaleString("id-ID")}
        </Text>

        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={handleGoToCheckout}
        >
          <Text style={styles.checkoutText}>Checkout Sekarang 💳</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  itemContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  image: { width: 85, height: 85, borderRadius: 12 },
  details: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "bold", color: "#222" },
  price: { fontSize: 15, color: "#111", marginTop: 4, fontWeight: "600" },

  // 🔹 Pilihan warna & size
  label: { fontSize: 13, color: "#555", marginBottom: 4 },
  colorOptions: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  colorButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: "#fafafa",
  },
  colorSelected: { backgroundColor: "#000", borderColor: "#000" },
  colorText: { color: "#333", fontSize: 13 },
  colorTextSelected: { color: "#fff" },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginTop: 8,
    fontSize: 13,
    backgroundColor: "#fafafa",
  },

  stockBadge: {
    alignSelf: "flex-start",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 6,
  },
  stockOk: { backgroundColor: "#f0f0f0" },
  stockLow: { backgroundColor: "#ffe5e5" },
  stockText: { fontSize: 12, fontWeight: "600" },
  stockTextOk: { color: "#555" },
  stockTextLow: { color: "#c0392b" },

  quantityBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: { fontSize: 18, fontWeight: "bold" },
  qtyNumber: {
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },

  delete: {
    color: "#c00",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 8,
  },

  totalContainer: {
    marginTop: 20,
    borderTopWidth: 1,
    borderColor: "#ddd",
    paddingTop: 14,
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    color: "#111",
  },
  emptyText: { textAlign: "center", marginTop: 40, fontSize: 16, color: "#888" },
  checkoutButton: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 12,
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
});
