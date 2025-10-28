import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { useCartStore } from "../useCartstore";
import Toast from "react-native-toast-message";

export default function Checkout() {
  const router = useRouter();
  const { totalPrice } = useCartStore();

  // 📍 Data provinsi & kota (bisa kamu perluas)
  const provinceData: Record<string, string[]> = {
    "Bali": ["Denpasar", "Badung", "Gianyar", "Tabanan", "Bangli", "Klungkung", "Karangasem", "Buleleng", "Jembrana"],
    "Jawa Timur": ["Surabaya", "Malang", "Kediri", "Blitar", "Pasuruan", "Probolinggo", "Madiun", "Tulungagung"],
    "Jawa Barat": ["Bandung", "Bogor", "Bekasi", "Cirebon", "Sukabumi", "Tasikmalaya", "Depok", "Garut"],
    "Jawa Tengah": ["Semarang", "Solo", "Magelang", "Purwokerto", "Cilacap", "Tegal", "Pekalongan"],
    "DKI Jakarta": ["Jakarta Pusat", "Jakarta Selatan", "Jakarta Barat", "Jakarta Timur", "Jakarta Utara"],
    "DI Yogyakarta": ["Yogyakarta", "Sleman", "Bantul", "Kulon Progo", "Gunungkidul"],
    "Sumatera Utara": ["Medan", "Binjai", "Pematang Siantar", "Tebing Tinggi", "Langkat"],
    "Sumatera Selatan": ["Palembang", "Lubuklinggau", "Prabumulih", "Banyuasin", "Ogan Ilir"],
    "Kalimantan Timur": ["Balikpapan", "Samarinda", "Bontang", "Kutai Kartanegara"],
    "Kalimantan Barat": ["Pontianak", "Singkawang", "Ketapang", "Sambas"],
    "Sulawesi Selatan": ["Makassar", "Gowa", "Maros", "Parepare", "Bone"],
    "NTB": ["Mataram", "Lombok Barat", "Lombok Tengah", "Lombok Timur", "Bima", "Dompu", "Sumbawa"],
    "Papua": ["Jayapura", "Mimika", "Nabire", "Biak Numfor", "Merauke"],
  };

  // 🧍‍♂️ Data Pembeli
  const [buyer, setBuyer] = useState({
    name: "",
    phone: "",
    address: "",
    province: "",
    city: "",
  });

  // 💳 Data Pembayaran
  const [accountName, setAccountName] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [pin, setPin] = useState("");

  const handleNext = () => {
    if (
      !buyer.name ||
      !buyer.phone ||
      !buyer.address ||
      !buyer.province ||
      !buyer.city ||
      !accountName ||
      !bankName ||
      !accountNumber ||
      !pin
    ) {
      Toast.show({
        type: "error",
        text1: "Data belum lengkap ⚠️",
        text2: "Isi semua data pembeli dan rekening terlebih dahulu.",
        position: "bottom",
      });
      return;
    }

    if (pin.length < 6) {
      Toast.show({
        type: "error",
        text1: "PIN tidak valid ❌",
        text2: "PIN harus terdiri dari minimal 6 digit.",
        position: "bottom",
      });
      return;
    }

    router.push({
      pathname: "../payment",
      params: {
        accountName,
        bankName,
        name: buyer.name,
        phone: buyer.phone,
        address: buyer.address,
        province: buyer.province,
        city: buyer.city,
      },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.container}>
        <Text style={styles.title}>🧾 Checkout & Pembayaran</Text>

        {/* 💰 Total */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total Pembayaran</Text>
          <Text style={styles.totalValue}>
            Rp {totalPrice().toLocaleString("id-ID")}
          </Text>
        </View>

        {/* 📍 Informasi Pembeli */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>📍 Informasi Pembeli</Text>

          <Text style={styles.label}>Nama Lengkap</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan nama lengkap"
            value={buyer.name}
            onChangeText={(text) => setBuyer({ ...buyer, name: text })}
          />

          <Text style={styles.label}>Nomor HP / WhatsApp</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: 08123456789"
            keyboardType="phone-pad"
            value={buyer.phone}
            onChangeText={(text) => setBuyer({ ...buyer, phone: text })}
          />

          <Text style={styles.label}>Alamat Lengkap</Text>
          <TextInput
            style={[styles.input, { height: 70 }]}
            multiline
            placeholder="Masukkan alamat lengkap untuk pengiriman"
            value={buyer.address}
            onChangeText={(text) => setBuyer({ ...buyer, address: text })}
          />

          {/* Picker Provinsi */}
          <Text style={styles.label}>Provinsi</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={buyer.province}
              onValueChange={(value) =>
                setBuyer({ ...buyer, province: value, city: "" })
              }
              style={styles.picker}
            >
              <Picker.Item label="Pilih Provinsi" value="" />
              {Object.keys(provinceData).map((prov) => (
                <Picker.Item key={prov} label={prov} value={prov} />
              ))}
            </Picker>
          </View>

          {/* Picker Kota/Kabupaten */}
          <Text style={styles.label}>Kota / Kabupaten</Text>
          <View style={styles.pickerContainer}>
            <Picker
              enabled={!!buyer.province}
              selectedValue={buyer.city}
              onValueChange={(value) => setBuyer({ ...buyer, city: value })}
              style={styles.picker}
            >
              <Picker.Item
                label={
                  buyer.province
                    ? "Pilih Kota / Kabupaten"
                    : "Pilih Provinsi terlebih dahulu"
                }
                value=""
              />
              {buyer.province &&
                provinceData[buyer.province]?.map((city) => (
                  <Picker.Item key={city} label={city} value={city} />
                ))}
            </Picker>
          </View>
        </View>

        {/* 💳 Informasi Pembayaran */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>💳 Informasi Pembayaran</Text>

          <Text style={styles.label}>A/N (Atas Nama)</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan nama pemilik rekening"
            value={accountName}
            onChangeText={setAccountName}
          />

          <Text style={styles.label}>Pilih Bank</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={bankName}
              onValueChange={(value) => setBankName(value)}
              style={styles.picker}
            >
              <Picker.Item label="Pilih Bank" value="" />
              <Picker.Item label="BCA" value="BCA" />
              <Picker.Item label="BNI" value="BNI" />
              <Picker.Item label="BRI" value="BRI" />
              <Picker.Item label="Mandiri" value="Mandiri" />
              <Picker.Item label="CIMB Niaga" value="CIMB Niaga" />
            </Picker>
          </View>

          <Text style={styles.label}>Nomor Rekening</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan nomor rekening"
            keyboardType="numeric"
            value={accountNumber}
            onChangeText={setAccountNumber}
          />

          <Text style={styles.label}>PIN</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan PIN"
            keyboardType="numeric"
            secureTextEntry
            value={pin}
            onChangeText={setPin}
            maxLength={6}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Lanjut ke Pembayaran 🚀</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    backgroundColor: "#f3f4f6",
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222",
    textAlign: "center",
    marginBottom: 20,
  },
  totalCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 25,
  },
  totalLabel: {
    fontSize: 16,
    color: "#555",
  },
  totalValue: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#007BFF",
    marginTop: 6,
  },
  formCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
    marginLeft: 4,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#fdfdfd",
    marginBottom: 15,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    backgroundColor: "#fdfdfd",
    marginBottom: 15,
    overflow: "hidden",
  },
  picker: {
    height: 50,
    width: "100%",
  },
  button: {
    backgroundColor: "#007BFF",
    paddingVertical: 16,
    borderRadius: 14,
    shadowColor: "#007BFF",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 17,
    textAlign: "center",
  },
});
