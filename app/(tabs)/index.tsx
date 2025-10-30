// app/index.tsx
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// 🧩 Import data produk dari dataproduk.ts
import { featured, newVinyl, onSale } from "../produk/dataproduk";

// 🧩 DATA KATEGORI & ARTIS
const categories = [
  { id: "1", name: "T-Shirts", image: require("../../assets/images/Merch2.png") },
  { id: "2", name: "Hoodies", image: require("../../assets/images/BOWIE.png") },
  { id: "3", name: "Accessories", image: require("../../assets/images/Merch3.png") },
  { id: "4", name: "Vinyl & CDs", image: require("../../assets/images/ACDC.png") },
  { id: "5", name: "Events", image: require("../../assets/images/Merch5.png") },
  { id: "6", name: "Band", image: require("../../assets/images/PJLOGO.png") },
];

const artists = [
  { id: "a1", name: "Black Sabbath", image: require("../../assets/images/SABBATHLOGO.png") },
  { id: "a2", name: "Linkin Park", image: require("../../assets/images/LPLOGO.png") },
  { id: "a3", name: "Radiohead", image: require("../../assets/images/RHLOGO.png") },
  { id: "a4", name: "Pearl Jam", image: require("../../assets/images/PJLOGO.png") },
  { id: "a5", name: "Rage Against The Machine", image: require("../../assets/images/RATMLOGO.png") },
  { id: "a6", name: "Alice In Chains", image: require("../../assets/images/AICLOGO.png") },
  { id: "a7", name: "Sukses Lancar Rejeki", image: require("../../assets/images/SLRLOGO.png") },
  { id: "a8", name: "The Black Crowes", image: require("../../assets/images/TBCLOGO.png") },
  { id: "a9", name: "Slank", image: require("../../assets/images/SLANKLOGO.png") },
  { id: "a10", name: "The Flowers", image: require("../../assets/images/TFLOGO.png") },
  { id: "a11", name: "The Sigit", image: require("../../assets/images/THESIGITLOGO.png") },
  { id: "a12", name: "Gledeg", image: require("../../assets/images/GLEDEGLOGO.png") },
];

export default function HomeScreen() {
  const router = useRouter();

  // 🧭 CATEGORY NAVIGATION
  const handleCategoryPress = (categoryName: string) => {
    switch (categoryName) {
      case "T-Shirts":
        router.push("./kategori/tshirt");
        break;
      case "Hoodies":
        router.push("./kategori/hoodie");
        break;
      case "Accessories":
        router.push("./kategori/acsecories");
        break;
      case "Vinyl & CDs":
        router.push("./kategori/vinyl");
        break;
      case "Events":
        router.push("./kategori/event");
        break;
      case "Band":
        router.push("./kategori/band");
        break;
    }
  };

  // 🧭 PRODUCT NAVIGATION
  const handleProductPress = (item: any) => {
    switch (item.type) {
      case "tshirt":
        router.push(`./produk/produkdetail?id=${item.id}`);
        break;
      case "hoodie":
        router.push(`./produk/produkdetailhoodie?id=${item.id}`);
        break;
      case "accessories":
        router.push(`./produk/produkdetailacsecories?id=${item.id}`);
        break;
      case "vinyl":
        router.push(`./produk/produkdetailvinyl?id=${item.id}`);
        break;
      case "event":
        router.push(`./produk/produkdetailevent?id=${item.id}`);
        break;
      default:
        router.push(`./produk/produkdetail?id=${item.id}`);
    }
  };

  // 🧱 SECTION RENDERER
  const renderSection = (title: string, data: any[]) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <FlatList
        data={data}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled={true}
        scrollEnabled={true}
        removeClippedSubviews={false}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        decelerationRate="fast"
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => handleProductPress(item)}
            activeOpacity={0.7}
          >
            <Image source={item.image} style={styles.cardImage} />
            <Text style={styles.cardName} numberOfLines={1}>
              {item.name}
            </Text>
            {item.price && (
              <Text style={styles.cardPrice}>Rp {item.price.toLocaleString()}</Text>
            )}
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      />
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      nestedScrollEnabled={true}
      showsVerticalScrollIndicator={false}
    >
      <ImageBackground
        source={require("../../assets/images/Merch1.png")}
        style={styles.hero}
        imageStyle={{ opacity: 0.4 }}
      >
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Shop Authentic Music Merch</Text>
          <Text style={styles.heroSubtitle}>
            From your favorite artists & bands
          </Text>
          <TouchableOpacity
            style={styles.heroButton}
            onPress={() => router.push("./explore")}
          >
            <Text style={styles.heroButtonText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <Text style={styles.sectionTitle}>Shop by Category</Text>
      <View style={styles.categoryGrid}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.categoryItem}
            onPress={() => handleCategoryPress(item.name)}
          >
            <Image source={item.image} style={styles.categoryImage} />
            <Text style={styles.categoryName}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {renderSection("Top Selling", featured)}
      {renderSection("New Vinyl", newVinyl)}
      {renderSection("On Sale", onSale)}
      {renderSection("Recommended Artists", artists)}

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 RocknRoll Merch Store</Text>
        <Text style={styles.footerSub}>
          Always Official. Always Authentic.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  hero: { height: 250, justifyContent: "center", alignItems: "center" },
  heroOverlay: { backgroundColor: "rgba(0,0,0,0.4)", padding: 20, borderRadius: 12 },
  heroTitle: { fontSize: 26, color: "#fff", fontWeight: "bold", textAlign: "center" },
  heroSubtitle: { fontSize: 15, color: "#f2f2f2", textAlign: "center", marginTop: 6 },
  heroButton: {
    backgroundColor: "#2b29a6ff",
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "center",
  },
  heroButtonText: { color: "#fff", fontWeight: "bold" },
  section: { marginTop: 25 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#2b29a6ff",
    marginHorizontal: 16,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 10,
    width: 140,
    marginRight: 14,
    alignItems: "center",
  },
  cardImage: { width: 120, height: 120, borderRadius: 8 },
  cardName: { marginTop: 6, fontSize: 13, fontWeight: "600", color: "#333" },
  cardPrice: { fontSize: 12, fontWeight: "bold", color: "#E91E63", marginTop: 2 },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginHorizontal: 16,
  },
  categoryItem: {
    width: "47%",
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    marginBottom: 14,
  },
  categoryImage: { width: 100, height: 100, borderRadius: 8, marginBottom: 8 },
  categoryName: { fontWeight: "600", color: "#333" },
  footer: {
    marginTop: 30,
    padding: 20,
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  footerText: { fontSize: 13, fontWeight: "600", color: "#444" },
  footerSub: { fontSize: 12, color: "#777", marginTop: 4 },
});
