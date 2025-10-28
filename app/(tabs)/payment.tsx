import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
  Modal,
  ActivityIndicator,
} from "react-native";
import Toast from "react-native-toast-message";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useCartStore } from "../useCartstore";

export default function Payment() {
  const router = useRouter();
  const { totalPrice, cart, clearCart } = useCartStore();
  const { accountName, bankName } = useLocalSearchParams();

  const [identityModalVisible, setIdentityModalVisible] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const bankLogos: Record<string, string> = {
    BCA: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Bank_Central_Asia_logo.svg",
    BNI: "https://upload.wikimedia.org/wikipedia/id/6/68/BankNegaraIndonesia46-logo.svg",
    BRI: "https://upload.wikimedia.org/wikipedia/id/5/55/Bank_Rakyat_Indonesia.svg",
    Mandiri: "https://upload.wikimedia.org/wikipedia/id/9/9f/Logo_Bank_Mandiri.svg",
    "CIMB Niaga": "https://upload.wikimedia.org/wikipedia/id/4/4e/Logo_CIMB_Niaga.svg",
  };

  const handleConfirmPayment = () => {
    if (cart.length === 0 || totalPrice() === 0) {
      Toast.show({
        type: "error",
        text1: "Keranjang kosong",
        text2: "Silakan pilih barang sebelum membayar.",
        position: "bottom",
      });
      return;
    }
    setIdentityModalVisible(true);
  };

  const handleIdentityConfirmed = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIdentityModalVisible(false);

      Toast.show({
        type: "success",
        text1: "Pembayaran Dikonfirmasi 🎉",
        text2: `Terima kasih, ${accountName}! Pesananmu sedang kami proses.`,
        position: "bottom",
      });

      clearCart();
      router.push("../kategori/tshirt");
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Konfirmasi Pembayaran</Text>

      <View style={styles.paymentCard}>
        <Image
          source={{
            uri: bankLogos[bankName as string] || "https://cdn-icons-png.flaticon.com/512/2331/2331970.png",
          }}
          style={styles.bankLogo}
          resizeMode="contain"
        />
        <Text style={styles.bankName}>{bankName || "Bank Tidak Diketahui"}</Text>

        <View style={styles.divider} />

        <Text style={styles.payerLabel}>Dari Rekening:</Text>
        <Text style={styles.payerName}>{accountName}</Text>
      </View>

      <View style={styles.itemsBox}>
        <Text style={styles.sectionTitle}>Barang yang Dibeli:</Text>
        <FlatList
          data={cart}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.itemRow}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>Rp {item.price.toLocaleString("id-ID")}</Text>
            </View>
          )}
        />
      </View>

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Total yang harus dibayar:</Text>
        <Text style={styles.totalValue}>Rp {totalPrice().toLocaleString("id-ID")}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleConfirmPayment}>
        <Text style={styles.buttonText}>Konfirmasi Pembayaran</Text>
      </TouchableOpacity>

      {/* Modal Konfirmasi Identitas */}
      <Modal
        visible={identityModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIdentityModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Konfirmasi Identitas</Text>
            <Text style={styles.modalText}>Apakah ini benar kamu?</Text>

            <View style={{ marginVertical: 10 }}>
              <Text style={{ fontSize: 16, fontWeight: "600" }}>Nama: {accountName}</Text>
              <Text style={{ fontSize: 16, fontWeight: "600" }}>Bank: {bankName}</Text>
              <Text style={{ fontSize: 16, fontWeight: "600" }}>
                Total Transfer: Rp {totalPrice().toLocaleString("id-ID")}
              </Text>
            </View>

            {isProcessing ? (
              <ActivityIndicator size="large" color="#2b29a6ff" style={{ marginTop: 20 }} />
            ) : (
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#2b29a6ff" }]}
                  onPress={handleIdentityConfirmed}
                >
                  <Text style={styles.modalButtonText}>Ya, ini saya</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                  onPress={() => setIdentityModalVisible(false)}
                >
                  <Text style={[styles.modalButtonText, { color: "#333" }]}>Bukan saya</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fafafa", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginVertical: 20 },
  paymentCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  bankLogo: { width: 100, height: 40, marginBottom: 10 },
  bankName: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  divider: { width: "90%", height: 1, backgroundColor: "#eee", marginVertical: 10 },
  payerLabel: { fontSize: 14, color: "#777" },
  payerName: { fontSize: 16, fontWeight: "600", color: "#333" },
  itemsBox: { backgroundColor: "#fff", borderRadius: 12, padding: 15, marginTop: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderColor: "#eee",
  },
  itemName: { fontSize: 15, color: "#333" },
  itemPrice: { fontSize: 15, fontWeight: "600" },
  totalBox: { marginTop: 25, alignItems: "center" },
  totalLabel: { fontSize: 16, color: "#444" },
  totalValue: { fontSize: 22, fontWeight: "bold", marginTop: 5 },
  button: { backgroundColor: "#2b29a6ff", paddingVertical: 16, borderRadius: 12, marginTop: 35 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16, textAlign: "center" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: { backgroundColor: "#fff", padding: 25, borderRadius: 12, width: "85%", alignItems: "center" },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  modalText: { fontSize: 16, marginBottom: 20, textAlign: "center" },
  modalButtons: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
  modalButton: { flex: 1, paddingVertical: 12, borderRadius: 10, marginHorizontal: 5, alignItems: "center" },
  modalButtonText: { color: "#fff", fontWeight: "bold" },
});
